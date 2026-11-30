"""Attach a supplied RGB ICC profile to a finalized fast-start H.264 MP4, without re-encoding media."""
import argparse
import os
import struct
import tempfile
from pathlib import Path


def boxes(data, offset=0):
    at=offset
    while at<len(data):
        if at+8>len(data): raise ValueError('Truncated MP4 box header')
        size,kind=struct.unpack_from('>I4s',data,at)
        if not 8<=size<=len(data)-at: raise ValueError('Unsupported nested MP4 box')
        yield kind,data[at+8:at+size]
        at+=size


def box(kind,body):
    return struct.pack('>I4s',8+len(body),kind)+body


def moov_contents(data,profile,delta,old_moov_end):
    seen=0
    def descend(payload):
        nonlocal seen
        out=bytearray()
        for kind,body in boxes(payload):
            if kind in (b'trak',b'mdia',b'minf',b'stbl'):
                body=descend(body)
            elif kind==b'stsd':
                entries=list(boxes(body,8))
                if len(entries)!=int.from_bytes(body[4:8],'big'): raise ValueError('Sample entry count mismatch')
                packed=[]
                for codec,sample in entries:
                    if codec in (b'avc1',b'avc3'):
                        kids=list(boxes(sample,78))
                        if sum(k==b'colr' for k,_ in kids)>1: raise ValueError('Multiple colour descriptions')
                        packed_kids=[box(k,v) for k,v in kids if k!=b'colr']
                        packed_kids.append(box(b'colr',b'prof'+profile))
                        sample=sample[:78]+b''.join(packed_kids)
                        seen+=1
                    packed.append(box(codec,sample))
                body=body[:8]+b''.join(packed)
            elif kind in (b'stco',b'co64'):
                fmt,size=('I',4) if kind==b'stco' else ('Q',8)
                count=int.from_bytes(body[4:8],'big')
                if len(body)!=8+count*size: raise ValueError('Chunk offset count mismatch')
                offsets=struct.unpack_from('>'+str(count)+fmt,body,8)
                values=[v+delta if v>=old_moov_end else v for v in offsets]
                if any(v<0 or v>=1<<(size*8) for v in values): raise ValueError('Chunk offset would overflow')
                body=body[:8]+struct.pack('>'+str(count)+fmt,*values)
            out+=box(kind,body)
        return bytes(out)
    cooked=descend(data)
    if seen!=1: raise ValueError('Expected a single H.264 video sample entry.')
    return cooked


def attach(mp4,icc):
    profile=icc.read_bytes()
    if len(profile)<128 or int.from_bytes(profile[:4],'big')!=len(profile) or profile[36:40]!=b'acsp' or profile[16:20]!=b'RGB ':
        raise ValueError('Invalid RGB ICC profile')
    with mp4.open('rb') as src:
        total=mp4.stat().st_size
        top=[]
        while src.tell()<total:
            at=src.tell();header=src.read(8)
            if len(header)!=8: raise ValueError('Truncated MP4 box header')
            size,kind=struct.unpack('>I4s',header);header_size=8
            if size==1: size=struct.unpack('>Q',src.read(8))[0];header_size=16
            if size==0:size=total-at
            if size<header_size or at+size>total:raise ValueError('Invalid MP4 top-level size')
            top.append((at,size,kind,header_size));src.seek(at+size)
        if any(k==b'moof' for _,_,k,_ in top):raise ValueError('Fragmented MP4 unsupported')
        [(start,size,_,head)]=[a for a in top if a[2]==b'moov']
        if head!=8 or not any(k==b'mdat' and at>start for at,_,k,_ in top):raise ValueError('Expected a fast-start MP4')
        src.seek(start+8);old=src.read(size-8);end=start+size
        trial=moov_contents(old,profile,0,end)
        if trial==old:return
        delta=len(trial)-len(old)
        cooked=moov_contents(old,profile,delta,end)
        # Read and write only the moov in memory; the movie data is streamed unmodified.
        src.seek(0)
        with tempfile.NamedTemporaryFile(prefix='.'+mp4.name+'.',dir=mp4.parent,delete=False) as dst:
            temp=Path(dst.name)
            try:
                for at,n,k,h in top:
                    if k==b'moov':
                        dst.write(box(k,cooked));src.seek(at+n);continue
                    remaining=n
                    while remaining:
                        payload=src.read(min(4*1024*1024,remaining))
                        if not payload:raise EOFError('Incomplete source')
                        dst.write(payload);remaining-=len(payload)
                dst.flush()
                if dst.tell()!=total+delta:raise ValueError('Unexpected output length')
                os.fchmod(dst.fileno(),mp4.stat().st_mode & 0o777)
                dst.close()
                temp.replace(mp4)
            finally:
                temp.unlink(missing_ok=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mp4',type=Path)
    parser.add_argument('--profile',type=Path,default=Path(__file__).resolve().with_name('sRGB.icc'))
    args=parser.parse_args()
    attach(args.mp4,args.profile)
