// ================= 捌 · 木版年画「蓮年有餘」（清 · 杨柳青，仿） =================
// 照杨柳青《蓮年有餘》左右镜像过来画（片子一路往左走，鱼头得朝左）：一条大鲤鱼——黑头、龙睛、白须、红鳞、金尾——
// 兜在胖娃娃怀里；娃娃一手托着鱼头，一手捏着一枝荷花骨朵；鱼头后面一大朵荷花、一片荷叶；上头题「蓮年有餘」。
// 先只有墨线版：娃娃两手空空。主角游进来，弯成那一兜，补上这条鲤鱼；黄、红、绿、蓝四块色版一版版压上去；
// 再「绘」——杨柳青是半印半绘：开脸、染荷花、染衣裳、染鱼尾，最后给鱼点睛。眼睛一点上，鱼就活了，一扭，从怀里溜了
const S8X=-4690,S8Y=0,S8W=420,S8H=336,PR8=180,PR8Y=138,MS8=3;
const P8W=Math.ceil(2*PR8*MS8),P8H=Math.ceil(2*PR8Y*MS8);
const PRINT_RECT8=[S8X-PR8,S8Y-PR8Y,2*PR8,2*PR8Y];
const PAPER_RECT8=[S8X-PR8-8,S8Y-PR8Y-8,2*PR8+16,2*PR8Y+16];
const T8C=[103.85,104.2,104.55,104.9],T8HOLD=[105.05,106.65],T8SLIP=107.22;
const T8PAINT={face:[105.0,105.3],lotus:[105.16,105.46],cloth:[105.3,105.6],fish:[105.4,105.7]};   // 绘：一组一组刷上去
const T8EYE=[105.76,105.86];   // 点睛：先上面那只，再下面那只
const BLK=[{k:'yellow',col:[240,184,34],off:[1.1,-0.8]},{k:'red',col:[220,60,30],off:[-0.9,1.1]},{k:'green',col:[30,150,110],off:[1.3,0.9]},{k:'blue',col:[52,118,206],off:[-0.7,-1.2]}];
const B8={};
const b8k=(t,i)=>smooth(T8C[i]-0.02,T8C[i]+0.1,t);
const p8k=(t,g)=>clamp((t-T8PAINT[g][0])/(T8PAINT[g][1]-T8PAINT[g][0]));
// ---------- 刀刻线：两头出锋、中段略鼓、边上带一点刀痕 ----------
let KW=1;
function kline(c,ctrl,w,o={}){w*=KW;const n=o.n||Math.max(10,ctrl.length*7);const P=curvePts(ctrl,n);
  const r=rng(o.seed||((Math.abs(ctrl[0][0]*131+ctrl[0][1]*71+ctrl.length*17)|0)+1));const N=P.length;const ti=o.ti??0.2,to=o.to??0.25,sw=o.sw??0.3;const L=[],R=[];
  for(let i=0;i<N;i++){const v=i/(N-1);const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    let f=Math.min(1,ti>0?v/ti:1,to>0?(1-v)/to:1);f=Math.pow(Math.max(0,f),0.55);const hw=w/2*Math.max(o.min??0.1,f)*(1+sw*Math.sin(Math.PI*v))*(1+0.16*(r()-0.5));
    const j=()=>(r()-0.5)*Math.min(0.5,w*0.14);L.push([P[i][0]-dy*hw+j(),P[i][1]+dx*hw+j()]);R.push([P[i][0]+dy*hw+j(),P[i][1]-dx*hw+j()]);}
  c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));for(let i=N-1;i>=0;i--)c.lineTo(R[i][0],R[i][1]);c.closePath();c.fill();}
function arcPts(cx,cy,rx,ry,a0,a1,n=9){const out=[];for(let i=0;i<n;i++){const a=lerp(a0,a1,i/(n-1));out.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return out;}
function polyFill(c,pts){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();}
function path8(c,pts){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();}
// 闭合的光滑曲线（Catmull-Rom 首尾相接）
function loop8(pts,per=8){const n=pts.length,out=[];for(let i=0;i<n;i++){const P0=pts[(i-1+n)%n],P1=pts[i],P2=pts[(i+1)%n],P3=pts[(i+2)%n];
  for(let k=0;k<per;k++){const v=k/per;const h=(a,b,c,d)=>0.5*((2*b)+(-a+c)*v+(2*a-5*b+4*c-d)*v*v+(-a+3*b-3*c+d)*v*v*v);out.push([h(P0[0],P1[0],P2[0],P3[0]),h(P0[1],P1[1],P2[1],P3[1])]);}}return out;}
// ---------- 停在画里的那一兜（按原画量出来再镜像） ----------
// 981 × 754 的构图等比落在 360 × 276 的印面内。纸边另留八个单位。
const SC8=1.025,DY8=3.5,T8L=q=>[q[0]*SC8,q[1]*SC8+DY8];
const L8=Math.round(296*SC8),UB8=0.66,TL8=1-UB8;      // 停住时身长；身子占前 66%，后面全是尾
const M8D=[-95,-35],M8=T8L(M8D);        // 停住时嘴尖的位置：就在娃娃下巴左边
// 从嘴往后的脊线；最后一点正好接到主角从柒游过来的入口（-4505,0）
// 鱼头昂着（约 55°），身子往下兜到娃娃肚子底下再翘起来，尾根比嘴低一点——都是照原画按娃娃头的大小量出来的
const SP8=[[0,0],[21,29],[37,58],[62,79],[91,83],[120,72],[152,58],[185,53],[217,49],[247,45]].map(q=>T8L([M8D[0]+q[0],M8D[1]+q[1]])).concat([[185,0]]);   // 最后一点接到主角从柒游过来的入口（-4505,0）

// ---------- 年画里的鲤鱼（主角）：黑头、龙睛、白须、红鳞、金尾 ----------
// 坐标是定格姿态上的手绘草图。中间的侧线随游动弯曲，鳍面和鳞片共用同一根骨架。
const BODY_TOP8=[[250,307],[306,304],[352,307],[384,314],[411,330],[439,348],[465,362],[498,379],[532,391],[564,404],[598,413],[626,419],[651,423],[661.3,423.5],[668.1,423.9]];
const BODY_BOTTOM8=[[232,385],[253,426],[277,463],[302,500],[334,538],[374,563],[417,581],[461,591],[503,596],[545,592],[583,580],[613,555],[637,519],[655.8,470],[669.4,449.8]];
const cross8=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const BODY_ROWS8=[curvePts(BODY_TOP8,151),curvePts(BODY_BOTTOM8,151)];
function restFlank8(u,v){
  const n=BODY_ROWS8[0].length-1, f=clamp((u-.065)/(UB8-.065))*n,i=Math.min(n-1,Math.floor(f));
  const [top,belly]=BODY_ROWS8;
  return cross8(cross8(belly[i],belly[i+1],f-i),cross8(top[i],top[i+1],f-i),(1+v)/2);
}
// 两道边线描述同一扇鳍的断面。近尾的两片合为一张鳍膜，共边处不落墨。
const finPattern8=(upper,lower,options={})=>{
  const n=70,A=curvePts(upper,n),B=curvePts(lower,n),seed=options.seed||0;
  const outline=(q,i,strength)=>{
    const a=A[Math.max(0,i-1)],b=A[Math.min(n-1,i+1)],v=i/(n-1),dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;
    const t=strength*Math.sin(Math.PI*v)*(.65*Math.sin(v*97+seed)+.37*Math.sin(v*141+seed));
    return [q[0]-dy/d*t,q[1]+dx/d*t];
  };
  const left=A.map((q,i)=>outline(q,i,options.scallop||0)),right=B.map((q,i)=>outline(q,i,options.scallop||0));
  return {left,right,rays:[],...options};
};
const TAIL_ART8=[
  finPattern8([[652,438],[675,447],[682,476],[694,503],[710,525],[716,539],[706,545]],
    [[662,438],[690,451],[708,475],[719,501],[732,526],[726,543],[706,545]],{seed:4,scallop:1.2}),
  finPattern8([[650,425],[620,370],[582,301],[595,284],[653,269],[684,277],[722,261],[764,247],[821,243],[860,248],[878,258],[893,277],[900,296],[896,310],[887,317]],
    [[669,432],[685,401],[700,363],[714,343],[738,333],[752,312],[776,301],[797,287],[824,279],[851,265],[869,262],[881,273],[891,291],[894,307],[887,317]],{seed:2,scallop:1.6}),
  finPattern8([[666,434],[689,420],[704,403],[717,366],[743,346],[771,324],[809,318],[842,314],[870,325],[893,337],[921,345],[939,360],[949,388],[949,410],[940,429],[925,440],[901,443],[880,453]],
    [[670,441],[691,437],[708,436],[724,435],[741,433],[759,431],[779,428],[798,423],[809,418],[818,406],[834,398],[844,393],[851,395],[863,391],[873,393],[880,386],[894,389],[903,386],[915,388],[929,396],[931,405],[924,418],[912,432],[900,435],[889,437],[880,453]],{seed:8,scallop:1.4,joinRight:true}),
  finPattern8([[670,441],[692,437],[715,436],[738,434],[759,431],[779,428],[799,423],[809,418],[811,427],[821,437],[835,456],[849,467],[855,483],[865,498],[870,516],[868,542],[860,561],[851,571],[839,580],[829,584],[817,586],[805,582],[798,576],[790,561]],
    [[669,446],[686,452],[701,473],[722,490],[747,499],[774,502],[794,506],[809,517],[825,523],[843,527],[848,533],[846,543],[842,553],[836,561],[825,569],[814,571],[804,569],[798,566],[794,564],[792,562],[790,561]],{seed:5,scallop:1.7,joinLeft:true})
];
const DORS_TOP8=[[403,381],[423,375],[444,369],[462,361],[479,352],[488,343],[495,357],[514,380],[534,401],[553,421],[591,437],[613,440]];
const DORS_BOTTOM8=[[403,381],[418,396],[437,412],[454,427],[469,439],[486,450],[507,461],[526,468],[546,473],[571,474],[593,468],[613,440]];
const DORS8=finPattern8(DORS_TOP8,DORS_BOTTOM8);
DORS8.rays=[
 [[410,385],[432,378],[460,370],[478,358],[487,346]],
 [[428,399],[453,390],[476,381],[494,370],[501,360]],
 [[448,417],[470,407],[493,397],[514,384]],
 [[468,431],[492,421],[513,412],[532,398]],
 [[486,447],[509,438],[533,428],[549,414]],
 [[509,459],[530,451],[552,440],[568,426]],
 [[532,466],[551,459],[574,449],[588,434]],
 [[553,472],[575,465],[593,454],[604,442]],
 [[571,472],[590,465],[606,452]]
].map(q=>curvePts(q,26));
const OTHER_FINS8=[
  finPattern8([[281,462],[267,484],[246,513],[241,530],[236,549],[233,565],[230,576],[227,583],[224,587],[220.5,590],[220.7,592.1]],
    [[320,495],[330,523],[321.2,530.8],[318.6,532.1],[316.7,535.3],[313,538.2],[310.5,541.8],[308.5,542.1],[306.5,545.6],[303.1,550],[298.3,552.5],[296.4,553.4],[294.8,557],[291.5,560.6],[288.7,561.4],[286.5,563],[284.3,567.1],[280.2,571.6],[275,574.7],[270,577],[265.6,576.3],[260.2,574.8],[255.3,578.1],[253.3,584],[249.6,588.9],[243.3,590.8],[237.8,591.1],[229.2,594.8],[224.1,594],[220.7,592.1]],{seed:1,scallop:.09}),
  finPattern8([[444,573],[479,580],[519,578],[549,582],[564,593],[580,612],[588,630],[593,646]],
    [[446,580],[469,601],[492,615],[521,626],[545,631],[568,636],[582,640],[593,646]],{seed:7,scallop:.4}),
  finPattern8([[577,560],[598,533],[626,491],[653,454],[670,446],[668,481],[658,522],[642,559]],
    [[585,568],[601,568],[613,566],[625,563],[633,564],[639,563],[641,561],[642,559]],{seed:3,scallop:1.0})
];
OTHER_FINS8[2].rays=Array.from({length:11},(_,j)=>{const f=j/10;return curvePts([[lerp(587,659,f),lerp(564,465,f)],[lerp(604,664,f),lerp(562,463,f)],[lerp(631,669,f),lerp(556,458,f)]],18);});
// 从根部逐笔向不同的鳍缘分流。短鳍条在外缘收笔，只有最长的一两根跟着卷尖走。
function fanVeins8(rails,count,seed){
  const guides=rails.map(q=>curvePts(q,49)),lines=[];
  for(let j=0;j<count;j++){
    const f=(j+.37)/(count-.15)*(guides.length-1),i=Math.min(guides.length-2,Math.floor(f)),b=f-i;
    const line=[];
    for(let s=0;s<49;s++){
      const t=s/48,v=Math.sin(t*Math.PI),q=cross8(guides[i][s],guides[i+1][s],b);
      const a=guides[i][Math.max(0,s-1)],d=guides[i][Math.min(48,s+1)],dx=d[0]-a[0],dy=d[1]-a[1],len=Math.hypot(dx,dy)||1;
      const wave=seed===3?v*(1.25*Math.sin(t*22+.3*b+i*.65)+.50*Math.sin(t*40+j*.12)):v*(.75*Math.sin(t*19+b*1.8+i+seed)+.37*Math.sin(t*43+j*.21));
      line.push([q[0]-dy/len*wave,q[1]+dx/len*wave]);
    }lines.push(line);
  }return lines;
}
TAIL_ART8[0].rays=fanVeins8([
 [[675,446],[680,459],[686,479],[693,500],[704,508]],[[677,445],[689,467],[695,491],[711,510],[714,533]],
 [[678,446],[696,465],[706,492],[719,511],[724,532],[715,542]]
],6,2);
TAIL_ART8[1].rays=fanVeins8([
 [[638,399],[635,368],[617,336],[610,318],[591,302],[579,300]],
 [[645,412],[637,374],[636,346],[625,319],[620,299],[600,283]],
 [[648,413],[647,389],[641,360],[645,342],[638,324],[637,300],[620,276]],
 [[651,417],[647,389],[652,367],[649,348],[651,326],[654,306],[648,274]],
 [[654,418],[652,398],[657,377],[658,350],[669,327],[668,309],[680,283]],
 [[657,421],[659,395],[664,374],[665,349],[681,329],[686,307],[698,280]],
 [[659,422],[662,400],[672,374],[679,349],[697,328],[708,302],[733,274],[745,258]],
 [[661,423],[667,401],[679,374],[686,353],[702,333],[722,313],[736,289],[761,278],[788,256]],
 [[665,426],[673,402],[684,377],[694,354],[710,338],[737,319],[751,300],[774,286],[796,274],[814,254]],
 [[667,426],[679,395],[689,368],[704,350],[731,336],[749,314],[771,301],[790,286],[817,278],[846,258],[865,255]],
 [[669,426],[683,395],[693,367],[708,346],[734,334],[753,312],[777,299],[800,283],[828,277],[852,264],[870,261],[884,269],[898,288]]
],25,3);
// 鳍根发出的长短笔跟着扇面走。最短的一拨笔在缺口内侧收掉，只让两三笔接进回卷。
function membraneRays8(stations,limit,count,seed){
  const top=curvePts(stations.map(([x,y])=>[x,y]),105);
  const bottom=curvePts(stations.map(([x,,y])=>[x,y]),105);
  const border=curvePts(limit,97),r=rng(seed),rays=[];
  for(let j=0;j<count;j++){
    const f=(j+.65)/(count+.22),head=.15+1.4*r(),phase=.6*r(),pts=[];
    let b=0;
    for(let i=0;i<top.length;i++){
      const x=top[i][0]+head*(1-i/104),u=i/104;
      const y=lerp(top[i][1],bottom[i][1],f)
        +Math.sin(Math.min(1,u*3)*Math.PI/2)*(1.85*Math.sin((x-670)/10.8+.8*f+phase)+.55*Math.sin((x-670)/6.6+.4*f));
      while(b<border.length-2 && border[b+1][0]<x)b++;
      if(x>=limit[0][0]){
        const a=border[b],d=border[b+1],edge=lerp(a[1],d[1],clamp((x-a[0])/(d[0]-a[0]||1)));
        if(seed===7?y>edge-2.2:y<edge+2.4)break;
      }
      pts.push([x,y]);
    }
    if(pts.length>2)rays.push(pts);
  }
  return rays;
}
TAIL_ART8[2].rays=membraneRays8([
 [673,431,436],[689,420,434],[704,403,432],[719,369,426],[740,351,421],[756,337,422],
 [780,328,416],[801,321,409],[819,319,402],[842,317,399],[857,324,401],[879,337,403],
 [905,342,404],[923,350,409],[938,371,417],[946,391,418]
],[[800,421],[809,419],[817,407],[831,401],[845,399],[856,393],[871,389],[890,387],[909,386],[924,388],[933,393],[945,404]],19,7);
TAIL_ART8[3].rays=membraneRays8([
 [674,432,445],[692,432,463],[706,433,477],[722,431,486],[740,431,494],[761,430,497],[780,422,499],
 [801,421,506],[819,424,517],[840,437,527],[851,450,540],[861,468,552],[865,486,555]
],[[796,419],[805,418],[811,422],[813,436],[824,446],[833,454],[840,464],[850,480],[858,495],[865,520]],19,9);
// 上下叶在根前方连成一个瓣面，几根短脉横过接缝直到圆缺口。
// Adjust only material close to the stalk. Preserve the original samples
// beyond the first fold so the established animated tips keep their trajectory.
{
  const cuts=[[341,0,0],[360,4.8,-4.6],[376,6.9,-2.3],[391,7.8,-3.4],[402,8.6,-6.4],[408,8.5,-9.6],[414,7.2,-10.8],[420,5,-9.7],[426,2,-5.6],[434,0,0]];
  function cutShift(q,side){
    if(q[0]>740||q[1]<=341||q[1]>=434)return 0;
    let i=1;while(cuts[i][0]<q[1])i++;
    const a=cuts[i-1],b=cuts[i];return lerp(a[side],b[side],(q[1]-a[0])/(b[0]-a[0]));
  }
  for(const [f,edge,side] of [[1,'right',1],[2,'left',2]]){
    for(const q of TAIL_ART8[f][edge])q[0]+=cutShift(q,side);
  }
  for(const [j,r] of TAIL_ART8[1].rays.entries())for(const q of r){
    q[0]+=cutShift(q,1)*smooth(4,23,j)*smooth(644,679,q[0]);
  }
  for(const leaf of [2,3]){
    const rays=TAIL_ART8[leaf].rays;
    for(const [index,r] of rays.entries())for(const q of r){
      const run=q[0]-670,local=smooth(-1,10,run)*(1-smooth(28,66,run));
      const spread=index/(rays.length-1);
      if(leaf===2)q[0]+=cutShift(q,2)*(1-spread)*(1-smooth(705,742,q[0]));
      // Distribute the principal and shorter raylets through the shared membrane.
      q[1]+=local*((leaf===2?4.2*spread:3.2*(1-spread))+.64*Math.sin(run*.19+index*1.2)+.4*Math.sin(run*.29-index*.44));
    }
  }
}
const seam8=[
 [677,435,436],[696,434,434],[716,427,431],[740,420,430],[761,418,430],[780,414,425],[797,408,423],[811,406,420]
];
const jointRays8=membraneRays8(seam8,[[798,422],[805,420],[810,416],[815,409]],4,7);

// The two broad vanes share a single membrane near the stalk. Guide
// their rays across the same section there, then return to each original ray.
{
  const raysA=TAIL_ART8[2].rays,raysB=TAIL_ART8[3].rays;
  const top=raysA[0].map(q=>q.slice()),bottom=raysB[18].map(q=>q.slice());
  const axis=[[671,438.0],[679,436.9],[690,435.1],[704,433.3],[716,431.2],[730,427.8],[747,427.2],[763,424.4],[777,422.2]];
  const ordinate=(curve,x)=>{
    let i=1;while(i<curve.length-1&&curve[i][0]<x)i++;
    const a=curve[i-1],b=curve[i];return lerp(a[1],b[1],clamp((x-a[0])/(b[0]-a[0]||1)));
  };
  const median=(x,f)=>ordinate(axis,x)+(f-.5)*(1.1+11.3*smooth(674,729,x));
  for(const [upper,curves,border] of [[true,raysA,top],[false,raysB,bottom]]){
    for(let j=0;j<19;j++)for(const q of curves[j]){
      if(q[0]>772)continue;
      const x=q[0],f=j/18,rim=ordinate(border,x);
      const split=median(x,upper?0:1);
      const streamline=upper?lerp(rim,split,f):lerp(split,rim,f);
      const irregular=(.60*Math.sin((x-670)*.19+j*.87)+.27*Math.sin((x-670)*.31-j*.51))*Math.sin(Math.PI*f);
      const k=smooth(672,684,x)*(1-smooth(721,771,x));
      q[1]=lerp(q[1],streamline+irregular,k);
    }
  }
  for(const [j,r] of jointRays8.entries())for(const q of r){
    const x=q[0];
    if(x>769)continue;
    const k=1-smooth(730,767,x);
    q[1]=lerp(q[1],median(x,(j+.65)/4.3)+.47*Math.sin((x-670)*.17+j*.47),k);
  }
}

const rolledRays8=[
 [1,[[844,266],[854,262],[866,258],[880,263],[891,278],[895,294],[893,308]]],
 [2,[[925,376],[936,391],[943,406],[939,420],[929,430],[915,435],[899,437],[889,443]]],
 [2,[[932,379],[939,388],[947,405],[943,419],[933,429],[925,434]]],
 [3,[[830,520],[841,524],[851,536],[853,551],[848,562],[837,572],[821,577],[806,575],[796,568]]],
 [3,[[844,521],[851,526],[860,537],[859,550],[852,565],[839,577],[825,582],[813,582]]],
 [3,[[853,519],[859,524],[863,535],[864,546],[861,552]]]
];
for(const [leaf,guide] of rolledRays8)TAIL_ART8[leaf].rays.push(curvePts(guide,68));
OTHER_FINS8[0].rays=fanVeins8([
 [[279,480],[258,509],[249,542],[245,571],[238,588]],[[295,479],[277,503],[265,532],[259,557],[255,580]],
 [[308,483],[289,512],[276,536],[270,559],[267,574]],[[317,491],[299,519],[288,540],[282,557]],
 [[323,501],[309,523],[300,543],[298,551]],[[327,511],[316,528],[311,540]]
],9,1);
OTHER_FINS8[1].rays=fanVeins8([
 [[456,586],[477,602],[500,612],[533,624],[562,629]],[[466,585],[493,601],[522,611],[550,621],[574,631],[589,640]],
 [[485,583],[508,596],[533,605],[557,615],[581,625]],[[501,583],[523,595],[548,604],[572,613]],
 [[522,583],[541,594],[561,600],[575,608]]
],10,4);
for(const [fin,cut] of [[OTHER_FINS8[0],.08],[OTHER_FINS8[1],.10]]){
  fin.rays=fin.rays.map((r,i)=>r.slice(0,r.length-Math.round(r.length*cut*(.58+.42*Math.sin(i*2.1)**2))));
}
// 胸鳍的粗鳍条两侧运刀，一侧先止，底缘留下连贯的金黄。
const breastRays8=[
  [[283,472],[278.5,479],[269.8,489],[258.3,507],[250.8,523],[243.2,540],[237.5,560],[233.4,579]],
  [[294,479],[288.9,489],[280.3,500],[271.4,511],[263.6,524],[256.4,539],[250.4,556],[245,574],[243.1,582]],
  [[294,482],[286.1,497],[275.7,511],[266.2,527],[257.4,547],[251.1,563],[246.7,573],[243.1,582]],
  [[302,489],[295.4,500],[287.8,511],[278.5,524],[269.3,539],[263.6,551],[258,565],[256.1,570]],
  [[304,489],[299.1,498],[291.2,510],[283,521],[274.4,535],[267.3,548],[261.3,561],[256.1,570]],
  [[308,493],[301.8,500],[295,514],[290.1,525],[283.3,539],[277.5,551],[272.2,566]],
  [[311,495],[306.4,505],[300.3,516],[294.5,527],[287.1,538],[280.3,551],[272.2,566]],
  [[315.4,507],[310.9,514],[305.4,523],[301.3,533],[297.2,546.9]],
  [[316.9,510.4],[313.6,516],[308.2,525],[302.5,538],[297.2,546.9]],
  [[320.5,515],[316.9,521],[313.5,530.9]],
  [[323,519.5],[321.7,522.4],[320.2,526.5]]
];
OTHER_FINS8[0].rays=breastRays8.map(rail=>curvePts(rail,38));
// 头部的轮廓和甲片都以定格时的手量点起稿；整组随主角头部坐标系转动。
const Pth8=d=>new Path2D(d);
const HEAD_OUT8=Pth8('M201 340 C194 331 194 314 199 300 C206 279 226 270 248 270 C270 268 286 274 309 280 C345 281 372 293 397 311 C410 321 416 330 405 337 C392 344 370 337 351 336 C327 332 306 345 293 367 C282 384 283 401 289 415 C296 432 303 450 298 459 C294 468 281 469 270 466 C249 460 231 424 220 396 C210 375 204 359 201 340Z');
const NOSE8=[
  Pth8('M240 279 Q245 279 251 280 Q250 272 248 267 C247 245 244 228 221 215 C240 233 238 255 240 279Z'),
  Pth8('M204 313 C182 314 156 312 130 303 Q116 298 108 292 C124 307 148 315 178 318 Q193 320 202 324Z')
];
const NOSTRILS8=[
  Pth8('M245 277 C250 277 251 280 250 284 C247 284 247 281 245 277Z'),
  Pth8('M210 317 C214 319 216 320 219 320 Q216 324 212 322 Q210 320 210 317Z')
];
// 每片甲的尾缘都有自己的弧线。黑、朱、粉白、石青和黄睛各自由一块不对称的面印出。
const EYE_ART8=[
  {plates:[
    ['M266 263 C287 258 329 278 353 290 C384 301 405 309 411 322 C415 330 410 338 400 339 C382 343 352 335 331 330 C301 323 277 304 266 285Z',[318,291,390,340]],
    ['M266 258 C287 254 317 268 345 281 C361 288 379 297 380 308 C381 318 373 325 361 326 C335 329 309 321 289 310 C275 301 264 282 266 258Z',[302,280,360,326]],
    ['M267 252 C288 251 315 263 334 274 C349 282 354 291 349 300 C344 309 329 314 308 312 C287 309 273 299 265 287Z',[284,267,332,310]]
  ],
   red:'M263 252 C275 242 292 246 306 252 C322 258 330 271 329 282 C328 296 316 306 302 309 C285 313 271 307 261 296 C253 286 250 264 263 252Z',
   ivory:'M261 252 C275 243 289 246 305 252 C317 257 324 267 322 278 C321 291 311 301 297 304 C283 307 269 303 260 294 C251 285 249 263 261 252Z',
   teal:'M260 251 C271 243 285 244 297 249 C311 255 318 265 316 276 C315 286 310 294 297 299 C282 303 270 299 259 291 C251 282 249 261 260 251Z',
   iris:'M263 249 C269 245 279 244 286 248 C294 251 298 257 299 265 C300 275 294 281 286 283 C275 286 264 282 258 276 C253 270 254 257 258 252Z',
   wash:[262,250,307,300],gold:[265,253,290,280],pupil:[273,262,3.9,3.65],glint:[271.7,260.8]},
  {plates:[
    ['M198 341 C213 337 235 355 247 373 C263 395 286 420 293 436 C302 455 298 463 288 466 C280 470 268 467 259 459 C247 447 236 431 223 412 C206 387 195 363 198 341Z',[221,371,289,460]],
    ['M194 340 C212 333 228 346 241 365 C255 383 273 404 275 421 C277 430 272 439 264 442 C253 447 241 439 232 431 C219 419 208 394 200 369Z',[214,372,266,438]],
    ['M192 341 C207 333 225 343 236 358 C248 372 258 388 260 400 C262 411 255 419 247 421 C236 424 226 418 217 409 C204 396 194 370 192 341Z',[210,359,251,418]]
  ],
   red:'M188 335 C199 328 211 331 224 338 C239 346 251 359 254 373 C258 387 249 398 238 402 C222 409 206 403 195 393 C183 382 176 363 178 348 Q180 340 188 335Z',
   ivory:'M187 335 C199 328 212 331 222 338 C236 344 247 357 246 371 C247 385 240 395 226 399 C213 403 199 396 190 388 C181 378 176 360 177 348 Q179 339 187 335Z',
   teal:'M186 335 C198 329 209 331 220 337 C233 344 240 355 240 368 C240 380 233 389 222 392 C210 396 196 390 188 381 C181 372 176 358 177 348 Q179 340 186 335Z',
   iris:'M186 333 C196 328 207 329 216 335 C222 340 226 347 227 355 C227 364 223 370 215 373 C204 377 193 374 186 368 C180 362 177 354 178 348 Q178 339 186 333Z',
   wash:[184,335,230,392],gold:[188,338,215,372],pupil:[197,348,4.1,3.9],glint:[195.7,346.9]}
].map(e=>({...e,plates:e.plates.map(([d,grad])=>({p:Pth8(d),grad})),red:Pth8(e.red),ivory:Pth8(e.ivory),teal:Pth8(e.teal),iris:Pth8(e.iris)}));
let heldHead8;
function headMatrix8(p){
  const s=spineAt(p,0),base=heldHead8,m=base.spine;
  const k=RP8K.k*SC8*p.L/base.length,co=s.tx*m.tx+s.ty*m.ty,si=s.ty*m.tx-s.tx*m.ty;
  const a=k*co,b=k*si,d=k*co,e=-k*si;
  return[a,b,e,d,s.x-a*base.px-e*base.py,s.y-b*base.px-d*base.py];
}
function prepHead8(){
  const p=heroPoseNow(T8HOLD[1]+.2),s=spineAt(p,0),origin=T8L(RP8(0,0)),k=SC8*RP8K.k;
  heldHead8={pose:p,spine:s,length:p.L,px:(s.x-S8X-origin[0])/k,py:(s.y-S8Y-origin[1])/k};
}
function clearHeadPath8(c,path){c.save();c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.fillStyle='#000';c.fill(path);c.restore();}
function clipOutside8(c,path){const area=new Path2D();area.rect(-2048,-2048,4096,4096);area.addPath(path);c.clip(area,'evenodd');}
function headBlock8(c,m,blk){
  c.save();c.transform(...m);
  if(blk==='sil'){
    c.fill(HEAD_OUT8);for(const e of EYE_ART8){for(const plate of e.plates)c.fill(plate.p);c.fill(e.red);c.fill(e.iris);}
    for(const w of NOSE8)c.fill(w);c.restore();return;
  }
  if(blk==='line')c.fill(HEAD_OUT8);else clearHeadPath8(c,HEAD_OUT8);
  for(const e of EYE_ART8){
    for(const plate of e.plates){if(blk==='line')c.fill(plate.p);else clearHeadPath8(c,plate.p);}
    clearHeadPath8(c,e.red);
    if(blk==='red'){c.fill(e.red);clearHeadPath8(c,e.ivory);}
    if(blk==='green'||blk==='blue'){c.save();c.globalAlpha*=blk==='green'?.83:.44;c.fill(e.teal);c.restore();clearHeadPath8(c,e.iris);}
    if(blk==='yellow')c.fill(e.iris);
    if(blk==='line'){
      c.save();c.globalAlpha=.74;c.lineWidth=1.03;c.stroke(e.red);c.globalAlpha=.45;c.lineWidth=.76;c.stroke(e.iris);c.restore();
    }
  }
  for(const w of NOSE8){
    clearHeadPath8(c,w);
    if(blk==='line'){c.save();c.lineWidth=1.28;c.stroke(w);c.restore();}
  }
  if(blk==='line')for(const n of NOSTRILS8)clearHeadPath8(c,n);
  c.restore();
}
function tonal8(c,box,stops){
  const g=c.createLinearGradient(...box);for(const [at,col] of stops)g.addColorStop(at,col);return g;
}
function headGlaze8(c,m,k){
  c.save();c.transform(...m);c.globalAlpha*=k;
  c.save();c.clip(HEAD_OUT8);
  for(const eye of EYE_ART8){clipOutside8(c,eye.plates[0].p);clipOutside8(c,eye.red);}
  for(const w of [...NOSE8,...NOSTRILS8])clipOutside8(c,w);
  c.fillStyle='rgba(14,13,18,.69)';c.fill(HEAD_OUT8);
  const rim=Pth8('M197 332 C191 309 202 288 218 278 C233 269 245 269 258 270');
  for(const [w,col] of [[14,'rgba(136,125,120,.30)'],[8,'rgba(187,170,155,.44)'],[3,'rgba(231,217,195,.67)']]){
    c.strokeStyle=col;c.lineWidth=w;c.stroke(rim);
  }
  c.save();c.clip(Pth8('M409 322 C450 364 358 487 286 479 L274 447 C280 418 270 404 284 374 C303 333 332 323 365 329Z'));
  const gillAlpha=c.globalAlpha;
  for(let j=14;j>0;j--){c.globalAlpha=gillAlpha*(.116+(14-j)*.008);c.lineWidth=j*2;c.strokeStyle='#dbc4b0';c.stroke(HEAD_OUT8);}
  c.globalAlpha=gillAlpha;
  c.strokeStyle=tonal8(c,[275,444,279,469],[[0,'rgba(51,34,25,0)'],[.52,'rgba(51,34,25,.27)'],[1,'rgba(43,28,20,.91)']]);
  c.lineWidth=3.3;c.stroke(HEAD_OUT8);
  c.restore();
  c.restore();
  for(const e of EYE_ART8){
    c.save();clipOutside8(c,e.red);
    for(const [i,a] of e.plates.entries()){
      c.save();c.clip(a.p);
      c.fillStyle=tonal8(c,a.grad,[[0,'rgba(16,15,18,.83)'],[.70,'rgba(20,18,21,.96)'],[1,'rgba(65,53,53,.92)']]);c.fill(a.p);
      // 罩染只贴着同一片甲的外唇往里退，避免硬直的灰带横跨整片黑甲。
      c.strokeStyle=tonal8(c,a.grad,[[0,'rgba(200,177,157,0)'],[.35,'rgba(196,174,160,.02)'],[.63,'rgba(209,185,170,.49)'],[.88,'#ead3bf'],[1,'#f6e1cd']]);
      const alpha=c.globalAlpha;
      const nearHand=e===EYE_ART8[1]&&i<2, coats=nearHand?30:12;
      for(let n=coats;n>0;n--){
        const j=12*n/coats, opacity=.132+(12-j)*.011;
        c.globalAlpha=alpha*(nearHand?1-Math.pow(1-opacity,12/coats):opacity);
        c.lineWidth=j*(i===0?1.87:1.56)*(nearHand?.92:1);c.stroke(a.p);
      }
      if(nearHand){
        const tip=i===0?468:444;
        c.globalAlpha=alpha;
        // 指腹贴着鳃的内转面，浓墨在掌边收住，粉白只顺右侧朝光的弧留下。
        const hollow=i===0?[274,463.6,29,21]:[248.5,439.5,18,12];
        if(i===1)c.globalAlpha*=.36;
        blush8(c,...hollow,[[0,'rgba(33,24,20,.93)'],[.37,'rgba(39,29,23,.82)'],[.73,'rgba(51,39,32,.45)'],[1,'rgba(55,42,31,0)']]);
        c.globalAlpha=alpha;
        c.strokeStyle=tonal8(c,[262,tip-22,272,tip],[[0,'rgba(50,34,23,0)'],[.52,'rgba(50,34,23,.22)'],[1,'rgba(44,29,20,.9)']]);
        c.lineWidth=i===0?3.8:2.45;c.stroke(a.p);
      }
      c.restore();
    }
    c.restore();
    // 两层水色从朝上的深石青退到朝下的粉白。黄眼珠只在迎光的一角留重色。
    c.save();c.clip(e.red);clipOutside8(c,e.ivory);
    c.fillStyle=tonal8(c,e.wash,[[0,'rgba(173,52,46,.32)'],[.6,'rgba(237,91,77,.77)'],[1,'rgba(209,81,71,.82)']]);c.fill(e.red);c.restore();
    c.save();c.clip(e.ivory);clipOutside8(c,e.iris);
    c.fillStyle=tonal8(c,e.wash,[[0,'#284647'],[.45,'#305456'],[.59,'#517774'],[.73,'#95a69d'],[.89,'#ddd4bf'],[1,'#f6e7d5']]);c.fill(e.ivory);c.restore();
    c.fillStyle=tonal8(c,e.gold,[[0,'rgba(227,160,40,.67)'],[.36,'rgba(248,204,100,.83)'],[.71,'rgba(247,224,176,.94)'],[1,'rgba(247,237,211,.97)']]);c.fill(e.iris);
    c.lineWidth=1;c.strokeStyle='rgba(81,70,48,.67)';c.stroke(e.iris);
  }
  for(const v of NOSTRILS8){c.fillStyle='#f7e6cc';c.fill(v);}
  for(const w of NOSE8){
    c.save();c.clip(w);c.fillStyle=tonal8(c,[188,299,189,322],[[0,'rgba(253,249,229,.85)'],[.7,'rgba(208,207,194,.82)'],[1,'rgba(126,149,150,.66)']]);c.fill(w);c.restore();
  }
  c.restore();
}

// 鳞片的两端落在相邻一排的弧背上。共用鱼身坐标, 鱼弯身时两排也能咬合。
function fishWarp8(p){
  const count=48,origin=T8L(RP8(0,0)),scale=SC8*RP8K.k,relative=p.L/heldHead8.length,mat=[];
  for(let i=0;i<=count;i++){
    const u=i/count,base=spineAt(heldHead8.pose,u),s=spineAt(p,u);
    const x=(base.x-S8X-origin[0])/scale,y=(base.y-S8Y-origin[1])/scale;
    const a=(s.tx*base.tx+s.ty*base.ty)*relative*scale,b=(s.ty*base.tx-s.tx*base.ty)*relative*scale;
    mat.push([a,b,s.x-a*x+b*y,s.y-b*x-a*y]);
  }
  return (q,u)=>{
    const f=clamp(u)*count,i=Math.min(count-1,Math.floor(f)),a=mat[i],b=mat[i+1],v=f-i;
    const co=lerp(a[0],b[0],v),si=lerp(a[1],b[1],v);
    return [co*q[0]-si*q[1]+lerp(a[2],b[2],v),si*q[0]+co*q[1]+lerp(a[3],b[3],v)];
  };
}
function scales8(){
  // 把鱼侧的弧格落在定姿的纸面上。竖列沿鱼胸站起，到腹部斜转，尾柄上的间距收紧。
  const columns=[202,221,242,262,283,305,327,351,375,399,423,448,474,500,524,547,571,594,616,636,655,674,692,710,727,744,760];
  const phase=[-1.31,-1.12,-.94,-.77,-.56,-.33,-.17,0,.21,.48,.83,1.26,1.78,2.42,3.13,3.93,4.76,5.58,6.38,7.16,7.91,8.62,9.32,10.03,10.72,11.39,12.06];
  const vertex=(i,j)=>{
    const x=columns[i],turn=smooth(348,565,x),tail=smooth(526,675,x);
    const step=21.5-5.2*tail+1.4*Math.sin((x-270)/128);
    const y=420+(j-phase[i])*step;
    const shear=-.068+.52*turn+.042*Math.sin((y-415)/60);
    const px=x+(y-420)*shear+1.05*Math.sin(i*.76+j*.65),py=y+1.2*Math.sin(i*.81-j*.68);
    // 腹面从鱼胸转向尾柄，弧格从斜下转到平伸，横看成窄一些的鳞。
    const roll=smooth(411,531,py)*smooth(335,457,px);
    const old=[px+roll*(-.21*(px-505)+.30*(py-530)),py+roll*(-.155*(px-505)-.025*(py-530))];
    if(i<19)return old;
    // The last six rows taper with the round stalk. Their upright backs
    // have a gradually shorter pitch; each arc shares both neighbours' knots.
    const cols=[626.6,639.4,648.4,655.1,662.2,668.4,674.8,681.4];
    const row=[438.8,444.7,451.7,456.2,461.0,465.5,470.5,474.4];
    const pitch=[16.7,15.3,13.8,12.6,11.8,10.3,9.5,9.1];
    const d=i-19,yy=row[d]+(j-8)*pitch[d]+.44*Math.sin(i*.83+j*.78);
    const xx=cols[d]+(yy-439)*(.105-.010*d)+.51*Math.sin(i*1.06-j*.61);
    return [xx,yy];
  };
  const stations=Array.from({length:89},(_,i)=>{
    const u=lerp(.065,UB8,i/88);
    return [u,restFlank8(u,-1),restFlank8(u,1)];
  });
  const register=([x,y])=>{
    let best=Infinity,station=.065,height=0,prev=null;
    for(const [u,b,t] of stations){
      const dx=t[0]-b[0],dy=t[1]-b[1],f=((x-b[0])*dx+(y-b[1])*dy)/(dx*dx+dy*dy||1);
      const normal=((x-b[0])*dy-(y-b[1])*dx)/(Math.hypot(dx,dy)||1);
      if(prev&&prev.normal*normal<=0){
        const t=prev.normal/(prev.normal-normal||1);
        return [x,y,lerp(prev.u,u,t),2*lerp(prev.f,f,t)-1];
      }
      const dist=Math.abs(normal);
      if(dist<best){best=dist;station=u;height=2*f-1;}
      prev={normal,u,f};
    }
    return [x,y,station,height];
  };
  const scales=[];
  for(let i=0;i<columns.length-1;i++)for(let j=-6;j<=20;j++){
    const a=vertex(i,j),h=vertex(i+1,j),v=vertex(i,j+1);
    if(a[1]<267||a[1]>616||a[0]<213||a[0]>687)continue;
    const ar=register(a);
    if(a[0]>665){if(a[1]<411||a[1]>461)continue;}else if(ar[3]<-1.39||ar[3]>1.5)continue;
    const rng8=rng(88009+i*199+(j+20)*37);
    const belly=-.87-.24*smooth(653,674,a[0])+.039*Math.sin(i*1.7+j*.87);
    const hx=h[0]-a[0],hy=h[1]-a[1],vx=v[0]-a[0],vy=v[1]-a[1];
    let tx=hx/Math.hypot(hx,hy)+vx/Math.hypot(vx,vy),ty=hy/Math.hypot(hx,hy)+vy/Math.hypot(vx,vy),tl=Math.hypot(tx,ty);
    tx/=tl;ty/=tl;
    const ribs=[];
    const shoulder=1-smooth(393,485,a[0]),pick=rng8();
    const count=3+(pick>lerp(.56,.24,shoulder)?1:0),standardCount=3+(pick>.56?1:0);
    const pitch=Math.min(Math.hypot(hx,hy),Math.hypot(vx,vy));
    const origins=count===4?[.40,.16,-.15,-.39]:[.36,.10,-.29];
    const lengths=count===4?[.28,.66,.53,.25]:[.35,.65,.41];
    for(let s=0;s<count;s++){
      const t=s-(count-1)*.5,along=.02+.15*Math.abs(t);
      const variation=s<standardCount?rng8():.5+.45*Math.sin(i*.79+j*1.73);
      const len=pitch*lerp(.59-.18*Math.abs(t)+.07*variation,lengths[s]+.08*(variation-.5),shoulder);
      const oldX=along*(t<0?hx-.61*hy:vx+.61*vy),oldY=along*(t<0?hy+.61*hx:vy-.61*vx);
      // 肩鳞的两长笔和两根短锋分属格口两边，各从弧边下笔。保留鳞格交点的朱色。
      const hEdge=origins[s]>0,at=Math.abs(origins[s])*(.94+.11*variation);
      const ex=hEdge?hx:vx,ey=hEdge?hy:vy,bow=(hEdge?1:-1)*.195*4*at*(1-at);
      const x=a[0]+lerp(oldX,at*ex-bow*ey,shoulder);
      const y=a[1]+lerp(oldY,at*ey+bow*ex,shoulder);
      const spread=t*lerp(.065,.024,shoulder);
      const middle=register([x+tx*len*.55-ty*spread,y+ty*len*.55+tx*spread]);
      const end=register([x+(tx-ty*spread)*len,y+(ty+tx*spread)*len]);
      if((a[0]<638||s<2)&&end[3]>belly-.01&&ar[3]>belly)ribs.push([register([x,y]),middle,end]);
    }
    if(i>=19){
      ribs.length=0;
      const wide=Math.abs(hx),pitchY=Math.abs(vy);
      const ends=wide>9?[.43,.30,.19]:[.46,.26];
      for(const [n,fraction] of ends.entries()){
        const yStart=(n+.80)*pitchY*.176,offset=.83+.12*n;
        const start=[a[0]+offset+vx*yStart/pitchY,a[1]+yStart];
        const end=[start[0]+wide*fraction,start[1]+.4+n*.44];
        if(register(end)[3]>belly+.09)ribs.push([register(start),register([start[0]+wide*fraction*.5,start[1]+.04]),register(end)]);
      }
    }
    for(const [x,y,sign,etch] of [[hx,hy,1,ribs],[vx,vy,-1,[]]]){
      const nib=rng8(),turn=smooth(620,637,a[0]);
      const oldBend=sign*(.175+.047*nib);
      const bend=lerp(oldBend,sign===1?-.10-.041*nib:-.100-.040*nib,turn),arc=[];let prev=null,cutStart=false,cutEnd=false;
      for(let s=0;s<=12;s++){
        const t=s/12,b=4*t*(1-t)*bend*(1+.12*(t-.5));
        const pt=register([a[0]+x*t-y*b,a[1]+y*t+x*b]);if(pt[0]>665)pt[3]=clamp((448-pt[1])/26)*2-1;
        if(prev&&(pt[3]>belly)!==(prev[3]>belly)){
          const f=(belly-prev[3])/(pt[3]-prev[3]);
          arc.push(prev.map((a,k)=>lerp(a,pt[k],f)));
          if(pt[3]>belly)cutStart=true;else cutEnd=true;
        }
        if(pt[3]>belly)arc.push(pt);
        prev=pt;
      }
      if(i>=19&&sign===1&&arc.length>6)arc.splice(0,i>21?2:1);
      if(arc.length>1)scales.push({arc,ribs:etch,cutStart,cutEnd,peduncle:a[0]>=648?2:a[0]>=629?1:0,shoulderTone:Math.round(shoulder*3),gold:ar[3]>-.35?2:ar[3]>-.67?1:0});
    }
  }
  return scales;
}
function scaleLines8(c,scales,ribs){
  c.beginPath();
  for(const s of scales){
    if(ribs){for(const [a,m,b] of s.ribs){c.moveTo(...a);c.quadraticCurveTo(...m,...b);}}
    else if(!s.cutStart&&!s.cutEnd){s.arc.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));}
  }
  c.stroke();
  if(ribs)return;
  // 最下面的几行各自收锋，留出淡粉色的鱼腹边。
  c.save();c.fillStyle=c.strokeStyle;c.beginPath();
  for(const s of scales){
    if(!s.cutStart&&!s.cutEnd)continue;
    const line=s.arc,n=line.length,right=[];
    for(let i=0;i<n;i++){
      const q=line[i],p=line[Math.max(0,i-1)],b=line[Math.min(n-1,i+1)];
      const dx=b[0]-p[0],dy=b[1]-p[1],len=Math.hypot(dx,dy)||1;
      const w=c.lineWidth*.5*Math.min(1,s.cutStart?i/3:1,s.cutEnd?(n-1-i)/3:1);
      const x=-dy*w/len,y=dx*w/len;
      if(i)c.lineTo(q[0]+x,q[1]+y);else c.moveTo(q[0]+x,q[1]+y);
      right.push([q[0]-x,q[1]-y]);
    }
    for(let i=n-1;i>=0;i--)c.lineTo(...right[i]);c.closePath();
  }
  c.fill();c.restore();
}
function scaledBody8(c,g){path8(c,g.top.concat(g.endScales,g.bot.slice().reverse()));}
function removeFin8(c,fin){
  c.save();c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.fillStyle='#000';path8(c,fin.poly);c.fill();c.restore();
}
function omitFin8(c,fin){
  const a=new Path2D();a.rect(-100000,-10000,200000,20000);
  const b=new Path2D();fin.poly.forEach((q,i)=>i?b.lineTo(...q):b.moveTo(...q));b.closePath();a.addPath(b);c.clip(a,'evenodd');
}
function bodyGlaze8(c,p,g,k){
  c.save();scaledBody8(c,g);c.clip();omitFin8(c,g.dors);
  const world=c.getTransform();c.transform(...g.m);clipOutside8(c,HEAD_OUT8);
  for(const e of EYE_ART8){clipOutside8(c,e.plates[0].p);clipOutside8(c,e.red);}
  c.setTransform(world);c.globalAlpha*=k;const alpha=c.globalAlpha;
  const ink=p.L/303;
  // 朱红的鱼肩墨色重，至腹线变杏粉。分染的每道水色都沿整条鱼腹，鳞脚在粉白处留纸。
  c.fillStyle='#eb3d34';scaledBody8(c,g);c.fill();
  const shoulder=g.surface(.16,.55),side=g.surface(.45,.07);
  const shoulderWidth=Math.hypot(shoulder[0]-side[0],shoulder[1]-side[1]);
  const vermilion=c.createRadialGradient(...shoulder,0,...shoulder,shoulderWidth);
  vermilion.addColorStop(0,'rgba(166,32,39,.43)');
  vermilion.addColorStop(.44,'rgba(177,34,42,.30)');
  vermilion.addColorStop(1,'rgba(177,34,42,0)');
  c.fillStyle=vermilion;scaledBody8(c,g);c.fill();
  for(let band=0;band<36;band++){
    const f=band/36;
    const border=[];
    for(let i=0;i<=50;i++){
      const u=lerp(.065,UB8,i/50),belly=lerp(-.97,-.39,smooth(.20,.47,u));
      border.push(g.surface(u,lerp(belly,-1,f)));
    }
    const a=.008+.096*smooth(.18,.84,f);
    c.fillStyle='rgba(255,205,164,'+a+')';
    polyFill(c,border.concat(g.bot.slice().reverse()));
  }
  c.save();
  const from=Math.floor(g.M*.84);
  path8(c,g.top.slice(from).concat(g.endScales,g.bot.slice(from).reverse()));c.clip();
  const stalk=g.warp([652,434],.634),end=g.warp([682,435],UB8);
  const rootRed=c.createLinearGradient(...stalk,...end);
  rootRed.addColorStop(0,'rgba(232,63,51,0)');rootRed.addColorStop(.65,'rgba(235,74,54,.24)');rootRed.addColorStop(1,'rgba(240,121,69,.43)');
  c.fillStyle=rootRed;scaledBody8(c,g);c.fill();c.restore();
  c.globalAlpha=alpha;c.lineJoin='round';c.lineCap='round';
  // 鳞弧下侧是墨，上侧一线泥金；腹面退色的鳞上，金线随之短浅。
  const rootRows=[0,1,2].map(n=>g.scales.filter(s=>s.peduncle===n));
  for(const [band,tone,width] of [[0,'#592c22',.72],[1,'#77352b',.62],[2,'#88372b',.50]]){
    c.strokeStyle=tone;c.lineWidth=width*ink;scaleLines8(c,rootRows[band],false);
  }
  const brushRibs=(scales,tone,width)=>{
    c.beginPath();
    for(const s of scales)for(const [a,m,b] of s.ribs){
      const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*width*ink,ny=dx/l*width*ink;
      c.moveTo(a[0]-.18*nx,a[1]-.18*ny);
      c.quadraticCurveTo(m[0]-.60*nx,m[1]-.60*ny,b[0],b[1]);
      c.quadraticCurveTo(m[0]+.68*nx,m[1]+.68*ny,a[0]+.37*nx,a[1]+.37*ny);c.closePath();
    }
    c.fillStyle=tone;c.fill();
  };
  const shoulderShadows=['#57251c','#65271d','#702c21','#793225'];
  const shoulderRows=shoulderShadows.map((tone,i)=>rootRows[0].filter(s=>s.shoulderTone===i));
  shoulderRows.forEach((rows,i)=>brushRibs(rows,shoulderShadows[i],1.05-.027*i));
  brushRibs(rootRows[1],'#74332a',.67);
  brushRibs(rootRows[2],'#813830',.46);
  c.translate(-.18*ink,-.21*ink);
  for(const [t,colour,rib] of [[2,'rgba(255,204,131,.97)','rgba(255,199,122,.93)'],[1,'rgba(254,182,100,.79)','rgba(248,166,91,.65)'],[0,'rgba(249,164,100,.37)','rgba(247,153,88,.38)']]){
    const rows=rootRows[0].filter(s=>s.gold===t);
    c.strokeStyle=colour;c.lineWidth=.27*ink;scaleLines8(c,rows,false);
    shoulderRows.forEach((area,i)=>{
      c.save();c.globalAlpha*=1-.045*i;
      brushRibs(area.filter(s=>s.gold===t),rib,.48-.006*i);c.restore();
    });
  }
  for(const [band,tint,size] of [[1,'rgba(253,184,110,.86)',.26],[2,'rgba(251,169,106,.81)',.23]]){
    c.strokeStyle=tint;c.lineWidth=size*ink;
    scaleLines8(c,rootRows[band],false);brushRibs(rootRows[band],tint,size+.05);
  }
  c.restore();
}
// The blind end of the little lower vane sits under the last body scales.
// Its hidden overlap follows the same flank section even in the tight turn.
const rearRootBind8=new Map();
for(const q of [...TAIL_ART8[0].left,...TAIL_ART8[0].right,...TAIL_ART8[0].rays.flat()]){
  const weight=(1-smooth(665,678.8,q[0]))*(1-smooth(444,456,q[1]));
  if(!weight)continue;
  let station=UB8,best=Infinity;
  for(let i=0;i<=45;i++){
    const u=lerp(.52,UB8,i/45),a=restFlank8(u,-1),b=restFlank8(u,1);
    const dx=b[0]-a[0],dy=b[1]-a[1];
    const v=clamp(((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy||1));
    const distance=(a[0]+dx*v-q[0])**2+(a[1]+dy*v-q[1])**2;
    if(distance<best){best=distance;station=u;}
  }
  rearRootBind8.set(q,{station,weight});
}

const SCALE_ART8=scales8();
const FAN_JOIN8=[[670,437],[703,430],[741,426],[781,420],[805,418],[803,427],[778,436],[741,441],[702,443]];
let NG8=null;
function nianGeom(p){
  if(NG8&&NG8.p===p)return NG8;
  const warp=fishWarp8(p),surface=(u,v)=>warp(restFlank8(u,v),u);
  const top=[],bot=[],M=60;
  for(let i=0;i<=M;i++){const u=lerp(.065,UB8,i/M);top.push(surface(u,1));bot.push(surface(u,-1));}
  const mapFin=(f,binding)=>{
    const follow=q=>warp(q,binding(q)),left=f.left.map(follow),right=f.right.map(follow);
    return {left,right,poly:left.concat(right.slice().reverse()),rays:f.rays.map(r=>r.map(follow)),restRays:f.rays,joinRight:f.joinRight,joinLeft:f.joinLeft};
  };
  const tailU=([x,y])=>UB8+TL8*clamp((x-665+.30*Math.abs(y-438))/320);
  const bodyU=([x])=>lerp(.22,.64,clamp((x-306)/344));
  const lowerTailU=q=>{
    const buried=rearRootBind8.get(q);
    return buried?lerp(tailU(q),buried.station,buried.weight):tailU(q);
  };
  const lobes=TAIL_ART8.map((f,i)=>mapFin(f,i===0?lowerTailU:tailU));
  const fins=OTHER_FINS8.map((f,i)=>mapFin(f,i===0?()=>.18:i===1?()=>.395:()=>.59));
  const place=q=>warp(q,q[2]);
  const scales=SCALE_ART8.map(({arc,ribs,gold,shoulderTone,cutStart,cutEnd,peduncle})=>({arc:arc.map(place),ribs:ribs.map(r=>r.map(place)),gold,shoulderTone,cutStart,cutEnd,peduncle}));
  const bridge=FAN_JOIN8.map(q=>warp(q,tailU(q)));
  // The last little scales curve round the end of the tail stalk.
  const endScales=curvePts([[668.1,423.9],[671.7,426.1],[674.7,429.5],[676.2,434.2],[676.3,439.1],[675.5,443.6],[673.5,447.1],[669.4,449.8]],25).map(q=>warp(q,UB8));
  const makeJoinPath=f=>{
    const finMask=new Path2D();
    const shared=[[669,437],[689,428],[713,430],[735,423],[736,434],[715,438],[688,445],[670,445]].map(q=>warp(q,tailU(q)));
    for(const points of [f.poly,shared]){
    const area=points.reduce((a,q,i)=>{const r=points[(i+1)%points.length];return a+q[0]*r[1]-q[1]*r[0];},0);
    const loop=area<0?points.slice().reverse():points;
    loop.forEach((q,i)=>i?finMask.lineTo(...q):finMask.moveTo(...q));finMask.closePath();
  }
    return finMask;
  };
  lobes[2].rootJoin=makeJoinPath(lobes[2]);lobes[3].rootJoin=makeJoinPath(lobes[3]);
  NG8={p,m:headMatrix8(p),warp,top,bot,endScales,M,surface,scales,bridge,lobes,fins,dors:mapFin(DORS8,bodyU),root:warp([670,437],UB8)};
  return NG8;
}
function inkFin8(c,f,k,kind,membrane){
  const line=(points)=>{c.beginPath();points.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();};
  c.save();c.lineWidth=.49*k;
  if(f.joinLeft)line(f.left.slice(Math.floor(f.left.length*.30)));else line(f.left);
  if(f.joinRight)line(f.right.slice(Math.floor(f.right.length*.32)));else line(f.right);
  const alpha=c.globalAlpha;if(membrane)c.clip(membrane);else{path8(c,f.poly);c.clip();}
  for(let j=0;j<f.rays.length;j++){
    c.globalAlpha=alpha*(kind==='dors'?.78:kind==='tail'?.755+.068*Math.sin(j*5.4):.66+.13*Math.sin(j*5.4));
    const pts=f.rays[j],width=kind==='breast'?([.84,.72,.30,.78,.34,.80,.30,.64,.31,.50,.36][j])*k:(kind==='dors'?.62:kind==='tail'?.42:.48)*k;
    if(kind==='breast')c.globalAlpha=alpha*.78;
    const left=[],right=[];
    for(let i=0;i<pts.length;i++){
      const t=i/(pts.length-1),q=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
      const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
      const rest=f.restRays[j][i];
      const rootInk=kind==='tail'?(.34+.66*smooth(6,72,Math.hypot((rest[0]-670)*.93,rest[1]-438))):1;
      const pressure=rootInk*(.15+.85*Math.min(1,t/.09,(1-t)/(.12+.045*(j%4))))*(.92+.08*Math.sin(t*15+j));
      const nx=-dy/len*width*pressure*.5,ny=dx/len*width*pressure*.5;
      left.push([q[0]+nx,q[1]+ny]);right.push([q[0]-nx,q[1]-ny]);
    }
    polyFill(c,left.concat(right.reverse()));
  }
  c.restore();
}
function nianFishParts(c,p,blk){
  const g=nianGeom(p),k=p.L/303;
  c.lineJoin='round';c.lineCap='round';
  const fillFins=()=>{polyFill(c,g.bridge);for(const f of [...g.lobes,...g.fins,g.dors]){path8(c,f.poly);c.fill();}};
  if(blk==='sil'){scaledBody8(c,g);c.fill();fillFins();headBlock8(c,g.m,blk);return;}
  if(blk==='yellow'){
    fillFins();c.save();scaledBody8(c,g);c.clip();c.lineWidth=.53*k;scaleLines8(c,g.scales,false);c.lineWidth=.25*k;scaleLines8(c,g.scales,true);c.restore();
  }else if(blk==='red'){
    scaledBody8(c,g);c.fill();removeFin8(c,g.dors);
  }else if(blk==='line'){
    for(const f of g.lobes){inkFin8(c,f,k,'tail',f.rootJoin);}
    c.save();c.globalAlpha*=.71;
    for(const [j,ray] of jointRays8.entries()){
      const mapInk=q=>g.warp(q,UB8+TL8*clamp((q[0]-665+.30*Math.abs(q[1]-438))/320));
      const start=mapInk([685+j%2*8,436]),full=mapInk([739+j*1.5,429]);
      const pen=c.createLinearGradient(...start,...full);
      pen.addColorStop(0,'rgba(0,0,0,0)');pen.addColorStop(.28,'rgba(0,0,0,.14)');pen.addColorStop(.71,'rgba(0,0,0,.62)');pen.addColorStop(1,'#000');c.fillStyle=pen;
      const pts=ray.map(q=>g.warp(q,UB8+TL8*clamp((q[0]-665+.30*Math.abs(q[1]-438))/320)));
      kline(c,pts,.40*k,{ti:.18,to:.25,sw:.03,n:48});
    }
    c.restore();
    for(const f of g.fins){
      removeFin8(c,f);inkFin8(c,f,k,f===g.fins[0]?'breast':'fin');
      if(f===g.fins[0])kline(c,f.left.slice(0,36),1.14*k,{ti:.07,to:.64,sw:.08,seed:8732});
    }
    c.save();c.globalCompositeOperation='destination-out';scaledBody8(c,g);c.fill();c.restore();
    kline(c,g.top,.76*k,{seed:901,ti:.03,to:.29,sw:.1,n:60});
    kline(c,g.bot,.74*k,{seed:902,ti:.02,to:.25,sw:.1,n:60});
    // 墨线版也刻出鱼鳞，套版和水色在同一刀痕的两侧留极细的金边。
    c.save();scaledBody8(c,g);c.clip();c.globalAlpha*=.80;c.lineWidth=.42*k;scaleLines8(c,g.scales,false);c.restore();
    removeFin8(c,g.dors);inkFin8(c,g.dors,k,'dors');
  }
  headBlock8(c,g.m,blk);
}
function nianFishPaint(c,p,k){
  const g=nianGeom(p),r=g.root,unit=p.L/303;
  c.save();c.globalAlpha*=k;
  const wash=c.createRadialGradient(...r,1*unit,...r,77*unit);
  for(const [x,col] of [[0,'#d24335'],[.13,'#e25135'],[.35,'#f57837'],[.58,'#f99f3c'],[.78,'#fbbd45'],[1,'#ffca59']])wash.addColorStop(x,col);
  c.globalAlpha*=.98;c.fillStyle=wash;
  polyFill(c,g.bridge);
  for(const f of g.lobes){path8(c,f.poly);c.fill();}
  const redRim=(f,edge,end,strength)=>{
    c.save();path8(c,f.poly);c.clip();
    const glaze=c.createLinearGradient(...r,...end);
    for(const [t,col] of [[0,'rgba(184,49,38,.74)'],[.27,'rgba(221,66,44,.92)'],[.62,'rgba(236,94,48,.91)'],[.89,'rgba(224,111,47,.67)'],[1,'rgba(236,151,69,.18)']])glaze.addColorStop(t,col);
    c.strokeStyle=glaze;c.lineJoin='round';c.lineCap='round';const alpha=c.globalAlpha;
    c.beginPath();edge.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));
    for(let j=9;j>0;j--){c.globalAlpha=alpha*strength*(.088+(9-j)*.004);c.lineWidth=(1+j*1.8)*unit;c.stroke();}
    c.restore();
  };
  redRim(g.lobes[1],g.lobes[1].right,g.lobes[1].right[65],1.35);
  redRim(g.lobes[2],g.lobes[2].left,g.lobes[2].left[61],1.4);
  redRim(g.lobes[3],g.lobes[3].right,g.lobes[3].right[67],1.32);
  const mapTail=q=>g.warp(q,UB8+TL8*clamp((q[0]-665+.30*Math.abs(q[1]-438))/320));
  // 透光的金黄和贴在背面的朱红分别沿每瓣转面敷染，翻过来的窄唇另留明色。
  const stains=[
    [0,[681,466],[699,490],[690,462],[237,100,57],.76],
    [1,[665,399],[665,368],[685,400],[214,59,44],.70],
    [2,[685,421],[712,400],[677,408],[218,60,45],.82],
    [3,[691,446],[735,459],[685,460],[224,68,44],.83],
    [0,[704,506],[735,534],[695,524],[255,206,92],.90],
    [1,[642,300],[700,286],[646,334],[255,212,97],.81],
    [1,[711,322],[780,282],[720,337],[231,82,48],.65],
    [1,[762,283],[829,250],[771,302],[246,115,54],.63],
    [1,[803,258],[850,244],[808,273],[255,202,80],.66],
    [1,[895,295],[896,315],[905,292],[255,205,116],.74],
    [2,[729,372],[799,322],[743,393],[229,79,43],.80],
    [2,[821,329],[889,350],[813,350],[242,108,45],.81],
    [2,[879,350],[940,374],[871,372],[244,126,44],.78],
    [2,[846,390],[907,381],[849,368],[255,199,69],.66],
    [2,[920,433],[890,439],[917,422],[250,154,66],.70],
    [3,[740,485],[809,519],[753,462],[235,80,47],.79],
    [3,[784,496],[843,527],[792,479],[234,92,48],.73],
    [3,[812,452],[856,490],[797,477],[255,193,63],.71],
    [3,[851,516],[854,550],[824,502],[255,189,65],.79],
    [3,[818,578],[847,572],[820,568],[237,111,61],.80]
  ];
  for(const [leaf,center,along,across,rgb,opacity] of stains){
    const o=mapTail(center),u=mapTail(along),v=mapTail(across);
    c.save();path8(c,g.lobes[leaf].poly);c.clip();
    c.transform(u[0]-o[0],u[1]-o[1],v[0]-o[0],v[1]-o[1],...o);
    const water=c.createRadialGradient(0,0,0,0,0,1);
    water.addColorStop(0,'rgba('+rgb+','+opacity+')');
    water.addColorStop(.51,'rgba('+rgb+','+opacity*.67+')');
    water.addColorStop(1,'rgba('+rgb+',0)');
    c.fillStyle=water;c.fillRect(-1,-1,2,2);c.restore();
  }
  // Folded inner faces follow the same warp as the tail membrane.
  const curls=[
    [1,[[878,260],[889,275],[897,292],[897,308],[887,317]],[[880,263],[889,278],[894,294],[893,307],[887,317]]],
    [2,[[942,404],[938,418],[926,432],[910,438],[892,442],[880,453]],[[937,402],[934,414],[924,427],[909,434],[890,438],[880,453]]],
    [3,[[849,545],[839,560],[825,571],[811,574],[799,568],[790,561]],[[852,546],[843,561],[829,575],[812,579],[798,573],[790,561]]]
  ];
  for(const [i,outside,inside] of curls){
    const map=q=>g.warp(q,UB8+TL8*clamp((q[0]-665+.30*Math.abs(q[1]-438))/320));
    const lip=curvePts(outside,35).map(map),under=curvePts(inside,35).map(map);
    c.save();path8(c,g.lobes[i].poly);c.clip();
    const tone=c.createLinearGradient(...lip[0],...lip[22]);tone.addColorStop(0,'rgba(173,85,39,.04)');tone.addColorStop(.39,'rgba(173,85,39,.53)');tone.addColorStop(1,'rgba(198,109,47,.66)');
    c.fillStyle=tone;polyFill(c,lip.concat(under.slice().reverse()));
    c.fillStyle='rgba(255,221,119,.75)';kline(c,lip.slice(4,30),1.05*unit,{ti:.34,to:.39,sw:.03,n:35});c.restore();
  }
  // Outside the narrow stalk the original overlapping mid-fin wash stays intact.
  const outerBridge=[[727,429],[741,426],[781,420],[805,418],[803,427],[778,436],[741,441],[727,441.6]];
  polyFill(c,outerBridge.map(mapTail));
  const washFin=(f,from,to)=>{
    const grad=c.createLinearGradient(...from,...to);
    for(const [x,col] of [[0,'#b44b29'],[.21,'#d77339'],[.55,'#eea345'],[.87,'#f4bd57'],[1,'#f5cd6a']])grad.addColorStop(x,col);
    c.fillStyle=grad;path8(c,f.poly);c.fill();
  };
  g.fins.forEach((f,i)=>washFin(f,f.left[0],f.right[i===2?f.right.length-1:Math.floor(f.right.length*.83)]));
  c.save();path8(c,g.fins[0].poly);c.clip();
  const umber8=g.warp([292,491],.18),lemon8=g.warp([272,576],.18);
  c.fillStyle=tonal8(c,[...umber8,...lemon8],[[0,'#ee8241'],[.31,'#f39d44'],[.62,'#ffc24a'],[.86,'#ffcc4c'],[1,'#ffcf55']]);
  path8(c,g.fins[0].poly);c.fill();
  const finRim=[[284,464],[277,474],[269,486],[260,498],[251,513],[245,526],[243,538]].map(q=>g.warp(q,.18));
  c.fillStyle=tonal8(c,[...finRim[0],...finRim[6]],[[0,'rgba(255,211,118,.48)'],[.24,'#ffd881'],[.68,'rgba(255,224,145,.82)'],[1,'rgba(255,223,135,0)']]);
  kline(c,finRim,1.4*unit,{ti:.15,to:.44,sw:.04,seed:8771});c.restore();
  c.save();c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.fillStyle='#000';scaledBody8(c,g);c.fill();c.restore();
  washFin(g.dors,g.warp([424,418],.34),g.warp([482,345],.44));
  c.save();path8(c,g.dors.poly);c.clip();c.strokeStyle='rgba(255,213,121,.84)';c.lineWidth=.65*unit;
  for(const points of g.dors.rays){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y+.63*unit):c.moveTo(x,y+.63*unit));c.stroke();}
  c.strokeStyle='#f9c975';c.lineWidth=1.55*unit;c.beginPath();g.dors.right.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();c.restore();
  c.save();c.transform(...g.m);clearHeadPath8(c,HEAD_OUT8);
  for(const e of EYE_ART8){for(const plate of e.plates)clearHeadPath8(c,plate.p);clearHeadPath8(c,e.red);}c.restore();
  c.restore();
}
function nianFishLights(c,p,k){const g=nianGeom(p);bodyGlaze8(c,p,g,k);headGlaze8(c,g.m,k);}
// 鱼最后才点睛；两颗墨点偏向同一侧，保持各自的透视和点笔先后。
function nianEyes(c,TR,p,t){
  c.save();c.setTransform(...TR);c.transform(...nianGeom(p).m);
  EYE_ART8.forEach((eye,i)=>{
    const e=smooth(T8EYE[i],T8EYE[i]+.05,t);if(e<=0)return;
    const [x,y,rx,ry]=eye.pupil,[gx,gy]=eye.glint,pop=e*(1+.26*Math.sin(Math.PI*clamp((t-T8EYE[i])/.12)));
    c.fillStyle='#624729';c.beginPath();c.ellipse(x,y,rx*pop,ry*pop,-.17,0,2*Math.PI);c.fill();
    c.fillStyle='#221b18';c.beginPath();c.ellipse(x+.28,y+.12,rx*.78*pop,ry*.8*pop,-.17,0,2*Math.PI);c.fill();
    c.fillStyle='rgba(255,243,211,.91)';c.beginPath();c.arc(gx,gy,.73*pop,0,2*Math.PI);c.fill();
  });
  c.restore();
}
// ---------- 画面（印面局部坐标，纸心 ±170）----------
const RP8K={px:435,py:222,k:0.358,x:-18.5,y:-61};   // tools/s8_panel.js 会把它写进 cmp/s8_meta.json，对照脚本按它换算
const RP8=(px,py)=>[(px-RP8K.px)*RP8K.k+RP8K.x,(py-RP8K.py)*RP8K.k+RP8K.y];
const SWEEP8={face:[[-20,-110],[-20,64]],lotus:[[-168,-64],[6,70]],cloth:[[-150,-40],[100,60]]};
function refSpace8(c){c.translate(...RP8(0,0));c.scale(RP8K.k,RP8K.k);}
function blush8(c,x,y,rx,ry,stops){
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);for(const [t,col] of stops)g.addColorStop(t,col);
  c.fillStyle=g;c.fillRect(-4,-4,8,8);c.restore();
}
function blushInside8(c,pts,x,y,rx,ry,stops){c.save();path8(c,pts);c.clip();blush8(c,x,y,rx,ry,stops);c.restore();}
// The face is hand-coloured over the printed outline. Each wash follows a painted
// plane: shaved scalp, cheek, underside of the jaw, and the eye sockets.
function portraitWash8(){
  if(B8.portraitWash)return B8.portraitWash;
  const left=334,top=127,width=169,height=193,scale=2;
  const sheet=mk(width*scale,height*scale),pen=sheet.getContext('2d'),im=pen.createImageData(sheet.width,sheet.height);
  const noise=rng(84503);
  const fade=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
  // Landmarks along the jaw. The underside of each cheek turns before the chin.
  const jaw=[[356,252],[362,269],[370,283],[378,293],[389,301],[397,305],[408,308],[411,308.4],[415,311],[420,313.2],[429,314.8],[436,314.7],[444,313.5],[452,309.7],[458,305.2],[463,303.6],[473,298],[481,290.3],[487,282],[492,271.5],[495,260],[496,246]];
  const jawHeight=x=>{
    let j=1;while(j<jaw.length-1&&x>jaw[j][0])j++;
    const a=jaw[j-1],b=jaw[j];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));
  };
  let red,green,blue;
  const glaze=(r,g,b,alpha)=>{
    if(alpha<=0)return; red+=(r-red)*alpha;green+=(g-green)*alpha;blue+=(b-blue)*alpha;
  };
  const oval=(x,y,cx,cy,rx,ry,tilt)=>{
    const dx=x-cx,dy=y-cy;
    return Math.hypot((dx+tilt*dy)/rx,(dy-tilt*dx)/ry);
  };
  const jawY=Array.from({length:sheet.width},(_,i)=>jawHeight(left+(i+.5)/scale));
  for(let j=0;j<sheet.height;j++)for(let i=0;i<sheet.width;i++){
    const x=left+(i+.5)/scale,y=top+(j+.5)/scale;
    red=252;green=247;blue=244;
    const dome=Math.hypot((x-419.5)/89.5,(y-234+Math.max(0,x-409)*.145)/84);
    const cap=fade(.748,1.035,dome)*(1-fade(215,242,y));
    glaze(119,152,177,.98*cap);
    glaze(153,173,190,.15*fade(.80,.99,dome)*(1-fade(172,192,y)));
    const scalpLight=(1-fade(.15,1,oval(x,y,391,147,52,17,-.18)))*.16
        +(1-fade(.14,1,oval(x,y,353,191,13.6,29,.22)))*.24;
    glaze(222,226,239,scalpLight*fade(.75,.92,dome));
    // Broad vermilion cheek washes; powder shows through below the mouth.
    const near=oval(x,y,390,268,40.5,33.2,-.13),far=oval(x,y,473,254,36.5,30,-.32);
    const rouge=Math.max(1-fade(.43,1.08,near),1-fade(.43,1.07,far));
    glaze(249,167,161,.99*rouge);
    const rimDistance=jawY[i]-y;
    const rimWidth=15.6-2.8*(1-fade(9,27,Math.abs(x-433)));
    const rim=(1-fade(-1,rimWidth,rimDistance))*fade(252,277,y);
    glaze(254,173,127,.96*rim);
    const farEdge=1-fade(0,15,495-x);
    glaze(248,173,135,.57*farEdge*fade(221,251,y)*(1-fade(274,291,y)));
    const jawSides=Math.max(1-fade(.24,1,oval(x,y,375,278,14,25,-.45)),1-fade(.2,1,oval(x,y,490,273,13,25,.35)));
    glaze(249,168,127,jawSides*.60);
    // A short almond-coloured fold marks each turn from the eye socket to the nose.
    const nasal=(cx,cy,span,rad,tilt)=>{
      const d=oval(x,y,cx,cy,span,rad,tilt);
      return 1-fade(.22,1,d);
    };
    glaze(249,192,147,.61*nasal(394,236,32,14,-.18));
    glaze(247,189,143,.64*nasal(458,226.8,28,13,-.29));
    // The nasal side of each socket has a firmer edge; its opposite side fades into the cheek.
    const leftT=Math.min(1,Math.max(0,(y-218)/36)),leftBridge=401.3+21*Math.sin(leftT*1.64);
    const rightT=Math.min(1,Math.max(0,(y-210)/43)),rightBridge=449.4-15.5*Math.sin(rightT*2.33);
    const lo=leftBridge-x,ro=x-rightBridge;
    const leftOrb=fade(-1.1,2,lo)*(1-fade(3,16,lo))*fade(218,234,y)*(1-fade(248,258,y));
    const rightOrb=fade(-1,2,ro)*(1-fade(4,20,ro))*fade(209,224,y)*(1-fade(245,257,y));
    glaze(248,192,145,.86*Math.max(leftOrb,rightOrb));
    const cheekNose=Math.max(nasal(414,257,11,17,.28),nasal(445,255,11,14,.25));
    glaze(249,184,143,.69*cheekNose);
    glaze(255,235,221,.65*nasal(422.5,263.7,8,5,-.15));
    // The powder lifts toward the two smile corners. A warmer stroke turns
    // under the nose before the otherwise very pale upper lip.
    glaze(255,248,243,.70*nasal(415.5,286.7,10.6,6.8,.10));
    glaze(255,248,242,.51*nasal(466.3,285.5,12.8,7.4,-.50));
    glaze(255,250,246,.43*nasal(434,262.4,15,7.0,-.17));
    glaze(253,180,126,.69*nasal(431.5,274.3,21,5.7,-.08));
    glaze(251,176,124,.68*nasal(434.3,300.4,5.5,3.35,-.12));
    const tex=(noise()-.5)*2.8+.9*Math.sin(x*.9+y*.14)*Math.sin(y*.73-x*.29);
    const pos=(j*sheet.width+i)*4;
    im.data[pos]=red+tex;im.data[pos+1]=green+tex;im.data[pos+2]=blue+tex;im.data[pos+3]=255;
  }
  pen.putImageData(im,0,0);B8.portraitWash=sheet;return sheet;
}

// The head reaches the heel of the palm at film time 1:48.450.
// The tips turn over their knuckles only after the forearm has taken the load.
const RECEIVE8={touch:103.10, covered:103.225, finish:103.831};
function receivePose8(t){
  const load=smooth(RECEIVE8.touch,103.235,t)*(1-smooth(103.31,103.77,t));
  const roll=smooth(103.12,103.41,t);
  const arm=q=>{
    const w=smooth(349,421,q[1]),d=q[1]-366;
    return [q[0]-load*w*(2.4+.046*d),q[1]+load*w*(3.2+.035*(q[0]-261))];
  };
  const cuff=q=>[q[0]-load*(5.25+.051*(q[1]-429)),q[1]+load*(3.2+.035*(q[0]-261))];
  const loose=q=>{
    const x=q[0]-260,y=q[1]-434,along=.33*x+.944*y,wide=.944*x-.33*y;
    const depth=3.9*Math.cos(Math.min(1,Math.abs(wide)/32)*Math.PI/2)*smooth(0,18,along);
    const angle=roll*.73,flex=roll*.47,side=wide*Math.cos(angle)-depth*Math.sin(angle);
    const length=along*Math.cos(flex)-wide*Math.sin(angle)*Math.sin(flex);
    const p=cuff([260+.944*side+.33*length,434-.33*side+.944*length]);
    return [p[0]-roll*2.3*smooth(0,45,along),p[1]+roll*1.8];
  };
  const anchors=[[255.5,456, -.105,-.994,21.6],[259.8,468.4, .165,-.986,26.0],[271.7,482.6,-.035,-.999,27.2]];
  const mat=headMatrix8(heroPoseNow(t)),end=headMatrix8(heroPoseNow(RECEIVE8.finish)),referenceScale=SC8*RP8K.k;
  const correction=q=>{
    const dx=((mat[0]-end[0])*q[0]+(mat[2]-end[2])*q[1]+mat[4]-end[4])/referenceScale;
    const dy=((mat[1]-end[1])*q[0]+(mat[3]-end[3])*q[1]+mat[5]-end[5])/referenceScale;
    return [dx,dy];
  };
  // The gill projects as a convex rim. A fingertip with an angle phi around
  // that rim extends R*(1-cos(phi)) into its near face (zero at tangency).
  const surfaceSamples=[];
  const refOrigin=T8L(RP8(0,0));
  const toPrint=([x,y])=>[(mat[0]*x+mat[2]*y+mat[4]-S8X-refOrigin[0])/referenceScale,
                           (mat[1]*x+mat[3]*y+mat[5]-S8Y-refOrigin[1])/referenceScale];
  for(const [a,b,c,d] of [
    [[201,340],[204,359],[210,375],[220,396]],[[220,396],[231,424],[249,460],[270,466]],
    [[270,466],[281,469],[294,468],[298,459]],[[298,459],[303,450],[296,432],[289,415]]
  ]){
    for(let i=0;i<=18;i++){
      if(i===0&&surfaceSamples.length)continue;
      const u=i/18,v=1-u;
      surfaceSamples.push(toPrint([0,1].map(k=>a[k]*v*v*v+3*b[k]*v*v*u+3*c[k]*v*u*u+d[k]*u*u*u)));
    }
  }
  const rimDistance=q=>{
    let result=null,best=Infinity;
    for(let i=1;i<surfaceSamples.length;i++){
      const a=surfaceSamples[i-1],b=surfaceSamples[i],dx=b[0]-a[0],dy=b[1]-a[1];
      const len=Math.hypot(dx,dy)||1;
      const u=clamp(((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(len*len));
      const x=q[0]-(a[0]+u*dx),y=q[1]-(a[1]+u*dy),dist=x*x+y*y;
      if(dist<best){best=dist;result={s:(x*dy-y*dx)/len,nx:dy/len,ny:-dx/len};}
    }
    return result;
  };
  // The first contacts are the fleshy crowns and the outside of the distal
  // phalanges. These are stationary landmarks on the accepted ink drawing.
  const rims=[
    [[249,437],[252.5,434.4],[256,435.3],[260.7,441],[260.8,444],[255,455.9]],
    [[256,451.8],[261.4,443.2],[264,442.5],[267,443.3],[270,448],[269.3,453],[260,468.6]],
    [[263,461],[267,455.8],[269,455.2],[273,456],[276.4,460],[274.8,467],[271.6,470],[282.3,471.8],[272.3,484.1]]
  ];
  const fingers=anchors.map(([bx,by,ax,ay,length],j)=>{
    const start=103.445+[.020,.002,-.012][j],v=smooth(start,103.788+[.006,.015,.023][j],t);
    const radial=1-v,axes=[ax,ay,-ay,ax];
    const bend=[.80,1.01,1.26].map((a,i)=>a*(1-smooth(-.08+i*.035,1-i*.02,v)));
    const baseTravel=smooth(103.42,103.65,t)*(1-smooth(103.72,103.805,t));
    const motion=correction([bx-4,by-9]);
    const sx=3.3*Math.tanh(motion[0]/3.3)*baseTravel-4.5*radial,sy=4.5*Math.tanh(motion[1]/4.5)*baseTravel+2.9*radial;
    const projected=q=>{
      const x=q[0]-bx,y=q[1]-by;
      const u=x*axes[0]+y*axes[1],w=x*axes[2]+y*axes[3];
      const first=length*.40,second=length*.70;
      const along=Math.min(u,first)*Math.cos(bend[0])+Math.max(0,Math.min(u,second)-first)*Math.cos(bend[1])+Math.max(0,u-second)*Math.cos(bend[2]);
      const distal=clamp(u/length),side=w*(1-.09*radial)-radial*(.9+3.5*distal);
      const depth=2.45*Math.sqrt(Math.max(0,1-(w/(6.8+j*.5))**2))*distal;
      const edge=along+depth*Math.sin(bend[2]);
      return [bx+sx+axes[0]*edge+axes[2]*side,by+sy+axes[1]*edge+axes[3]*side];
    };
    // Roll around the contact tangent. Keep the complete round pad on the
    // near side of the rim as it comes forward, instead of cutting it by a
    // translated silhouette. Its root is carried by the same moving palm.
    let guide=null;
    for(const pt of rims[j]){
      const r=rimDistance(projected(pt));if(!guide||r.s>guide.s)guide=r;
    }
    const available=25*Math.sin(v*1.57)**1.32;
    const push=Math.min(20,Math.max(0,guide.s+1.45-available))*
      smooth(103.31,103.43,t)*(1-smooth(.72,1,v));
    const dx=push*guide.nx,dy=push*guide.ny;
    const pose=v===1 && baseTravel===0?q=>q:q=>{const p=projected(q);return [p[0]-dx,p[1]-dy];};
    return {pose,v,base:[sx-dx,sy-dy],front:v>0,nail:smooth(.13,.57,v)};
  });
  return {t,load,arm,cuff,loose,fingers,closed:t>=RECEIVE8.covered};
}

const RELEASE8={start:106.804,loose:107.065,end:107.4};
function releasePose8(t){
  const lift=smooth(106.805,106.915,t);
  const retract=smooth(106.925,107.033,t);
  const f=lift, back=retract;
  const angle=.095*f+.125*back;
  const cs=Math.cos(angle),sn=Math.sin(angle),cx=260,cy=431;
  const along=1-.07*f-.28*back, across=1-.04*f-.06*back;
  const dx=-8*f+17*back,dy=4.8*f-18*back;
  const a=across*cs,b=across*sn,c=-along*sn,d=along*cs;
  const common=[a,b,c,d,cx+dx-a*cx-c*cy,cy+dy-b*cx-d*cy];
  const openRoll=1-smooth(107.057,107.39,t);
  const x=261,y=432,oa=1-.10*openRoll,ob=.08*openRoll,oc=.16*openRoll,od=1-.30*openRoll;
  const open=[oa,ob,oc,od,x+6.6*openRoll-oa*x-oc*y,y-7*openRoll-ob*x-od*y];

  // As the wrist rolls off the rim, the upper pad straightens a little
  // before the lower two. Each pad stays attached at its basal joint.
  const roots=[[255.5,456],[259.8,468.4],[271.7,482.6]];
  const fingers=roots.map(([x,y],j)=>{
    const u=smooth(106.924+j*.009,106.994+j*.009,t);
    const theta=[-.055,.042,.075][j]*u;
    const a=Math.cos(theta),b=Math.sin(theta),c=-b,d=a;
    const tx=x-a*x-c*y,ty=y-b*x-d*y,m=common;
    return [m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,
            m[0]*tx+m[2]*ty+m[4],m[1]*tx+m[3]*ty+m[5]];
  });
  return {t,wrist:common,fingers,open, isOpen:t>=RELEASE8.loose,front:t<106.918,common};
}

function scene8(c,part,blk){c.save();c.translate(0,DY8);c.scale(SC8,SC8);scene8d(c,part,blk);c.restore();}
function scene8d(c,part,blk){c.lineJoin='round';c.lineCap='round';
  const line=blk==='line',sil=blk==='sil',pg=blk.startsWith('p:')?blk.slice(2):null,lg=blk.startsWith('l:')?blk.slice(2):null;
  const occ=pts=>{if(sil)return;c.save();c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.fillStyle='#000';path8(c,pts);c.fill();c.restore();};
  const fill=(k,al,pts)=>{if(blk!==k)return;c.save();c.globalAlpha=al;path8(c,pts);c.fill();c.restore();};
  const shape=pts=>{occ(pts);if(sil){path8(c,pts);c.fill();}};               // 挡住后面的东西（各版都挡）
  const K=(pts,w,o)=>{if(line)kline(c,pts,w,o);};
  const KC=(pts,w,o={})=>{if(line)kline(c,pts.concat([pts[0]]),w,{ti:0,to:0,sw:0.06,min:1,n:pts.length+1,...o});};
  const strokeIf=(k,w,pts,al=1)=>{if(blk!==k)return;c.save();c.globalAlpha=al;c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore();};
  const cutIf=(k,w,pts)=>{if(blk!==k)return;c.save();c.globalCompositeOperation='destination-out';c.strokeStyle='#000';c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore();};
  const paint=(g,f)=>{if(pg===g){c.save();f();c.restore();}};
  const light=(g,f)=>{if(lg===g){c.save();f();c.restore();}};
  const gradFill=(pts,x0,y0,x1,y1,stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);for(const [o,col] of stops)g.addColorStop(o,col);c.fillStyle=g;path8(c,pts);c.fill();};
  const radFill=(pts,x,y,r,stops)=>{const g=c.createRadialGradient(x,y,0,x,y,r);for(const [o,col] of stops)g.addColorStop(o,col);c.fillStyle=g;path8(c,pts);c.fill();};
  const dot=(k,x,y,r,al=1)=>{if(blk===k){c.save();c.globalAlpha=al;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();}};
  // 轮廓逐瓣挡版。先留白粉，再沿瓣面的转折晕开朱色和根部的藤黄。
  const clearPetal=path=>{
    c.save();
    if(!sil)c.globalCompositeOperation='destination-out';
    c.globalAlpha=1;c.fill(path);c.restore();
  };
  const petalInk=(path,width,opacity=.78)=>{
    if(line){c.save();c.globalAlpha=opacity;c.lineWidth=width;c.stroke(path);c.restore();}
  };
  const bloomContour=(outline,axis,colors,width=1.08)=>{
    const p=Pth8(outline);
    clearPetal(p);
    light('lotus',()=>{c.fillStyle='#fff9ea';c.fill(p);});
    paint('lotus',()=>{c.globalAlpha=.72;c.fillStyle=tonal8(c,axis,colors);c.fill(p);});
    if(blk==='a:lotus'){c.save();c.fillStyle=tonal8(c,axis,colors);c.fill(p);c.restore();}
    petalInk(p,width);return p;
  };
  if(part==='back'){
    // —— 题字：蓮年（右）有餘（左），从右往左念 ——
    if(line){
      // 四字都在墨版上。笔画中的短白隙和枯锋随版印出。
      c.save();refSpace8(c);
      for(const [x,y,sx,sy,strokes,breaks] of [
        [120,156,.91,.91,[
          // 餘。左旁竖提，右部的撇捺让开下方点画。
          'M-14 -24 Q-12 -27 -9 -26 Q-9 -23 -13 -20 C-17 -11 -22 -4 -28 0 Q-24 -6 -21 -12Z',
          'M-13 -21 Q-9 -24 -6 -22 Q-4 -20 -5 -18 Q-7 -17 -10 -19Z',
          'M-14 -14 Q-12 -16 -11 -15 Q-10 -14 -11 -13 L-17 -10Z',
          'M-16 -6 Q-14 -7 -11 -6 L-11 5 L-14 8 Q-18 8 -19 8 L-20 20 Q-16 18 -13 16 L-19 23 Q-23 28 -24 23 Q-23 18 -23 12 L-22 -3 L-20 -1 L-14 -3 L-14 -1 L-20 1 L-20 5 L-15 4 L-14 -4 L-21 -1Z',
          'M-18 12 Q-14 12 -10 13 Q-8 15 -11 17 Q-15 17 -18 12Z',
          'M3 -27 Q6 -30 7 -26 Q6 -23 4 -21 C1 -12 -3 -7 -8 -3 Q-5 -9 -3 -14Z',
          'M6 -21 Q13 -14 17 -13 Q23 -10 31 -10 Q26 -7 21 -7 Q16 -6 13 -11Z',
          'M-4 -3 Q0 -5 3 -6 Q4 -7 4 -9 Q7 -11 9 -10 L8 -8 L14 -8 Q15 -6 11 -5 Q5 -4 4 -4 L4 -2Z',
          'M-6 4 Q1 2 4 1 L5 -3 L9 -4 L8 0 Q13 -2 17 -1 Q19 1 15 2 Q12 2 8 3 L-1 6 Q-5 7 -6 4Z',
          'M6 5 Q9 3 10 5 Q8 10 9 18 L9 22 Q8 25 6 26 L1 22 L5 22 Q6 16 6 5Z',
          'M-2 13 Q0 14 -1 18 Q-3 22 -9 23 Q-10 22 -8 19 Q-4 16 -2 13Z',
          'M12 13 Q17 14 20 17 L19 21 Q15 20 12 13Z'
        ],[[-16,-16,1.0,-.9],[5,11,.5,-1.7],[-21,9,.3,-1.3]]],
        [240,160,.98,.98,[
          // 有。长撇从短横中落下，月部两道横留出透气的白。
          'M2 -25 Q5 -27 8 -24 L7 -22 L2 -21 L0 -22Z',
          'M-24 -10 Q-22 -12 -17 -12 Q-6 -15 1 -18 Q13 -22 18 -20 Q23 -19 25 -15 Q22 -13 18 -15 Q13 -16 5 -16 Q-4 -13 -15 -9 Q-22 -6 -24 -9Z',
          'M-3 -13 Q0 -15 3 -14 Q3 -10 -1 -5 C-4 2 -10 9 -14 11 Q-20 16 -28 16 Q-20 13 -16 9 C-8 2 -5 -6 -3 -13Z',
          'M1 -8 Q5 -10 10 -10 Q15 -10 16 -7 L15 -4 Q14 5 15 16 Q16 23 13 24 Q10 24 6 22 L11 21 Q12 14 11 -2 L11 -7 Q8 -9 2 -7Z',
          'M-1 -5 Q1 -7 2 -5 Q1 0 1 6 L0 21 Q0 23 -2 24 Q-4 23 -4 20 L-2 7Z',
          'M0 2 Q4 1 7 -1 Q10 -1 9 1 Q5 4 0 4Z',
          'M0 11 Q5 10 9 8 Q11 8 10 10 Q7 12 0 13Z'
        ],[[13,4,.55,-1.6],[-4,-9,.55,-.6],[-12,-11,1.25,-.15]]],
        [664,160,1.02,.98,[
          // 年。短横错落，底横托起全字；垂露末端收成悬针。
          'M-11 -24 Q-9 -27 -6 -25 Q-4 -22 -8 -19 Q-12 -15 -17 -13 L-15 -17Z',
          'M-9 -21 Q-6 -22 -2 -22 Q3 -22 7 -23 L15 -24 Q18 -24 16 -20 Q13 -18 6 -18 L-3 -17 Q-7 -16 -9 -21Z',
          'M3 -16 Q6 -18 8 -16 Q7 -14 7 -11 L11 -12 Q15 -13 16 -10 Q17 -8 13 -8 Q6 -8 2 -7 Q-6 -5 -8 -7 Q-9 -8 -6 -9 L3 -11Z',
          'M-14 -2 Q-10 -4 -8 -1 Q-7 2 -8 5 L-12 5 Q-12 2 -14 -2Z',
          'M4 -6 Q7 -8 8 -5 L7 2 L4 5 L2 4Z',
          'M-24 5 Q-19 7 -14 5 Q-6 3 -1 3 Q9 1 17 -1 Q21 -2 24 1 L24 3 Q20 4 18 3 Q10 2 1 5 L-12 8 Q-19 10 -23 8Z',
          'M3 6 Q5 5 7 5 Q6 15 5 21 Q5 25 4 29 C3 24 2 17 3 6Z'
        ],[[-2,-19.5,1.6,-.25],[5,17,.4,-1.75]]],
        [770,158,.93,.99,[
          // 蓮。草头的两竖一收一挑，走之底轻行、铺毫、再拖出细尾。
          'M-7 -19 Q-3 -20 4 -21 Q11 -21 15 -24 Q17 -25 18 -23 L17 -20 Q13 -19 9 -19 L-4 -17 Q-8 -17 -9 -18Z',
          'M-2 -25 Q1 -27 2 -24 L1 -18 Q0 -15 -1 -16Z',
          'M10 -26 Q13 -29 14 -26 Q12 -22 11 -19 L8 -14 L7 -16Z',
          'M-6 -13 Q-3 -15 0 -13 Q3 -11 2 -10 Q-1 -10 -6 -13Z',
          'M3 -12 Q9 -14 10 -16 Q13 -17 12 -14 L7 -10Z',
          'M-5 -8 Q4 -10 10 -10 L14 -11 L15 -9 Q12 -8 6 -8 L-3 -6 Q-6 -6 -5 -8Z',
          'M-6 -3 Q-5 -5 -3 -3 L-3 2 L-2 8 L-5 9 Q-7 5 -8 -2Z',
          'M-3 -3 Q3 -5 9 -6 Q13 -7 16 -6 L17 -4 Q16 -2 15 1 L13 7 L11 7 L12 -3 Q6 -4 -3 -1Z',
          'M-2 1 Q4 -1 11 -1 L11 1 L-1 3Z',
          'M-3 7 Q2 6 10 5 L14 4 Q15 6 12 7 L0 9 L-3 9Z',
          'M3 -9 Q5 -11 7 -8 Q5 -4 5 2 L5 12 Q5 17 3 20 L2 18 Q3 9 2 3Z',
          'M-7 12 Q-2 12 4 10 Q11 9 15 9 Q17 10 15 11 L3 13 Q-4 16 -8 14Z',
          'M-17 -14 Q-14 -16 -12 -15 Q-13 -12 -18 -10Z',
          'M-20 -2 Q-15 -4 -12 -4 L-10 -2 Q-12 1 -13 3 Q-12 6 -12 10 L-13 13 Q-16 11 -15 7 Q-15 4 -15 0 L-19 0Z',
          'M-14 14 Q-11 13 -11 16 Q-14 18 -15 16Z',
          'M-24 19 Q-18 16 -13 17 C-3 18 5 21 14 21 Q20 22 26 20 Q21 23 16 23 C5 24 -3 21 -11 20 Q-17 19 -21 20Z'
        ],[[14,21.4,1.3,.17],[-14,6,.36,-.8],[4,2,.48,-.8]]]
      ]){
        c.save();c.translate(x,y);c.scale(sx,sy);
        const press=x===120?.46:x===240?.68:x===664?.29:0;
        for(const stroke of strokes){
          const path=Pth8(stroke);c.fill(path);
          if(press){c.lineJoin='round';c.lineWidth=press;c.stroke(path);}
        }
        c.globalCompositeOperation='destination-out';c.lineCap='round';c.lineWidth=.6;c.globalAlpha=.54;
        for(const [px,py,dx,dy] of breaks){
          c.beginPath();c.moveTo(px,py);c.lineTo(px+dx,py+dy);c.stroke();
        }
        c.restore();
      }
      c.restore();
    }
    // 老莲外翻的瓣、花房和迎光的卷唇分别落色；折进花心的下半部留作铅粉底。
    c.save();refSpace8(c);
    const silhouette=path=>{
      if(!sil){c.save();c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.fillStyle='#000';c.fill(path);c.restore();}
      else c.fill(path);
    };
    const plate=(name,alpha,path)=>{if(blk===name){c.save();c.globalAlpha=alpha;c.fill(path);c.restore();}};
    const inkPath=(path,width,alpha=.75)=>{if(line){c.save();c.globalAlpha=alpha;c.lineWidth=width;c.stroke(path);c.restore();}};
    const stemPath=Pth8('M148 347 C153 379 176 424 203 450 L215 442 C181 408 164 367 162 344Z');
    silhouette(stemPath);plate('green',.68,stemPath);plate('yellow',.50,stemPath);inkPath(stemPath,1.2);
    paint('lotus',()=>{c.fillStyle=tonal8(c,[155,366,193,408],[[0,'#81975a'],[.6,'#759161'],[1,'#697b47']]);c.globalAlpha=.55;c.fill(stemPath);});
    if(line){c.save();c.clip(stemPath);c.globalAlpha=.45;const rnd=rng(8362);for(let j=0;j<610;j++){const x=147+rnd()*74,y=347+rnd()*105;c.beginPath();c.ellipse(x,y,.7,.95,-.4,0,7);c.fill();}c.restore();}
    const bloomPetal=(d,tip,root,bend=1,veins=[],side='light')=>{
      const p=Pth8(d);silhouette(p);light('lotus',()=>{c.fillStyle='#fff5df';c.fill(p);});
      paint('lotus',()=>{
        c.clip(p);
        c.fillStyle=tonal8(c,[...tip,...root],[[0,'#ee7d77'],[.16,'#f5a49b'],[.42,'#fccbc2'],[.66,'#fff2e7'],[.83,'#f0ead8'],[1,'#bebf9e']]);c.fill(p);
        const dx=root[0]-tip[0],dy=root[1]-tip[1],l=Math.hypot(dx,dy)||1;
        const ex=tip[0]+.48*dx,ey=tip[1]+.48*dy;
        blush8(c,ex+dy/l*13*bend,ey-dx/l*13*bend,24,35,[[0,'rgba(255,252,233,.78)'],[1,'rgba(255,249,231,0)']]);
        c.lineCap='round';
        for(const [v,w] of veins){c.strokeStyle='rgba(183,107,94,.28)';c.lineWidth=w;c.stroke(Pth8(v));}
      });
      if(blk==='a:lotus'){
        c.save();c.clip(p);
        const stops=side==='front'?
          [[0,'#ec7562'],[.24,'#f28672'],[.48,'#f59b87'],[.70,'#f7b49a'],[1,'#eeb383']]:
          side==='turn'?[[0,'#d86a58'],[.3,'#ef8c78'],[.7,'#f5ac93'],[1,'#e29470']]:
          [[0,'#e87e6d'],[.16,'#f3a38f'],[.36,'#f9d0c8'],[.54,'#fcf0e7'],[.73,'#efe2c7'],[1,'#c6af79']];
        c.fillStyle=tonal8(c,[...tip,...root],stops);c.fill(p);
        const x=tip[0]+(root[0]-tip[0])*.52,y=tip[1]+(root[1]-tip[1])*.52;
        if(side==='light')blush8(c,x+4*bend,y,18,24,[[0,'rgba(255,246,240,.57)'],[1,'rgba(255,243,231,0)']]);
        if(side==='front')blush8(c,x+6*bend,y+6,29,28,[[0,'rgba(252,185,162,.36)'],[1,'rgba(251,181,161,0)']]);
        c.restore();
      }
      inkPath(p,1.17,.76);
    };
    bloomPetal('M57 300 C76 257 112 246 145 250 C181 245 222 246 239 266 C262 289 256 321 239 344 C219 366 176 376 145 370 C104 370 68 345 57 300Z',[230,258],[150,373],-1);
    bloomPetal('M239 262 C247 266 250 278 250 292 C252 312 240 331 224 343 Q214 352 197 355 C215 337 214 310 219 291 C225 278 233 273 239 262Z',[241,264],[208,351],-1);
    bloomPetal('M60 309 C59 285 56 254 65 241 C67 235 74 232 77 225 C80 232 84 229 87 231 C89 228 94 228 97 225 C95 234 105 237 103 250 C107 277 97 299 87 320Z',[80,228],[84,313]);
    bloomPetal('M89.1 233.6 Q92.9 232.1 96 227.8 C97 233 102.1 237.2 106.6 242.8 Q104.8 245.2 102.3 246.3 Q98.9 237.2 89.1 233.6Z',[96,228.2],[102.2,244],-1,[],'turn');
    bloomPetal('M91 295 C84 264 104 250 112 244 L117 240 Q120 249 125 248 C136 259 134 284 120 312Z',[115,241],[114,311]);
    bloomPetal('M139 279 C145 257 148 237 155 231 C163 225 173 225 177.8 222.1 C184.2 231 197.6 230.1 202.7 250.8 C207.7 265.2 205.2 280 202 290 L179 310Z',[178,223],[176,306],-1);
    bloomPetal('M177.8 222.1 C180.2 233.4 191.8 239.2 202.7 250.8 C199.2 235.3 188.2 231.4 177.8 222.1Z',[178.4,224],[202,249],1,[],'turn');
    bloomPetal('M199 298 C196 273 203 252 217 247 Q223 243 228 237 C230 247 246 249 244 265 Q249 287 229 311Z',[227,239],[219,310],-1);
    bloomPetal('M110 284 C111 263 128 252 141 240 C147 247 156 245 164 254 C180 271 174 301 161 319 L121 331Z',[140,242],[150,316]);
    bloomPetal('M65 250 C71 257 87 260 90 273 C94 285 81 302 87 322 L112 355 C87 352 68 331 63 307 C58 287 57 264 65 250Z',[64,252],[99,347],-1);
    bloomPetal('M79 293 C79 278 85 259 94 253 C99 247 103 246 106 241 C106 252 124 257 125 271 C124 284 115 298 119 313 C123 325 132 336 140 342 C120 349 106 340 93 328 C82 318 78 306 79 293Z',[104,242],[128,343],1);
    // 莲房的莲子长在一个倾斜椭圆面上，蕊脚前低后高，花瓣会逐层盖掉其中一部分。
    const bowl=Pth8('M94 277 C107 265 130 261 150 262 C172 262 181 273 174 287 C168 299 151 312 140 315 Q109 309 94 277Z');
    silhouette(bowl);plate('yellow',.69,bowl);plate('green',.32,bowl);
    if(blk==='a:lotus'){c.fillStyle=tonal8(c,[133,271,150,302],[[0,'#91a06c'],[.52,'#748350'],[1,'#d6af64']]);c.fill(bowl);}
    const seedTop=Pth8('M104 278 C109 270 122 265.7 139 265 C156 264 168 265 173 270.1 C177 276 171.2 282.8 160 287 C148 292.1 134 291.4 122 289.9 Q109.9 287.4 104 278Z');
    silhouette(seedTop);plate('yellow',.55,seedTop);plate('green',.57,seedTop);inkPath(seedTop,1.22);
    paint('lotus',()=>{c.fillStyle='#909562';c.fill(seedTop);});
    if(blk==='a:lotus'){c.fillStyle=tonal8(c,[131,265,141,292],[[0,'#b5b47e'],[.45,'#9aa176'],[1,'#88966b']]);c.fill(seedTop);}
    c.save();c.clip(seedTop);
    for(const [x,y,rx,ry,angle] of [[114,274,3,1.8,-.25],[126,272.4,3.3,1.9,-.19],[137,271.1,3.17,1.75,-.15],[148.2,271.8,3.3,1.9,-.03],[158.5,272.6,3,1.75,-.07],[168.2,273.5,3.0,1.77,-.12],
      [118.2,278,3.15,1.95,-.16],[127,278.1,3.42,2.01,-.1],[137.5,276.6,3.37,1.88,-.11],[148.6,277.8,3.23,1.92,-.07],[158.1,278.6,3.2,1.95,.07],[167.1,279.8,3.15,1.91,-.05],
      [124.4,284,3.37,1.86,-.18],[137,283.2,3.6,1.93,-.1],[148.3,284.1,3.24,2.04,-.02],[157,284.2,3.21,1.92,-.1],[134.9,289.4,3.1,1.83,-.13],[145,290.3,3.24,1.82,-.14]]){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(rx,ry);
      c.beginPath();c.ellipse(0,0,1,1,0,0,7);
      if(line){c.globalAlpha=.72;c.lineWidth=.36;c.stroke();}
      if(blk==='a:lotus'){
        c.fillStyle='#536745';c.fill();c.fillStyle='#a3ae85';c.beginPath();c.ellipse(.09,-.34,.45,.25,-.12,0,7);c.fill();
      }
      c.restore();
    }
    c.restore();
    const bigStamens=[
      [92,288],[93.3,284.6],[93,279],[95,276.3],[96,283.7],[98.2,279.2],[98.3,273],[100,275.5],[102,271],[103.2,274.3],
      [105.4,267.6],[107.7,266.2],[110.2,265.4],[113,262.7],[113.1,257.5],[115.2,260.2],[117,262.8],[117.9,258.9],[119.7,262.4],[122,258.8],
      [125.3,260.7],[128.7,261.3],[131.6,259.2],[134.7,260.5],[137.8,259.6],[141,261],[143.1,255.4],[145.2,259.4],[148.6,260.3],[151.2,262.5],[154,260.7],[157.8,262.1],[160.4,264],[163.5,261.5],[165.6,264],[167,266],
      [136,292],[138.5,294.1],[140.7,296.8],[143.2,292.7],[144.9,296.0],[145.7,300.0],[149.1,293.1],[150.3,296.1],[152,299.1],[154.1,293.2],[156,295]
    ];
    for(const [i,[x,y]] of bigStamens.entries()){
      const a=Math.sin(i*2.9)*.3;
      c.save();c.translate(x,y);c.rotate(a);
      const p=Pth8('M-.92 .8 Q-1.42 -.04 -.69 -1.15 Q-.33 -1.89 .22 -1.74 Q1.49 -.75 1.34 .48 Q1.13 1.71 .09 1.92Q-.91 1.85 -.92 .8Z');
      if(blk==='yellow'||blk==='a:lotus'){
        if(blk==='a:lotus'){c.fillStyle=i%4?'#f7d24f':'#ffdd56';c.strokeStyle='#bb9941';}
        c.lineWidth=1.0;c.beginPath();c.moveTo(0,1.1);c.lineTo(.6,4.5);c.stroke();c.fill(p);
      }
      if(line){c.save();c.strokeStyle='#33261e';c.lineWidth=.62;c.globalAlpha=.58;c.stroke(p);c.restore();}
      c.restore();
    }
    bloomPetal('M51 397 C64 378 92 371 111 364 C129 358 146 349 158 341 C165 368 161 396 147 411 C130 423 103 422 82 415 L53 405 C48 404 48 400 51 397Z',[59,399],[151,369],-1);
    bloomPetal('M73 394 Q72 402 62 401 C72 411 91 417 104 419 C89 414 80 403 73 394Z',[66,400],[103,417],1);
    bloomPetal('M27 318 C33 319 38 312 53 311 C78 307 94 316 111 332 Q131 351 152 345 C145 364 121 379 94 378 C66 379 48 365 41 348 C35 334 36 326 27 318Z',[29,317],[137,357],-1,
        [['M39 323 Q42 345 56 360',.9]]);
    bloomPetal('M27.4 318.3 C36.1 321.5 40.3 329.6 44.2 340.8 Q48.2 354.7 61.5 365.8 C49.2 360.3 41.4 349.4 37.9 337.1 Q33.6 322.7 27.4 318.3Z',[28,319],[58.9,364],-1,[],'turn');
    bloomPetal('M61 292 C62 274 62 263 65 248 C72 257 83 256 88 266 C95 282 76 300 86 324 Q98 343 122 350 C108 356 86 348 72 335 C61 323 58 309 61 292Z',[65,249],[111,347]);
    bloomPetal('M95 287 C98 279 105.1 271.9 107.9 269.9 C114.2 282.0 129 285.7 136.2 292.7 C149 319 145 337 163 357 C145 364 129 358 115 347 C99 331 89 310 95 286Z',[108,271],[158,357],-1,[],'front');
    bloomPetal('M149 304 C151 286 168 273 175 255 C182 262 198 264 199 280 C203 303 190 318 193 339 Q194 355 207 366 C182 372 161 364 153 350 C147 337 145 317 149 304Z',[176,256],[186,360],-1,[],'front');
    bloomPetal('M159 351 C171 353 181 347 190 342 Q207 357 223 352 Q217 374 235 386 C243 393 247 398 248 405 C222 418 197 407 181 394 C166 382 160 365 159 351Z',[236,402],[166,354],1);
    // 荷叶的主脉从鱼身下向左伸，分脉微弯并渐隐在卷边里。
    const leaf=Pth8('M301 421 C282 416 272 410 265 414 C253 420 247 414 239 419 C230 423 226 420 218 423 C208 429 203 422 195 429 Q189 433 183 431 Q174 433 171 437 Q164 437 159 442 Q153 442 147 446 Q141 448 137 447 Q132 448 128 451 Q121 451 117 455 Q115 457 115 459 C110 461 105 468 105 476 C104 484 105 489 109 490 Q111 487 112 490 Q115 495 110 498 C102 494 96 506 96 516 C94 523 93 532 95 539 Q94 550 101 555 Q104 557 109 557 Q112 558 109 562 Q106 563 107 567 Q107 569 105 572 C101 580 102 586 103 591 Q104 596 109 598 C108 606 117 610 124 613 Q132 618 141 618 Q145 615 148 618 Q149 622 157 623 Q162 624 166 623 Q172 626 177 625 Q179 623 181 622 Q184 620 189 622 Q193 621 196 619 Q199 617 203 622 Q207 627 211 627 Q213 631 217 631 Q220 635 227 636 Q232 637 235 635 Q239 636 242 639 Q247 642 252 640 Q255 638 259 639 Q266 639 269 634 Q273 629 276 631 Q283 635 288 631 Q290 628 292 628 Q296 634 303 635 Q307 638 315 637 Q318 634 320 635 Q327 639 333 634 Q337 635 338 630 Q339 626 345 627 Q348 626 350 622 Q357 622 361 617 Q370 620 379 613 Q387 614 395 609 L410 563 L389 489Z');
    silhouette(leaf);plate('green',.76,leaf);plate('yellow',.55,leaf);inkPath(leaf,1.30,.73);
    const leafRibs=[
      [[110,460.6],[130,460.8],[149,462],[174,464.8],[201,469.6],[228,475.8],[251,482.6],[273,489.3],[295,499]],
      [[97.7,518.3],[114,513.7],[140,509.8],[164,507.6],[191,506.4],[216,506],[247,506.2],[272,506.3],[294,509]],
      [[110.1,593.1],[126.5,582.5],[145,574.1],[169,563.1],[194,555.1],[220,548.1],[244,541.4],[264,535.8],[292,528.4]]
    ];
    paint('cloth',()=>{
      const g=c.createLinearGradient(99,515,269,514);
      for(const [t,color] of [[0,'#d6bc77'],[.15,'#a4a55f'],[.43,'#678246'],[.78,'#3e753d'],[1,'#275e3d']])g.addColorStop(t,color);
      c.fillStyle=g;c.fill(leaf);
    });
    if(blk==='a:cloth'||line){
      c.save();c.clip(leaf);const colored=!line;
      if(colored){
        const field=c.createLinearGradient(98,547,268,493);
        for(const [t,col] of [[0,'#9aa363'],[.24,'#5c7e41'],[.49,'#296134'],[.83,'#1d512e'],[1,'#1d502f']])field.addColorStop(t,col);
        c.fillStyle=field;c.fill(leaf);
        // 每个外瓣之内由青绿退到草黄：内缘不接成一圈等宽的光晕。
        const gild=(points,rx,ry)=>{
          const p=curvePts(points,Math.max(14,Math.round(points.reduce((l,v,i)=>l+(i?Math.hypot(v[0]-points[i-1][0],v[1]-points[i-1][1]):0),0)/5.9)));
          for(const [x,y] of p)blush8(c,x,y,rx,ry,[[0,'rgba(229,205,144,.55)'],[.32,'rgba(216,198,130,.41)'],[.6,'rgba(179,177,104,.16)'],[1,'rgba(159,167,87,0)']]);
        };
        gild([[97,474],[102,455],[122,450],[144,445],[164,437],[184,430],[206,421],[218,417],[238,411],[259,409]],36,37);
        gild([[99,462],[94,484],[98,493],[91,511],[87,533],[95,549],[101,557],[98,572],[97,590],[111,607],[127,614],[146,622]],62,43);
        gild([[109,605],[133,619],[153,626],[169,629],[187,625],[194,620],[203,628],[213,635],[232,643],[249,649],[265,646],[275,637],[284,638],[292,632],[304,641],[320,645],[337,636],[351,626],[364,619],[383,625]],36,44);
        for(const [x,y,rx,ry,col] of [[114,478,31,26,'rgba(239,214,147,.84)'],[102,533,36,18,'rgba(233,207,139,.61)'],[126,458,33,13,'rgba(232,207,137,.82)'],[143,486,37,10,'rgba(201,192,119,.43)'],[178,444,32,13,'rgba(215,196,128,.48)'],[132,491,43,10,'rgba(201,187,99,.28)'],[149,546,66,12,'rgba(188,177,88,.29)'],[196,599,51,15,'rgba(167,172,73,.18)'],
          [233,485,58,15,'rgba(19,86,49,.30)'],[194,526,66,18,'rgba(38,99,46,.20)'],[222,566,58,18,'rgba(29,86,48,.24)'],[287,602,36,20,'rgba(30,90,45,.36)']])
          blush8(c,x,y,rx,ry,[[0,col],[1,'rgba(116,147,68,0)']]);
        const grit=rng(18763);
        for(let j=0;j<10000;j++){const x=92+grit()*306,y=413+grit()*232;
          c.fillStyle=j%3?'rgba(214,207,134,.095)':'rgba(41,69,37,.145)';
          c.fillRect(x,y,.41+grit()*.86,.42+grit()*.74);}
      }
      const rootHeight=(q,x)=>{
        let i=1;while(i<q.length-1 && q[i][0]<x)i++;
        const a=q[i-1],b=q[i];return a[1]+(b[1]-a[1])*clamp((x-a[0])/(b[0]-a[0]));
      };
      const brush=(q,w,col,start,end,seed)=>{
        c.fillStyle=col;kline(c,q,w,{ti:start,to:end,sw:.11,seed,n:Math.max(18,q.length*8)});
      };
      // 光脊与较粗的沉墨分占脉的两侧。靠叶缘光脊转黄，墨迹在收笔前先断开。
      const rib=(q,w,outer,seed)=>{
        if(!colored){c.globalAlpha=outer?.45:.31;brush(q,outer?.92:.66,'#000',.16,.6,seed);return;}
        const from=q[0],to=q[q.length-1],g=c.createLinearGradient(...from,...to);
        const nearEdge=to[0]<136||to[1]>608;
        const gold=outer?'rgba(190,190,118,.82)':nearEdge?'rgba(166,171,102,.85)':'rgba(83,154,107,.86)',jade=outer?'rgba(110,209,192,.99)':'rgba(100,193,156,.98)';
        g.addColorStop(0,outer?gold:jade);g.addColorStop(outer?.31:.61,jade);g.addColorStop(1,outer?jade:gold);
        const rim=q.map(([x,y])=>[x+(outer?0:.25),y+(outer?1.22:1.04)]);
        brush(rim,w*(outer?1.47:1.29),outer?'rgba(33,67,33,.80)':'rgba(25,62,28,.87)',outer?.18:.2,outer?.20:.51,seed);
        brush(q,w,g,outer?.23:.22,outer?.13:.50,seed+1);
      };
      for(let i=0;i<leafRibs.length;i++)rib(leafRibs[i],i===1?1.88:1.76,true,18791+i);
      const branchGroups=[
        [0,-1,[[128,125,456],[136,132,454],[145,140,453],[155,149,451],[165,158,451],[177,167,447],[188,174,445],[198,181,442],[207,185,439],[218,200,441],[229,212,444],[240,224,446],[251,235,450],[261,244,454],[273,257,458]]],
        [0,1,[[129,117,470],[140,119,475],[151,125,479],[162,135,482],[173,145,485],[185,157,486.7],[195,168,489.3],[207,179,490],[219,191,490],[229,204,491],[241,217,492],[251,231,493],[263,244,493],[275,260,495]]],
        [1,-1,[[111,109,509],[123,117,505],[135,124,499],[145,131,496],[155,137,493],[166,146,491],[177,155,489],[188,166,490],[200,177,490.7],[212,188,490.8],[222,200,492],[234,213,493],[246,226,493.3],[258,240,495.3],[270,253,496]]],
        [1,1,[[114,106,524],[126,106,532],[138,113,536],[151,123,540],[164,134,543],[178,146,543.4],[190,161,541],[202,174,538.8],[215,189,535],[227,201,532],[237,217,529],[246,228,528],[256,240,524],[266,252,521]]],
        [2,-1,[[118,115,580],[130,118,574],[142,116,570],[153,117,562],[165,120,557],[177,125,552],[188,134,549],[200,147,543.7],[212,161,541.4],[225,177,538.7],[237,193,534.2],[248,208,531.4],[258,221,528.4],[268,238,526.2]]],
        [2,1,[[122,119,601],[133,125,605],[144,132,609],[155,141,613],[166,151,615],[177,160,616],[187,171,617],[198,184,610],[208,193,601],[218,205,594],[227,216,588],[237,225,583],[247,237,578],[256,247,574]]]
      ];
      for(const [idx,side,branches] of branchGroups){
        for(let j=0;j<branches.length;j++){
          const [x,tx,ty]=branches[j],y=rootHeight(leafRibs[idx],x)+side*(3.7+.83*Math.sin(j*3.8+idx));
          const bend=Math.sin(j*2.6+idx)*.92,dx=tx-x,dy=ty-y;
          const curve=side*(idx===0?(side===1?2.35:1.25):2.55)*Math.min(1,Math.abs(dy)/12);
          const q=[[x,y],[x+dx*.29+bend,y+dy*.34+curve],[x+dx*.69+bend*.45,y+dy*.76+curve*.75],[tx,ty]];
          rib(q,1.44+.27*Math.sin(j*.91+side),false,1900+idx*68+side*25+j);
        }
      }
      // 上方翻面的小扇与下方两道褶共用叶肉，脉线分组终止在各自的卷边。
      const fine=[
        [[218,426],[211,428],[205,428],[199,428.5]],[[231,426],[221,430],[211,431.8],[201,431.5]],
        [[237,430],[226,434],[216,436],[200,436.4]],[[244,435],[233,439],[224,441.3],[211,441.5]],
        [[248,438],[239,442],[231,445],[218,446.5]],[[251,442],[244,446],[236,448.8],[226,450.4]],
        [[254,447],[247,450.5],[240,453.3],[233,454]],
        [[237,586],[228,588],[220,589],[209,588.6]],[[236,592],[226,593.1],[213,594.3],[202,595]],
        [[232,596],[220,597.2],[207,599.5],[198,600.8]],[[228,601.7],[217,603],[205,605.2],[193,608]],
        [[222.6,607],[213,608.4],[204,611],[194,614.5]],[[218,614],[209,614.8],[203,617],[199,618]],
        [[233,598],[242,607.6],[247,620.4],[248.3,633]],[[230,603],[237,613.3],[240.4,626.8],[239.7,632.4]],
        [[225.8,609.7],[232,618.6],[234,629.7]],[[220.2,615.5],[224,621],[225.7,626.5]],[[216.2,620],[218.6,625.2]],
        [[243,596],[253,605],[258.6,616.7],[260.2,629.6]],[[248.6,599.6],[260,609.2],[266.2,620.9]],
        [[274,605],[270.7,612],[269,620.2]],[[284,607],[278.4,615.5],[276.9,623.7]],
        [[292,604.4],[285.1,613.7],[280.8,625]],[[301,605.2],[290.4,613.9],[284.3,621.7]],
        [[309.7,607],[297.7,614.2],[290.1,625.2]],[[309.7,613],[299.1,619.5],[294.6,624.8]],
        [[311.4,619],[304.1,624.7],[300.9,630]],[[312.8,625],[307.5,628.6],[305.8,633]],
        [[316.9,608],[319,621.1],[319,632]],[[320.7,606],[329.4,612.4],[336,620.1]],
        [[321,611.2],[330.5,617.1],[336.7,624]],[[321.8,616.3],[329.7,621],[333.1,626.7]],[[323.1,623.1],[329.4,627]],
        [[329,598.6],[342.4,608],[350,616.5]],[[338,597.9],[349.1,605.5],[356,612.8]],[[347.7,595.4],[357.5,601.6],[363,608.1]]
      ];
      rib([[212,625.2],[220,615.9],[227.5,606.9],[238.1,593],[244.5,585.7]],2.35,true,8731);
      rib([[318.9,635],[316.5,623.8],[314.1,610.8],[310.8,602.5]],2.24,true,8733);
      fine.forEach((q,i)=>rib(q,1.5+.27*Math.sin(i*1.67),false,8772+i));
      c.restore();
    }
    c.restore();
    // 鞋底、靛色鞋帮、两块盘金绣鞋面；裤管压住鞋口，鞋底只露一条白边。
    c.save();refSpace8(c);
    const legPlate=BLK.find(layer=>layer.k===blk);
    if(legPlate)c.translate(-.86*legPlate.off[0]/(SC8*RP8K.k),-.86*legPlate.off[1]/(SC8*RP8K.k));
    const hemPaint=(p,axis,stops)=>{
      if(blk==='a:cloth'){c.fillStyle=tonal8(c,axis,stops);c.fill(p);}
    };
    const hemStroke=(p,width,color)=>{
      if(blk==='a:cloth'){c.strokeStyle=color;c.lineWidth=width;c.stroke(p);}
    };
    const legPiece=(d,base,axis,stops,width=1.1)=>{
      const p=Pth8(d);
      silhouette(p);
      if(base)plate(base,.89,p);
      inkPath(p,width,.75);
      if(stops)hemPaint(p,axis,stops);
      return p;
    };
    const warmWelt=[[0,'#ffd08a'],[.40,'#f9b65f'],[.80,'#fab659'],[1,'#eaa04d']];
    const shoe=(s)=>{
      legPiece(s.sole,null,s.axis,[[0,'#b4c5ca'],[.35,'#d6ded6'],[.63,'#f7ede2'],[1,'#e8dcd1']],1.5);
      const tread=Pth8(s.tread);plate('yellow',.87,tread);hemPaint(tread,s.axis,warmWelt);inkPath(tread,.95);
      legPiece(s.upper,'yellow',s.axis,warmWelt,1.25);
      legPiece(s.collar,'blue',s.cross,[[0,'#42386c'],[.55,'#32295f'],[1,'#201e48']],.92);
      for(const v of s.scrolls){
        const p=legPiece(v.panel,'red',s.cross,[[0,'#ac3f40'],[.36,'#b63432'],[.76,'#aa2b2c'],[1,'#862427']],1.16);
        c.save();c.clip(p);
        const cord=Pth8(v.gold);
        if(blk==='yellow'||blk==='red'){
          c.save();c.lineWidth=2.25;c.globalAlpha=.90;if(blk==='red')c.globalCompositeOperation='destination-out';c.stroke(cord);c.restore();
        }
        hemStroke(cord,3.12,'#672d26');hemStroke(cord,1.81,'#e6a453');
        c.save();c.translate(-.18,-.35);hemStroke(cord,.62,'#edbd74');c.restore();
        if(line){
          c.save();c.globalAlpha=.73;c.lineWidth=3.18;c.stroke(cord);
          c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.lineWidth=1.83;c.stroke(cord);c.restore();
        }
        c.restore();
      }
      const opening=Pth8(s.notch);silhouette(opening);
      hemPaint(opening,s.axis,[[0,'#a9b7b7'],[.52,'#e4e0d6'],[1,'#fcf1e6']]);inkPath(opening,1.05,.85);
      const welt=Pth8(s.welt);
      inkPath(welt,1.13);hemStroke(welt,1.1,'#67412d');
    };
    shoe({
      axis:[675,565,675,608],cross:[657,567,725,594],
      sole:'M634 575 Q660 561 682 557 Q708 549 718 564 Q727 572 731 585 Q733 592 731 598 C722 606 706 606 691 608 Q670 613 649 603 L634 598Z',
      tread:'M683 608 C697 605 713 600 731 599 Q726 603 716 605 C707 607 697 608 682 609Z',
      upper:'M637 568 Q673 551 704 554 Q716 557 724 572 Q731 583 731.7 594.5 C710 594.8 701 598.6 685 601.3 C672 604 657 599.8 645 595Z',
      collar:'M637 567 Q669 558 697 556 L704 576 Q687 592 680 598.6 C671 598.9 658 594.5 646 590Z',
      scrolls:[
        {panel:'M676.9 598.1 C677.5 590.5 679.4 580.2 682.6 572.8 Q684.7 566.1 688.2 566.5 Q695.8 567.2 703.5 566.7 Q706.8 574.1 708.4 583.6 C705.2 590 702 596.8 695 597.6 Q684.4 599.5 676.9 598.1Z',
         gold:'M677.6 591.2 Q680.6 573.4 685 568.1 C687 565.5 693.5 567.8 699.1 567.1 M676.9 590 Q677.4 594.1 683.2 594.4 Q693.5 595.5 698 591.4 Q702.3 586.7 700.9 579.7 Q700.3 574.9 697.1 575.2 L691.5 575.6 Q688.5 576.1 688.1 578.9 L687.6 585.1 Q688.2 588.4 692 588.1 Q694.2 588.4 694.2 586.5 L694.1 582.3'},
        {panel:'M706.9 565.6 Q712.8 563.9 715.7 563.8 Q723.1 565.2 728.7 580.4 Q731.5 586.5 731.7 590.6 L728 590.3 Q719.1 588.8 711.7 584.4 Q710.1 574.1 706.9 565.6Z',
         gold:'M707.3 565.8 Q712.8 563.4 716.1 564.4 Q725.2 569.2 730.5 584.5 Q731.9 587.5 729.3 587.6 Q723.3 586.3 718.1 582.7 Q716.6 578.6 715 573.1 Q714.5 570.9 716.8 571 Q720.6 571.1 722.2 574.8 L723.9 579.7 Q720.8 578.8 719.5 576.6'}],
      notch:'M710.5 592.2 Q713.1 586.8 718.8 589.9 Q720.1 590.4 721.4 591.5 Q715.2 591.6 710.5 592.2Z',
      welt:'M655.5 595 Q669.2 601.9 682.5 601.5 C697.1 601.1 705.9 594.8 730.9 594.5'
    });
    shoe({
      axis:[389,578,389,629],cross:[354,590,407,611],
      sole:'M348 592 L366 562 Q387 555 406 563 L419.6 565.3 L419.2 581 Q419.6 592.9 416.2 600.9 Q412.8 610.1 402.4 615.6 C391.9 619.7 386.8 622.1 379.2 628.4 Q374.6 629.8 372.6 624.4 L370.6 620.5 Q357.8 615.2 351.4 604Z',
      tread:'M379.6 628.1 Q385.6 621.8 393.9 619.3 Q400.4 617.3 406.2 616.2 Q398.3 622.1 381.5 628.7Z',
      upper:'M348.1 592.4 Q365.6 564 384.1 561.2 L410.9 568.2 L410.9 579.5 Q412.7 596.3 404 605.7 C398 612 390.1 613.3 384.8 616.2 Q377.6 619.6 373.7 624.2 Q370.7 623.1 370.5 621 Q358.1 615 351.3 602.5Z',
      collar:'M348.3 591.5 Q362 563 382.2 561.7 L406.6 568.5 L406.6 580.5 L405.1 589 L386.2 606.5 L366.9 610.1Z',
      scrolls:[
        {panel:'M367.3 595.6 Q374 589 380.4 577.4 Q382.4 574.1 385.4 575.4 L401 584.4 Q404.3 592.4 400 601.4 Q397 607.5 393.2 608.1 Q380.4 608.1 371.7 601.4Z',
         gold:'M367.5 595.5 Q374.6 586.9 380.5 577.4 Q382.1 574.1 385.3 576.2 L400.5 584.6 Q404.1 596.6 397.2 602.5 Q392.7 606.9 382.3 603.3 Q377.6 602 373 598.7 M403.1 586.1 C404.6 595.5 399.7 602.1 394.5 603.2 Q389.4 604.2 382 598.7 L379.4 596.8 L384.8 590.2 Q386.4 588.2 389.4 589.8 L395.1 593 Q396.5 594.2 394.6 596.6 L393.3 598.5 Q390.9 598.3 388.1 595.7'},
        {panel:'M355.1 600.1 Q357.1 598.7 365.8 596.3 Q369.3 602 374.6 606.1 Q376 612 375 617.3 L370.4 620.9 Q361.2 618.2 354.9 608.9 Q352.8 604.4 355.1 600.1Z',
         gold:'M354.8 600.6 Q355.4 608.4 361.8 614.2 Q367.1 618 370.4 618.9 L373.2 616.2 Q374.4 608.7 370.7 605.8 Q366.5 601.5 364.1 601.2 Q362.4 600.9 360.2 603.3 L359 605.3 Q361.2 608.8 365.6 611.7 Q367.6 612.6 367.8 609.8 L365.4 607.4'}],
      notch:'M378.6 614.8 Q379.1 606.7 382.5 607.5 Q386 607.7 390.4 609.6 Q383.8 611.1 378.6 614.8Z',
      welt:'M372.2 623.5 Q377.2 617.9 385.8 614.1 C402.4 607.7 411.7 602 409.7 582.9'
    });
    // 大面蓝布顺着膝和脚腕转色；一道褶子带出两侧不同的蓝面。
    const blueLeg=(d,axis,colors,washes,planes,creases)=>{
      const p=legPiece(d,'blue',axis,colors,1.52);
      c.save();c.clip(p);
      if(blk==='a:cloth'){
        for(const [x,y,rx,ry,color] of washes){
          blush8(c,x,y,rx,ry,[[0,color],[1,'rgba(100,171,201,0)']]);
        }
        for(const [shape,dir,col] of planes)hemPaint(Pth8(shape),dir,col);
      }
      for(const [knots,w] of creases){
        if(blk==='a:cloth'){c.fillStyle='rgba(48,94,116,.54)';kline(c,knots,w,{ti:.35,to:.49,sw:.06});}
        if(line){c.save();c.globalAlpha=.43;K(knots,.92,{ti:.32,to:.48,sw:.1});c.restore();}
      }
      c.restore();
      return p;
    };
    const trimBand=(far,d,rims,clouds)=>{
      const band=legPiece(d,'blue',[645,500,656,533],[[0,'#745884'],[.48,'#8b6597'],[1,'#946a9a']],.78);
      plate('red',.42,band);
      c.save();c.clip(band);
      for(const [side,knots] of rims.entries()){
        const lift=far?[0,side===0?1.05:-1.05]:[side===0?1.03:-1.03,side===0?.56:-.56];
        const beading=knots.map(([x,y])=>[x+lift[0],y+lift[1]]);
        const road=curvePts(beading,190);
        if(blk==='a:cloth'){c.fillStyle='#2d252b';kline(c,beading,4.55,{ti:0,to:0,min:1,sw:.045});}
        if(line){c.save();c.globalAlpha=.78;K(knots,.91,{ti:0,to:0,min:1,sw:.06});c.restore();}
        let travel=0,next=1.65,bead=0;
        for(let i=1;i<road.length;i++){
          const a=road[i-1],b=road[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
          travel+=len;
          if(travel<next)continue;
          const f=1-(travel-next)/(len||1),x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f);
          if(blk==='a:cloth'||blk==='yellow'||line){
            c.save();if(line)c.globalCompositeOperation='destination-out';
            c.fillStyle=blk==='yellow'?'#000':bead%3?'#f1cb83':'#f8df9b';
            c.beginPath();c.ellipse(x,y,.79+(.20*(bead%2)),.79,-.42,0,Math.PI*2);c.fill();c.restore();
          }
          next+=[2.65,3.15,6.9,3.35,6.15][bead++%5];
        }
      }
      for(const d of clouds){
        const cloud=Pth8(d);
        if(blk==='a:cloth'){
          for(const [w,col] of [[3.3,'#62517f'],[2.65,'#e3ba79'],[1.52,'#e7b9cf']])hemStroke(cloud,w,col);
          c.save();c.translate(-.18,-.38);hemStroke(cloud,.65,'#f1d6bb');c.restore();
        }
        if(blk==='yellow'){c.save();c.lineWidth=2;c.stroke(cloud);c.restore();}
        c.save();c.translate(.55,.6);inkPath(cloud,.45,.26);c.restore();
      }
      // 如意云头的肉瓣绕出紫地小孔，露底的色隙留出花瓣的翻转。
      const scroll=far?Pth8(
        'M650 527.8 Q651.9 524.8 653.9 525.3 Q655.5 524 655.2 521.3 Q654.6 517.1 657.1 516 Q658.2 515.7 658.4 513.1 Q659 506.6 662.2 505.5 Q666.1 504.8 668.7 507 Q669.9 508.7 667.9 510 Q666.1 510.9 664.7 509.4 Q662.2 508.9 662.1 511.7 Q662.1 514.2 665 514.2 Q668 515 669.1 512.3 Q670.2 510.7 672.3 511.4 Q675 511.6 674.7 513.6 Q674.4 515 673.8 515.6 Q675.4 517.8 677.7 519 Q676.4 521.7 673 521.6 Q669.8 522.1 668.1 518.5 Q666.6 518.6 665.1 519 Q665.5 523.9 662.1 525.7 Q659.6 527.3 657.6 526 Q655.6 530.2 652.3 528.8Z M657.1 520.1 Q657.4 518.4 659.5 518.2 Q661.9 518.3 661.8 520.2 Q661.8 522.2 659.3 522.6 Q657.1 522.6 657.1 520.1Z')
       :Pth8(
        'M314.5 590.8 Q314.7 587.3 317.4 585.1 Q319.2 581.6 321.8 582.3 C323.9 582.3 325.8 584.1 324 585.4 Q323 586.2 321.4 585.5 Q319.6 586.1 319.4 588.1 Q317.3 589.5 314.5 590.8Z M320.8 580.4 Q317.5 576.8 321.4 575.3 Q324.6 574.2 328 574.3 Q332.2 574.3 334.6 570.5 Q332.1 571.8 330.5 570.2 C329.1 568.1 331.2 566.1 334.6 567.1 Q336.5 564.2 339.5 563.7 Q342.5 563.6 343.1 565.6 Q344 568.1 341.7 569 Q339.5 569.6 339.4 567.3 Q337.1 568.5 337.5 571 C337.4 575.3 329.4 578.6 325.2 576.9 C328.6 579.4 323.5 583.7 320.8 580.4Z M342.1 561.8 C340.8 559.8 342.3 557.4 344.5 557.6 Q346.4 557.7 346.2 559.6 Q347.7 559.6 347.8 557.9 Q347.2 555.1 350.3 554.3 Q353.1 553.9 353.1 556 Q353.3 557.3 352.1 558.4 Q354.2 557.8 354.6 556 Q358.2 559.6 353.9 561.7 Q351 562.1 350.7 564.5 Q350.4 567.4 347.6 567.3 Q344.6 567.1 345.4 564.7 Q346.1 563.3 347.8 563.9 Q347.7 562.3 345.8 562.5 Q343.1 563.6 342.1 561.8Z');
      if(blk==='a:cloth'){
        c.fillStyle=tonal8(c,far?[663,503,672,525]:[317,590,344,548],[[0,'#c9a3bb'],[.58,'#e3c2c4'],[1,'#f1c8cc']]);c.fill(scroll,'evenodd');
        hemStroke(scroll,1.14,'#795c84');hemStroke(scroll,.57,'#eccb8d');
      }
      inkPath(scroll,.55,.52);
      c.restore();
    };
    const farLeg=blueLeg(
      'M523 463 Q573 423 631 411 Q661 416 673 455 C678 473 680 496 685.2 518.2 Q688.2 536.2 695 541.6 C704.6 547 715.9 551.2 716.5 558.4 Q716.4 563.7 713.2 564.4 C705.5 567.4 696.3 568.2 688 567.4 Q682.4 566.5 679.2 572.2 C671.7 582.7 659.1 590.9 650.2 598.7 Q643.4 601.5 638.9 604.8 Q628 606.5 619.7 605 Q614 606.1 612.1 602 Q599.7 603.4 593.7 596.3 Q586 587.7 577.8 573.7 L549 543Z',
      [615,475,656,603],[[0,'#81b4cc'],[.45,'#70a9c5'],[.79,'#68a8c5'],[1,'#6b9bb2']],
      [[675,490,13,49,'rgba(177,202,216,.67)'],[657,552,53,21,'rgba(66,148,183,.7)'],[699,552,26,18,'rgba(174,199,203,.60)']],
      [
       ['M565 531 Q624 503 688 516 Q693 540 711 547 Q722 555 707 561 C679 556 648 564 619 565 Q592 568 578 565Z',[650,526,650,564],[[0,'rgba(99,167,194,0)'],[.57,'rgba(69,146,182,.25)'],[.88,'rgba(49,129,168,.5)'],[1,'rgba(37,108,150,.73)']]],
       ['M578.2 566.3 C616.6 574.2 653.4 556.4 696.3 561.6 Q715 563.7 710 565.7 Q691.7 570.9 678 568.7 C663.9 579 636.6 582.3 626.1 587.4 Q623.2 589.4 622.9 592.2 L610.4 590 C600 588.1 585.9 576.1 578.2 566.3Z',[637,560,641,591],[[0,'#79b1ca'],[.30,'#67a7c5'],[.62,'#559bbd'],[.89,'#3585ad'],[1,'#34789a']]],
       ['M579 571 C591 583 607.3 595.3 622.7 593.3 Q626 589.6 630.8 588.1 Q654.7 581.7 674.9 573.3 Q660 585 640.8 592 Q624 599 606.8 597.1Z',[632,584,635,598],[[0,'rgba(142,192,212,.75)'],[1,'rgba(131,182,205,0)']]]
      ],
      [[[[601,566.7],[622.4,564.7],[648.2,562.1],[674.4,561.1],[689.5,561.1],[699.5,562.6]],1.35],
       [[[582.4,572.6],[595,584.7],[608.6,590.5],[622.6,592.2],[626.8,588.5],[635.2,585.8]],1.35],
       [[[674.4,517.8],[681,525.7],[685.8,533.8],[688.2,537.4]],1.28]]);
    c.save();c.clip(farLeg);
    trimBand(true,'M602 515 C626 508 644.4 501.4 659.5 499.3 L667.1 496.3 Q677 495 681.7 494.2 L686.7 522.1 Q681.7 522.3 678.2 524.2 Q674.5 528.8 668.3 528.6 Q664.1 529 660.2 531.7 Q653.6 536.3 641 535.9 L607 548Z',
      [[[608,515],[634,505],[653,500.4],[662,499.7],[667,496.9],[681.7,495.1]],
       [[608,545],[633,537.5],[646.5,534.9],[654.6,534.2],[662.5,530.5],[671.2,528],[677,526.2],[681.1,523],[686.3,522.9]]],
      ['M671.7 513 Q671.9 506 675.6 505.6 Q680.4 504.7 679.1 508.1 Q678.6 509.7 676.3 509.6',
       'M678.2 513.8 C680.4 510.3 683.3 512.2 682.1 514.2 Q681 516.3 678.7 515.9']);
    c.restore();
    const nearLeg=blueLeg(
      'M292 483 Q346 439 414 458 L465 499 Q445 534 413 559 Q395.8 568.9 384.7 575.1 Q382 574.2 380 576.6 Q369.1 592.3 361 596.6 Q357 599.3 355.3 599.4 Q354.5 602.3 351.5 602.1 Q345.8 601.8 341.3 599.1 C335.8 601.2 329.8 605.8 320 606.2 Q312.3 608.3 306.1 607.4 C295.1 611.7 284.3 611.5 271 608.9 Q256.3 606.1 245.1 599.5 Q237.7 596.6 233.7 589.6 L227 574Z',
      [293,526,307,611],[[0,'#92b5c6'],[.36,'#77a9bf'],[.78,'#72aeca'],[1,'#63acca']],
      [[292,579,63,30,'rgba(126,173,203,.48)'],[259,606,42,13,'rgba(92,189,230,.84)'],[376,566,31,34,'rgba(83,146,179,.68)']],
      [
       ['M307.7 597.8 C324.4 589.8 355.1 566.8 364 551.5 Q364.7 577.4 355.9 590.3 Q351.5 596.1 347.1 596.4 Q342.6 595.5 339.3 597.4 Q320.4 604 305 607.1Z',[334,579,341,598],[[0,'#9ac1d3'],[.4,'#84b4cc'],[.82,'#6ea6bf'],[1,'#5895b4']]],
       ['M365.3 553.4 Q367.7 579.2 357.9 592.7 Q353.2 599.2 346 598.7 L342.3 597.8 C353.7 600.1 363.7 584.5 362.6 551.6Z',[359,566,364,570],[[0,'rgba(52,118,155,.12)'],[.53,'rgba(53,113,150,.65)'],[1,'rgba(49,112,147,0)']]],
       ['M304.9 605.7 C311.3 603.3 320.9 598.6 327.7 593.4 L345.2 579.7 Q334.5 592.8 321.7 599.4 L307.1 607.8Z',[320,597,321.5,602],[[0,'rgba(30,105,146,.62)'],[1,'rgba(31,99,141,0)']]]
      ],
      [[[[364,555.1],[364.4,567.9],[361.8,582.5],[356,593.5],[351.2,596.6],[346.2,596.7]],1.2],
       [[[345.8,577.1],[337.2,585.4],[324.8,595.1],[314.5,601.8],[305,605.9]],1.2]]);
    c.save();c.clip(nearLeg);
    trimBand(false,'M307.3 596.8 C307 585.4 310.2 576.1 317.2 571.4 Q339.5 556.5 349.2 541.4 L371.7 548.8 Q363 561.4 353.1 568.3 Q338.7 577.1 334.2 581.3 Q331.5 584.3 330.1 586.2 Q321.4 588.5 307.3 596.8Z',
      [[[307.8,597],[308.7,587],[311.9,577.8],[318.5,570.8],[334.7,559.1],[344.1,548.5],[350,540.7]],
       [[310,595.4],[320.5,589.7],[330.0,586],[334.1,581.2],[339.7,576.4],[353.1,568],[362.2,560.3],[370.8,549.1]]],
      ['M315.2 590.5 Q315.5 587.2 318.4 586.2 Q319 583.1 321.7 582.7 Q325.1 582.3 324.1 584.3']);
    c.restore();
    c.restore();
  }

  // 衣褶、指尖、五官用同一把尺。远手藏在鱼后，三截指尖翻到鳃盖前。
  c.save();refSpace8(c);
  const contour=(knots)=>loop8(knots,6);
  const ink=(pts,alpha=1)=>{
    if(!line)return;
    c.save();c.globalAlpha=alpha;polyFill(c,pts);c.restore();
  };
  const stroke=(points,w,col)=>{
    c.fillStyle=col;kline(c,points,w,{ti:.23,to:.39,sw:.12});
  };
  const skinForm=(pts,cx,cy,rx,ry)=>{
    shape(pts);
    light('face',()=>{c.fillStyle='rgba(255,251,239,.72)';polyFill(c,pts);});
    paint('face',()=>{
      c.save();path8(c,pts);c.clip();
      blush8(c,cx,cy,rx,ry,[[0,'rgba(247,212,178,.03)'],[.58,'rgba(246,192,150,.12)'],[.84,'rgba(232,152,116,.43)'],[1,'rgba(210,115,98,.57)']]);
      c.restore();
    });
  };
  const fleshLine=(points,w=1.35)=>{
    if(line){c.save();c.globalAlpha=.69;K(points,w,{ti:.27,to:.39,sw:.14});c.restore();}
  };
  // 圆袖的折线只有暗的一侧退染，另一边立刻转到受光的绿缎。
  const cloth=(outline,folds,shade)=>{
    const pts=contour(outline),nearSleeve=outline[0][0]===509;
    shape(pts);fill('green',.40,pts);fill('yellow',.075,pts);
    paint('cloth',()=>gradFill(pts,...shade,[[0,'rgba(230,229,169,.17)'],[.56,'rgba(150,191,150,.23)'],[1,'rgba(67,115,91,.53)']]));
    const sleeveFolds=[
      [[[524.8,255],[527.5,273],[528.2,295],[526.5,310],[522.7,322],[517.7,331],[513.6,340.2],[512.8,346.1],[516.8,354.2]],12.1,1],
      [[[515.4,269],[517.8,283],[518.1,302],[518.0,318],[517.3,329.3]],6.5,1],
      [[[516,355.1],[519,350.8],[529,344.2],[541,337.3],[549.6,331],[558.3,321.4],[565.2,317.6],[577.5,317]],10.7,-1],
      [[[568.9,272.8],[574.1,282.1],[582.2,292.1],[591.7,303],[600.6,309.5]],9.5,-1],
      [[[570,332.8],[577.4,330.6],[588.1,331],[604.9,334.8],[618,340.4],[626.9,348.6],[632.4,359.8],[635.9,370.4]],9.1,-1],
      [[[501.8,353.1],[503.3,359.9],[507.8,367.7],[512.4,373.1],[517.4,378.0]],6.3,-1],
      [[[505.8,351.4],[509.1,358.8],[513.4,364.9],[517.6,368.5]],5.7,-1],
      [[[518.2,372],[521.1,366.8],[527.7,362.5],[538.6,359.5],[545.2,358]],4.1,-1]
    ];
    const creases=nearSleeve?sleeveFolds:folds.map(([points,w])=>[points,w,.85]);
    if(blk==='a:cloth'){
      c.save();path8(c,pts);c.clip();
      gradFill(pts,...shade,[[0,'rgba(162,203,173,.96)'],[.51,'rgba(159,202,174,.95)'],[1,'rgba(161,196,170,.94)']]);
      if(nearSleeve){
        blush8(c,508.9,365.1,12.8,16.7,[[0,'rgba(31,62,45,.6)'],[.55,'rgba(41,84,64,.37)'],[1,'rgba(41,84,64,0)']]);
        blush8(c,538,277,59,48,[[0,'rgba(210,218,170,.08)'],[1,'rgba(218,215,153,0)']]);
        blush8(c,508,350,20,36,[[0,'rgba(45,91,72,.76)'],[.49,'rgba(56,105,83,.54)'],[1,'rgba(56,105,83,0)']]);
        blush8(c,640,366,11,38,[[0,'rgba(44,91,78,.47)'],[1,'rgba(44,91,78,0)']]);
      }
      for(const [q,w,side] of creases){
        const center=curvePts(q,60),normal=center.map((p,i)=>{
          const a=center[Math.max(i-1,0)],b=center[Math.min(i+1,center.length-1)];
          const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;
          const along=i/(center.length-1);
          const taper=Math.pow(Math.sin(Math.PI*along),.81)*Math.min(1,along/.14,(1-along)/.15);
          return [-y/l*w*side*taper,x/l*w*side*taper];
        });
        for(let j=15;j>0;j--){
          const f=j/15,land=center.map(([x,y],i)=>[x+normal[i][0]*f,y+normal[i][1]*f]);
          if(nearSleeve && q===sleeveFolds[3][0])c.fillStyle='rgba(44,106,103,.0395)';
          else if(nearSleeve && q===sleeveFolds[4][0])c.fillStyle='rgba(44,95,83,.061)';
          else c.fillStyle='rgba(47,90,76,'+(nearSleeve?.069:.048)+')';
          polyFill(c,center.concat(land.reverse()));
        }
        stroke(q,nearSleeve?1.15:.76,'rgba(41,73,61,.55)');
      }
      if(nearSleeve){
        blush8(c,611,352,26,12,[[0,'rgba(195,223,189,.24)'],[.48,'rgba(186,215,182,.15)'],[1,'rgba(186,215,182,0)']]);
        // 极薄的粉绿沿卷边收光；细小的纸白、赭绿颗粒只留在色面内。
        stroke([[501.3,352.1],[502.5,358.8],[506,365.1],[511.1,370.7],[516.9,375.4]],4,'rgba(31,69,54,.47)');
        stroke([[516.9,355],[516.7,361.2],[517.6,367.7],[517,373.8],[517.4,379.1]],2.2,'rgba(35,73,57,.58)');
        stroke([[520,372],[522,367.6],[529.5,363.7],[540.2,360.1],[545.3,358.6]],2.3,'rgba(218,228,186,.48)');
        const r=rng(86423);
        for(let i=0;i<4300;i++){
          const x=495+r()*156,y=231+r()*198;
          c.fillStyle=i%3?'rgba(229,225,188,.115)':'rgba(57,106,79,.125)';
          c.fillRect(x,y,.45+r()*.87,.38+r()*.76);
        }
      }
      c.restore();
    }
    KC(pts,1.35);
    if(line)for(const [q] of creases){
      c.save();c.globalAlpha=nearSleeve?.76:.59;K(q,nearSleeve?1.15:.92,{ti:.28,to:.42,sw:.09});c.restore();
    }
  };
  const binding=(outline)=>{
    const p=contour(outline),arm=outline[0][0]===512,neck=outline[0][0]===491;
    shape(p);fill('red',.90,p);KC(p,1.15);
    paint('cloth',()=>gradFill(p,0,360,0,435,[[0,'rgba(242,133,91,.25)'],[1,'rgba(151,62,55,.38)']]));
    if(blk!=='a:cloth')return;
    c.save();path8(c,p);c.clip();
    gradFill(p,arm?543:476,arm?350:246,arm?612:515,arm?425:273,[[0,'#e87560'],[.42,'#ef8169'],[.78,'#e97660'],[1,'#d66150']]);
    const flowers=arm?[[544,362,1.4],[563,357,1.1],[589,360,1.05],[613,367,1.3],[627,385,.9],[635,406,1.0]]:
      neck?[[507,278,1.4],[505,302,1.35],[498.4,324,1.25],[491.9,345,1.2]]:[];
    for(const [x,y,s] of flowers){
      c.save();c.translate(x,y);c.rotate(.48);c.scale(s,s);
      for(const [u,v,r] of [[0,0,1.1],[1.7,-2,.8],[-1.6,-1.8,.73],[2.7,.7,.67],[-.1,2,.63]]){
        c.fillStyle='rgba(247,191,101,.81)';c.beginPath();c.ellipse(u,v,r,r*.72,-.7,0,Math.PI*2);c.fill();
      }
      c.restore();
    }
    c.restore();
  };
  const brocade=(outline,sprigs)=>{
    const p=contour(outline),cuff=outline[0][0]===523,lapel=outline[0][0]===491,collar=lapel||outline[0][0]===345;
    shape(p);fill('blue',.86,p);fill('red',.33,p);fill('green',collar?.36:.19,p);
    paint('cloth',()=>gradFill(p,500,290,604,421,[[0,'rgba(68,74,103,.65)'],[1,'rgba(54,45,104,.77)']]));
    KC(p,1.2);
    if(blk!=='a:cloth')return;
    c.save();path8(c,p);c.clip();
    gradFill(p,outline[0][0],outline[0][1],outline[4][0],outline[4][1],collar
      ?[[0,'#43515a'],[.42,'#4b5960'],[1,'#48535c']]
      :[[0,'#342b63'],[.5,'#362768'],[1,'#302662']]);
    const silk=['#817459','#aba070','#c4a06b','#d4bc83','#98926d'];
    // 随布面走的团花，花瓣不是等半径的圆点；暗金先落，再点一瓣迎光的浅金。
    const blossom=(x,y,s,tilt)=>{
      c.save();c.translate(x,y);c.rotate(tilt);c.scale(s,s*.89);
      for(const [a,len,w,k] of [[-.47,2.3,1.15,1],[.56,2.75,1.15,2],[1.69,2.15,1.3,0],[2.8,2.6,.95,3],[4.09,2.65,1.18,1]]){
        c.save();c.rotate(a);c.fillStyle=silk[k];c.beginPath();c.moveTo(.2,0);
        c.bezierCurveTo(1,-w,2.4,-w,len+.4,-.23);c.quadraticCurveTo(len+.1,.46,len-.1,.97*w);c.quadraticCurveTo(1.1,w,.2,0);c.fill();c.restore();
      }
      c.fillStyle='#b28351';c.beginPath();c.ellipse(0,0,.68,.66,0,0,7);c.fill();c.restore();
    };
    const grass=(x,y,angle,size)=>{
      c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
      for(const [dx,dy,k] of [[4,-7,0],[9,-9,1],[12,-6,0],[14,-2,2],[12,2,0],[9,4,1]]){
        // 齐根后发散，叶梢略偏，暖金大部分收在叶脊。
        const length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;
        const width=.75+.23*k,bow=-1.18;
        c.fillStyle=['#787664','#9c946f','#b4a87e'][k];c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(dx*.22+nx*bow,dy*.22+ny*bow,dx*.74+nx*(bow-width),dy*.74+ny*(bow-width),dx,dy);
        c.quadraticCurveTo(dx*.78+nx*(bow+width*1.9),dy*.78+ny*(bow+width*1.9),dx*.51+nx*(bow+width),dy*.51+ny*(bow+width));
        c.quadraticCurveTo(dx*.22,dy*.21,0,0);c.fill();
        if(k===1)stroke([[dx*.49+nx*bow,dy*.49+ny*bow],[dx*.64+nx*bow,dy*.64+ny*bow],[dx*.86,dy*.86]],.65,'#b6ab87');
      }
      c.restore();
    };
    const twig=(x,y,a,s)=>{
      c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
      stroke([[-2,4],[1,2],[5,1],[10,-3]],.76,'#af975f');
      blossom(.5,2,.59,-.4);blossom(5.8,-.5,.68,.76);blossom(9.6,-3.1,.52,-.2);
      grass(2.5,2.6,1.36,.32);c.restore();
    };
    const curl=(x,y,angle,size,col)=>{
      c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
      stroke([[-3,1],[-1.8,-1.4],[.8,-2],[2.5,-1],[2.5,.7],[1.1,1.45],[.75,.9]],.96,col);c.restore();
    };
    // 用几处破开的花瓣叠成一朵簇花，瓣根留绀色，轮廓只挑少数几笔金。
    const rosette=(x,y,rx,ry,a)=>{
      c.save();c.translate(x,y);c.rotate(a);c.scale(rx,ry);
      for(const [dx,dy,turn,size] of [[-2.9,.7,-1.2,1],[2.2,1.9,1.8,.83],[-.5,-2.1,-.44,.93],[.6,1.3,.97,.64],[-2.54,3.7,-.52,.55],[3.6,-1.3,.5,.64]]){
        c.save();c.translate(dx,dy);c.rotate(turn);c.scale(size,size);
        c.fillStyle='#989077';c.beginPath();c.moveTo(-1.8,.15);c.bezierCurveTo(-3.6,-1.9,-1.8,-3.1,-.05,-2.25);c.quadraticCurveTo(2.05,-3.35,2.2,-1.95);c.quadraticCurveTo(3.1,.4,.55,1.85);c.quadraticCurveTo(1.0,-.9,-.1,-1.16);c.quadraticCurveTo(-1.55,-.9,-1.8,.15);c.fill();
        stroke([[-2.13,-1.36],[-1.82,-2.24],[-.72,-2.18]],.76,'#d1b474');c.restore();
      }
      curl(-.6,.8,.28,.6,'#cbb175');c.restore();
    };
    if(cuff){
      // 叶尖偶有一针亮丝，其余以青金暗纹衬花。
      rosette(533.6,399,1.4,1.04,-.66);rosette(538.2,390.6,.94,.78,.23);
      rosette(571.5,382.5,.96,1.07,-.73);rosette(579.6,381.3,1.18,1,-.41);
      rosette(618.7,403,1.29,1.12,.4);rosette(623.3,408.3,.8,.8,-.9);
      for(const [x,y,a,s] of [[531,389,-.4,.97],[535.1,385.1,.29,.79],[540.4,392.8,1.3,.74],
        [566.7,378.3,.4,.77],[577.2,386.3,-.55,.74],[587,383,.3,.76],[614.2,399,.7,1],[621,396.7,-.24,1.1],[629,406.4,1.3,.86]])
        curl(x,y,a,s,'#8f8977');
      // 袖口上的三簇各自开合，长叶沿袖筒的弧拂向两边。
      for(const [x,y,a,s] of [[529,400,-1.06,1],[532,390,-.43,.77],[537,388,-.12,.78],
        [568,389,-1.28,.85],[572,380,-.12,.89],[583,381,.4,.68],[612.2,408,-.98,.88],[617.1,403,-.57,1],[620,410,-.65,.9]])
        twig(x,y,a,s);
      for(const [x,y,s,a] of [[533.4,398,.99,.45],[536.4,394.2,.77,.27],[570.3,387.1,.93,.64],[576.4,380.4,.92,.12],[613.8,404,1.02,-.34],[620.8,410.7,1.08,.12]])
        blossom(x,y,s,a);
      for(const [x,y,dx,dy] of [[527,396,1.9,-.8],[529,403,3.4,-1.2],[532,405,2.7,.6],[541,394,1.3,-1.1],[545,386,1.9,-1.3],
        [565,387,2.8,1.3],[569,376,2.1,.7],[575,376,1.4,1.6],[580,385,1.6,-.8],[584,380,1.4,.4],
        [611,406,2,1.5],[613,400,1.6,-1],[618,411,1.8,2],[625,407,1.4,-1.6],[627,410,1.7,-2.2]]){
        stroke([[x,y],[x+dx*.51,y+dy*.32-.3],[x+dx,y+dy]],1.25,'#cbb078');
      }
      grass(544.6,384.8,-.34,1.09);grass(589.3,383,.65,1.23);grass(526,402,1.16,.71);
    }else if(lapel){
      rosette(476.3,323.1,1.44,1.27,-.4);rosette(470.5,327.2,1.18,.98,.2);
      for(const [x,y,a,s] of [[471.8,316.4,-.64,1.26],[478.7,316.1,.36,1.10],[481.2,329.6,1.78,1.2],[476.2,334.3,2.36,1.07],[463.7,338.1,.45,1],[461.5,341.6,2.8,.95],[455.1,340.5,-1.48,.78]])
        curl(x,y,a,s,'#a59b76');
      // 衣襟是一丛斜向的盘花，下方有扇瓣和两枚坠瓣。
      for(const [x,y,s,a] of [[479,324,1.43,.2],[474,326,1.16,-.6],[469,327,1.03,.7],[473,320,.79,.38],[483.6,321.3,.64,.8]])
        blossom(x,y,s,a);
      for(const [qx,qy,dx,dy,s] of [[480.4,326,2,-8,1],[478,327,7,-.6,1],[471.5,327,-4,-14,1],[468.4,328,-9,3,1],[475,322,-5,-9,.7],[457,343,7,-7,.68]]){
        stroke([[qx,qy],[qx+dx*.79,qy+dy*.5],[qx+dx,qy+dy],[qx+dx*.63,qy+dy*1.11]],1.02*s,'#b39a69');
      }
      grass(467.9,329.1,2.07,1.1);grass(470.8,330.7,1.53,.83);
      for(const [x,y,a,s] of [[457.5,344,1.72,.80],[495.3,271,1.28,.60],[495,285,-1,.73]])
        twig(x,y,a,s);
      c.fillStyle='#ceaa6b';
      for(const [x,y] of [[456.4,345.7],[460.2,346.7],[497.3,276.2],[498.6,290.1]]){
        c.beginPath();c.ellipse(x,y,1.07,2.65,.24,0,7);c.fill();
      }
    }else{
      for(const [x,y,a,s] of sprigs){twig(x-3,y+1,a,s);blossom(x+4,y-2,s*.58,a-.6);}
    }
    c.restore();
  };

  // 袖筒里面的暗面在腕根后，拇指朝外，四指松松地朝掌心弯回。
  const looseCuff=()=>{
    const outer=[[229.7,443],[230.1,435],[232,424.2],[235.1,413.9],[238.2,406.8],[243.6,403.1],[251,400.2],
        [258.4,399.2],[267.3,399.8],[276.2,401.9],[285.6,405.4],[293.2,409.5],[296.7,413.2],[296.3,418.6],
        [295.5,426.1],[294.7,437],[293.6,441.6],[290.7,446.3],[286.8,449.7],[238,458.6],[234.4,455.4],
        [231.6,450.7]];
    const braid=[[230.1,442.2],[231.1,431.9],[232.8,423.4],[236.1,413.7],[239.6,408.3],[245.8,404.8],[252.4,403.1],
        [259.1,402.1],[267.3,402.5],[275.8,404.6],[283.9,407.4],[291.1,411],[295.3,414.9],[295.5,419.7],
        [294.4,428.3],[294.2,437.9],[292,443.4],[287.6,447.4],[238.8,456.1],[234.4,453.6],[231.3,449.2]];
    binding(outer);
    if(blk==='a:cloth')gradFill(contour(outer),253,398,262,410,[[0,'#cd6d54'],[.5,'#c35a49'],[1,'#964835']]);
    brocade(braid,[[242.6,420.5,-.48,.73],[261.8,412.7,.02,.85],[281.4,418.1,.77,.75]]);
    const opening=contour([[231.6,447.4],[233.2,442.4],[237.1,436.4],[242.3,432.1],[249.1,428.6],[257.4,425.9],[265.7,424.6],
        [273.1,424.6],[280,426.1],[286,428.1],[290.3,431],[293.4,435],[294.2,438.5],[293,442.6],
        [290.1,447],[287,449.7],[237.8,458.8],[234.4,455.9],[232.8,452.8]]);
    shape(opening);fill('red',.81,opening);fill('blue',.50,opening);KC(opening,.95);
    if(blk==='a:cloth')gradFill(opening,250,428,251,456,[[0,'#a7657e'],[.39,'#94526d'],[1,'#713e59']]);
    const lining=contour([[234,451.1],[235.5,444.7],[239,439.9],[244.8,435.2],[252.2,431.4],[260.3,429],[266.9,427.9],
        [273.6,428.1],[279.8,429.6],[285.3,431.9],[289.5,434.6],[292,438.5],[291.6,443],[289.7,447.4],
        [286.8,450.1],[238.2,458.8],[235.3,456.9]]);
    shape(lining);fill('blue',.97,lining);fill('red',.35,lining);KC(lining,1.05);
    if(blk==='a:cloth')gradFill(lining,244,445,287,428,[[0,'#363550'],[.53,'#302a47'],[1,'#2a304e']]);
  };
  const looseHand=()=>{
    const turn=B8.receive?.loose||((q)=>q);
    const palm=contour([[238.4,459.4],[238.6,454.4],[240,448.4],[242.7,442.2],[246.9,436.8],[252.2,433.1],[258.9,430.6],
        [265.9,429.4],[272.1,429.6],[277.1,430.8],[281.6,432.9],[284.5,436.2],[286.2,440.1],[286.6,444.1],
        [286.6,445.7],[288.4,449.9],[289.9,454.8],[290.3,457.9],[292.2,460.4],[293.8,464.3],[294.2,466.4],
        [295.9,467],[297.6,468.9],[298.6,471.4],[300.7,471.4],[303.1,472.4],[305,474.3],[306,477],
        [305.8,478.8],[305,480.1],[303.6,481.1],[303.6,483.8],[302.5,486.5],[300.4,488.6],[298,489.8],
        [294.2,490.4],[293,492.3],[291.3,493.5],[288.7,494.3],[284.7,494.6],[279.1,494.3],[274.2,493.9],
        [268.6,492.9],[262.6,491],[257.2,488.6],[252.4,485.4],[249.1,481.7],[246.9,477.6],[245.8,474.3],
        [242.7,474.7],[239.6,474.1],[238,472.8],[237.3,471.2],[237.3,469.1],[238.2,465.6]]).map(turn);
    // 色版各自有印偏。给手的留白按该版的实际印偏反移，指侧才不会露出荷叶和蓝裤。
    const block=BLK.find(b=>b.k===blk);
    if(block){
      c.save();c.translate(-block.off[0]/(SC8*RP8K.k),-block.off[1]/(SC8*RP8K.k));
      occ(palm);c.restore();return;
    }
    shape(palm);
    light('face',()=>{c.fillStyle='rgba(255,248,235,.91)';polyFill(c,palm);});
    paint('face',()=>{
      c.save();path8(c,palm);c.clip();
      c.fillStyle='rgba(248,210,178,.18)';polyFill(c,palm);
      gradFill(palm,262,428,265,456,[[0,'rgba(162,91,64,.36)'],[.27,'rgba(225,151,111,.21)'],[.61,'rgba(254,221,188,.06)'],[1,'rgba(254,230,203,0)']]);
      gradFill(palm,266,469,265,494.6,[[0,'rgba(249,209,172,0)'],[.45,'rgba(247,193,151,.13)'],[.78,'rgba(238,152,108,.25)'],[1,'rgba(208,113,78,.54)']]);
      // 软染贴着结构落：袖筒投下弧影，大鱼际的暗面在拇指与掌团相接处最深。
      // 在印版分辨率上用逐层收窄的淡水色过渡，两端仍收锋。
      const softFold=(curve,width,strength)=>{
        for(const [k,a] of [[1.0,.1],[.76,.14],[.52,.2],[.31,.24],[.13,.15]])
          stroke(curve,width*k,'rgba(232,123,77,'+(a*strength)+')');
      };
      softFold([[238,460.4],[238.6,453.8],[240.7,446.8],[244,440.6],[248.5,435.6],[253.9,432.3],[259.9,430.4],
        [266.5,429.6],[272.7,430],[278.1,431.4],[282.7,434.3],[285.8,438.7],[287,443.9]],11.5,1.09);
      softFold([[254.5,462.5],[258.2,463.1],[262.8,463.1],[266.7,462.1],[270.7,460],[273.3,457.3],[275.2,454.2]],10.5,.95);
      softFold([[244.4,473.7],[247.1,472.8],[249.6,471.4],[251.8,468.5],[253.3,464.8],[254.1,460.8],[253.3,456.9]],11.4,1.08);
      softFold([[254.5,462.7],[257,460.4],[259.3,456.9],[261.1,453]],8.3,.55);
      softFold([[257.2,467.4],[261.3,467],[266.7,468.5],[272.5,470.6],[276.7,471.2],[281.2,470.8],[284.1,469.5]],6.5,.55);
      softFold([[248.5,479],[251.4,483.4],[256.2,487.3],[262.6,490.6],[269.2,493.1],[275.2,494.1],[281.6,494.3],[287.8,494.1],[290.7,493.7]],11,.96);
      softFold([[293,490.2],[295.7,490],[299.4,489],[301.5,487.3],[303.1,484.6]],7,.9);
      softFold([[237.1,465.8],[237.3,469.7],[238.4,472.8],[240.7,474.5],[243.6,474.7],[246.2,473.9],[248.1,473]],11,.99);
      softFold([[286,471.4],[288.4,468.3],[291.3,466.8],[294,466.4],[295.9,467.2],[297.8,469.9]],6,.5);
      softFold([[296.5,471.6],[299.8,471.4],[302.9,472.4],[305.4,474.9],[306,477.8],[304.8,480.1],[303.6,481.3]],12,1.0);
      softFold([[293.8,477.6],[298,478.2],[300.9,479.4],[302.9,481.5],[303.3,484.4],[301.5,487.1],[298.6,489.4],[294.4,490.6]],10,.89);
      softFold([[286.2,482.1],[289.3,483.6],[291.8,485.9],[293.2,489],[293.2,491.2],[291.6,493.3],[288.7,494.3],[285.3,494.6]],9,.72);
      for(const [x,y,rx,ry,a] of [
        [241.0,470.2,6,6,.38],[298.5,474.4,6,5,.24],[301.8,477.9,7,5,.36],
        [298.7,484.8,7.8,5.0,.46],[282.7,492.0,10.4,4.0,.23]
      ])blush8(c,x,y,rx,ry,[[0,'rgba(231,139,91,'+a+')'],[1,'rgba(244,162,110,0)']]);
      // 侧入的薄赭色止在指弯，指腹的最亮处留给纸底。
      for(const [seam,w] of [
        [[[246.2,474.1],[249.1,472],[251.4,469.3],[253.1,465.4],[253.9,462.1],[254.5,459]],3.5],
        [[[254.5,463.7],[260.1,464.3],[265.1,463.5],[269.2,461.4],[272.9,457.5],[275.2,454]],3.1],
        [[[285.6,474.1],[286.4,471.4],[288.7,468.5],[291.6,466.6],[294.2,466]],2.4],
        [[[276.7,479.7],[279.1,477.2],[282.7,475.3],[285.8,474.7],[288.9,475.3],[292.2,477]],2.9],
        [[[277.9,483.2],[281.4,481.9],[285.3,481.9],[288.7,483.2],[290.9,485.2],[292.8,488.3],[293.2,490.6]],3.2]
      ]){
        stroke(seam,w,'rgba(204,131,98,.15)');
        stroke(seam,w*.56,'rgba(193,118,90,.18)');
      }
      for(const [x,y,rx,ry,a] of [
        [242.7,471.2,8.1,6.1,.44],[253.2,464.3,8.4,7.1,.32],[264.7,464.8,14,4.6,.25],
        [294.0,466.8,5.5,3.2,.18],[299.5,471.4,4.2,3,.17],[302.1,483.1,6.6,4.3,.23],
        [286.5,493.0,11.5,3.6,.24],[260.6,488.4,10.8,4.8,.16]
      ])blush8(c,x,y,rx,ry,[[0,'rgba(215,136,104,'+a+')'],[1,'rgba(222,150,120,0)']]);
      for(const [q,w] of [
        [[[286.2,473.9],[287,471.2],[289.3,468.3],[292.2,466.8],[294,466.4]],6.4],
        [[[277.7,480.1],[279.8,477.4],[283.3,475.3],[286.8,474.9],[290.1,475.9],[292.4,477.4]],7],
        [[[287.2,480.5],[289.9,478.4],[293.2,477.4],[296.9,477.6],[300.7,479.2]],6],
        [[[277.3,484],[280.2,482.3],[283.1,481.7],[286.6,482.1],[289.9,484],[292.2,486.7],[293,489.8]],7.7]
      ])softFold(q,w,.68);
      blush8(c,244.7,470.2,5.2,4.1,[[0,'rgba(240,159,132,.38)'],[1,'rgba(240,159,132,0)']]);
      c.restore();
    });
    if(line){c.save();c.globalAlpha=.61;KC(palm,1.06);c.restore();}
    const crease=(knots,w,alpha=.49)=>{
      if(line){c.save();c.globalAlpha=alpha;K(knots.map(turn),w,{ti:.26,to:.37,sw:.12});c.restore();}
    };
    // 从虎口落到拇指尖的一笔，接住掌心弧。其余短线随指腹重叠而止。
    crease([[246,474.3],[248.9,472.8],[251.2,470.1],[253.1,466.4],[254.1,462.7],[253.9,459.2],[252.9,456.1]],1.05);
    crease([[254.1,463.1],[256.6,460.6],[258.9,457.1],[260.7,453.4],[262,450.3]],.92);
    crease([[254.5,463.7],[259.1,464.3],[263.6,463.9],[268.2,461.9],[271.7,459.2],[274.4,455.4],[276,451.5]],.82);
    crease([[272.7,438.5],[277.5,440.1],[281.4,442.2],[284.9,444.7],[287.2,447.8]],.7);
    crease([[257.2,467.4],[261.3,467.2],[266.1,468.5],[270.9,470.6],[275.6,471.6],[280.6,471.2],[284.5,469.3]],.58);
    crease([[285.6,474.5],[286,471.8],[287.8,469.3],[290.5,467.2],[292.8,466.4],[294.4,466.4]],.87);
    crease([[293,476.6],[293.6,474.1],[295.3,472.2],[296.9,471.4],[298.6,471.4]],.88);
    crease([[262.2,475.9],[265.1,475.7],[267.8,476.6],[269.4,478]],.59);
    crease([[266.1,479.2],[268.8,478],[271.5,477.8],[274.4,478.4],[276.9,480.1],[278.1,481.9]],.75);
    crease([[276.7,479.7],[278.9,477.4],[282,475.5],[285.1,474.9],[288.4,475.3],[292.2,477]],.85);
    crease([[287,480.5],[289.5,478.4],[292.8,477.4],[295.9,477.4],[298.8,478.4],[301.5,479.9],[303.6,481.7]],.91);
    crease([[276.4,484.2],[278.9,482.6],[282,481.7],[285.1,481.7],[288.4,482.8],[290.9,484.8],[292.6,487.7],[293.6,490.6]],.95);
    // 只有转向观众的三块指甲能看见；压淡外缘，让甲根融在粉色里。
    for(const knots of [
      [[238.2,465.8],[239,463.1],[240.7,461.9],[242.3,461.7],[243.6,462.5],[243.8,464.3],[242.9,466],[241.1,466.6],[239,467.7],[237.8,469.3]],
      [[284.5,493.9],[284.7,492.5],[286,491.7],[287.6,491.4],[289.3,491.7],[290.5,492.5],[290.7,493.3]],
      [[295.7,489.8],[296.1,488.3],[297.3,487.1],[299,486.9],[300.7,487.3],[300.9,488.3]]
    ]){
      const nail=contour(knots);paint('face',()=>{c.fillStyle='rgba(230,159,143,.25)';polyFill(c,nail);});
      crease(knots,.64);
    }
  };
  const cradleSide=()=>{
    const pose=B8.receive;
    if(!pose?.closed)return;
    const heel=[[247,423],[254,418],[270,419],[281,427],[289,441],[293,455],
      [288,467],[282,475],[275.5,481.3],[271.3,482.8],[266.3,480.2],[261,475],
      [256.3,468.3],[251.9,461.9],[248,455],[244.2,447],[242.5,438.5],[243.4,428.5]];
    const turn=q=>{
      const blend=clamp((q[1]-449)/32)*2;
      const a=Math.min(1,Math.floor(blend)),f=blend-a;
      const follows=[0,1,2].map(j=>pose.fingers[j].base);
      const wrist=cuffPlace(q),weight=smooth(422,448,q[1]);
      const cup=(1-pose.fingers[1].v)*Math.min(1,Math.max(0,(q[1]-427)/26));
      const tucked=smooth(.16,.97,pose.fingers[1].v)*smooth(425,450,q[1]);
      const pad=1-smooth(0,13,Math.abs(q[0]-249)-(q[1]-450)*.34);
      return [lerp(wrist[0],q[0]+lerp(follows[a][0],follows[a+1][0],f)-2.4*cup*pad+10.7*tucked,weight),
              lerp(wrist[1],q[1]+lerp(follows[a][1],follows[a+1][1],f)+1.8*cup-16.5*tucked,weight)];
    };
    const cuffPlace=pose.cuff;
    const palm=contour(heel).map(turn);
    skinForm(palm,258,449,31,49);
    if(line){
      c.save();c.globalAlpha=.83;
      K(heel.slice(7).map(turn),1.12,{ti:.15,to:.48,sw:.10});
      c.restore();
    }
  };

  const farHand=(tipsOnly=false)=>{
    let digit=0;
    // 被鱼挡住的腕从袖里接出。前景只刻实际翻到鳃面的三段。
    if(!tipsOnly){
      const wrist=contour([[246,420],[256,413],[269,415],[282,425],[285,438],[281,451],[276,463],[269,470],[261,462],[255,449],[250,441],[244,431]]);
      c.save();if(B8.release)c.transform(...B8.release.wrist);
      skinForm(wrist,260,429,39,53);
      cradleSide();
      if(B8.release){
        const bridge=contour([[248.6,426],[257.4,420],[268,418],[279.5,426],[285.6,439.2],
          [291,452.8],[289,464.2],[284.8,472.9],[279.1,479.7],[274.6,483.2],
          [270.8,482.3],[266.2,478.4],[261.3,471.9],[256,464],[251,455],
          [247.9,445],[246.8,435.5]]);
        skinForm(bridge,260,447,29,44);
        if(line)K([[276,482],[270,481],[263,474],[256,464],[250,452],[247.6,444]],.9,{ti:.20,to:.26,sw:.08});
      }
      fleshLine(wrist.concat([wrist[0]]),1.2);c.restore();
    }
    const finger=(outline,wash,nail,nailWash,nailRim,cuticle,edge,foldLight)=>{
      const id=digit++,joint=B8.receive?.fingers[id];
      if(B8.release){c.save();c.transform(...B8.release.fingers[id]);}
      if(joint && part==='receivingTips' && !joint.front)return;
      const turn=joint?.pose||(q=>q);
      const pad=contour(outline).map(turn),plate=contour(nail).map(turn);
      if(joint){edge=edge.map(turn);nailRim=nailRim.map(turn);cuticle=cuticle.map(turn);}
      shape(pad);
      light('face',()=>{c.fillStyle='#fffdf8';polyFill(c,pad);});
      paint('face',()=>{
        gradFill(pad,...wash,[[0,'#ed9d71'],[.25,'#fac197'],[.50,'#fbd7b9'],[.74,'#fce9df'],[1,'#fdf7f4']]);
        if(foldLight){
          c.save();path8(c,pad);c.clip();
          blush8(c,277.7,474.3,16.7,9.6,[[0,'rgba(255,246,242,.87)'],[.46,'rgba(255,240,228,.55)'],[1,'rgba(255,233,212,0)']]);
          c.restore();
        }
        stroke(edge,2.1,'rgba(172,105,76,.38)');
        c.fillStyle='#fffcf5';polyFill(c,plate);
        gradFill(plate,...nailWash,[[0,'rgba(194,131,102,.54)'],[.44,'rgba(242,215,205,.33)'],[.83,'rgba(255,250,245,.77)'],[1,'rgba(255,252,247,.97)']]);
        // 指甲向左侧转去。甲沿蘸淡赭，甲心留粉，甲根另留一笔。
        stroke(nailRim,1.45,'rgba(143,94,62,.85)');
        stroke(cuticle,1.75,'rgba(167,101,65,.75)');
      });
      if(line){
        c.save();
        c.globalAlpha=.68;
        if(!joint||joint.v>.999)KC(pad,.82);else {c.globalAlpha*=smooth(.01,.96,joint.v);KC(pad,.82);c.globalAlpha=.68;}
        if(joint){const count=Math.max(2,Math.ceil(edge.length*(.44+.56*joint.v)));c.globalAlpha*=.38+.62*smooth(.04,.82,joint.v);K(edge.slice(0,count),1.27,{ti:.18,to:.29,sw:.11});}else K(edge,1.27,{ti:.18,to:.29,sw:.11});
        c.globalAlpha=.50;
        if(!joint||joint.nail>0){c.globalAlpha*=joint?.nail??1;K(nailRim,.92,{ti:.12,to:.24,sw:.12});}
        c.globalAlpha=.55;
        if(!joint||joint.nail>0){c.globalAlpha*=joint?.nail??1;K(cuticle,.87,{ti:.21,to:.24,sw:.1});}
        c.restore();
      }
      if(B8.release)c.restore();
    };
    finger(
      [[248.8,437],[249.6,435.2],[252.5,434.4],[256.3,435.3],[259.1,437.6],[260.9,441.6],[261,443.8],[258.5,448.5],[254.7,456.3],[251.9,454],[250,449.8],[248.9,443.5]],
      [249,447,258.4,440.8],
      [[249.5,437.2],[251,436.5],[252.6,437.3],[253.3,439.4],[252.8,440.8],[249.7,440.6]],
      [249.7,441,252.7,437.7],
      [[248.9,438.6],[249.5,436.9],[251,436.5],[252.4,436.9],[253.1,438.7]],
      [[249.1,440.9],[250.6,441.1],[252.8,440.9],[253.5,440.3]],
      [[249,437.3],[248.8,442.6],[249.4,447],[251,452.1],[254.1,455.9]]
    );
    finger(
      [[254.6,456.6],[256.4,451.6],[259.1,447],[261.4,443.2],[263.7,442.5],[266.8,443.3],[269.1,445.3],[270.0,448.3],[269.5,452.5],[268.4,455.7],[265.7,459.1],[262.2,464.3],[259.5,468.7],[257.3,467],[255.1,463.6],[254.1,460.2]],
      [255.7,459.2,267.1,450.8],
      [[259.3,445.6],[260.4,443.9],[262.1,444.1],[264,445.4],[264.5,446.6],[263.4,448],[261.5,448],[259.5,446.8]],
      [260.2,447.6,262.4,444],
      [[259.9,445.3],[260.7,444.1],[261.9,443.9],[263.5,444.4],[264.8,445.8],[264.6,447.2]],
      [[259.5,446.9],[261.1,448.1],[263.4,448.6],[264.1,448]],
      [[263.2,442.6],[261,444],[258.5,448.7],[255.8,453.8],[254.4,459.3],[255.6,464.3],[259.6,468.8]]
    );
    // 最下面的指腹和折回鳃底的一小角手掌共一块肉色，转折处保留鳃边的墨。
    finger(
      [[260.1,468.5],[261.7,464],[264.2,459.5],[267,455.8],[269,455.2],[272.6,455.9],[274.9,457.2],[276.3,459.9],[276.2,463.6],[274.7,466.9],[271.8,470],[275.4,471.9],[277.2,471.2],[279.7,471.7],[282.3,471.8],[279.7,475.5],[275.5,481],[272.3,484.1],[269.5,483.3],[265.9,481.7],[263.2,479.2],[260.9,474.4]],
      [262,475.6,275.8,463.6],
      [[264.4,459.9],[265.6,457.9],[266.9,457.1],[269.1,458.2],[270.6,459.8],[269.9,461.1],[268.8,462.3],[266.8,461.7],[265.3,461]],
      [265.9,462,269.4,457.6],
      [[265.1,458.7],[266.3,457.1],[267.6,457.2],[269.4,458],[270.6,459.3],[270.5,460.4],[269.9,461.6]],
      [[264.4,460.5],[266.2,461.7],[268.5,462.5],[269.5,461.9]],
      [[269.9,455.3],[267.6,455.7],[264.8,458.9],[262.1,463],[260.2,468.2],[260.3,472.9],[262.6,478.4],[265.4,481.4],[271.8,484.2],[274.2,482.6]],true
    );
  };
  if(part==='receivingTips'){farHand(true);c.restore();return;}
  if(part==='back'){
    // 袄身从颈窝沿胸腹落下来，左肩绕到鱼后才见袖口。
    cloth([[334,268],[356,255],[385,254],[415,259],[461,241],[493,226],[522,237],[548,260],[569,299],[593,346],[611,391],[624,438],[610,460],[576,468],[541,461],[510,470],[465,487],[425,497],[384,493],[346,474],[315,447],[295,412],[298,364],[309,312]],
      [[[[356,291],[353,323],[343,353],[327,376]],11],[[[490,336],[472,362],[465,382]],7],[[[592,380],[574,388],[558,404]],9],[[[336,442],[372,468],[399,477]],10]],[388,299,577,456]);
    const armMap=B8.receive?.arm||(q=>q);
    cloth([[357,258],[343,258],[327,264],[307,276],[290,291],[276,312],[266,338],[259,358],[247,380],[238,404],[237,420],[243,434],[250,440],[265,436],[283,431],[299,412],[309,395],[326,376],[339,357],[357,328],[369,295]].map(armMap),
      [[[[324,285],[307,303],[294,330],[280,346]],10],[[[247,384],[260,378],[273,366],[282,350]],9],[[[270,417],[274,397],[289,381]],10]].map(([q,w])=>[q.map(armMap),w]),[272,322,318,421]);
    if(B8.inkingLooseHand && !B8.receive?.closed){
      if(B8.receive){
        const v=B8.receive.load;
        c.save();c.transform(1,.035*v,-.051*v,1,(-5.25+.051*429)*v,(3.2-.035*261)*v);
        looseCuff();c.restore();
      }else if(B8.release && B8.release.t<107.30){
      binding([[237,406],[241,402],[258,398],[276,401],[293,408],[290,422],[271,432],[252,441],[243,435],[238,423]]);
      brocade([[239,411],[249,405],[264,403],[277,406],[290,412],[286,423],[267,435],[253,442],[244,434],[240,423]],[[254,420,-.44,.72],[276,414,-.15,.65]]);
      }else looseCuff();
      c.save();if(B8.release)c.transform(...B8.release.open);looseHand();c.restore();
    }else{
      c.save();
      if(B8.receive){const v=B8.receive.load;c.transform(1,.035*v,-.051*v,1,(-5.25+.051*429)*v,(3.2-.035*261)*v);}
      binding([[237,406],[241,402],[258,398],[276,401],[293,408],[290,422],[271,432],[252,441],[243,435],[238,423]]);
      brocade([[239,411],[249,405],[264,403],[277,406],[290,412],[286,423],[267,435],[253,442],[244,434],[240,423]],[[254,420,-.44,.72],[276,414,-.15,.65]]);
      c.restore();farHand();
    }
    const neck=contour([[358,268],[387,258],[465,241],[492,241],[491,274],[481,300],[471,321],[452,350],[443,358],[416,332],[394,318],[374,298]]);
    shape(neck);light('face',()=>{c.fillStyle='#fffdf9';polyFill(c,neck);});
    paint('face',()=>{
      gradFill(neck,435,303,438,335,[[0,'#e9b38e'],[.36,'#f4c9a8'],[.59,'#fbe5d2'],[.82,'#fff5ec'],[1,'#fff9f2']]);
      blushInside8(c,neck,430.8,312.5,24,8.4,[[0,'rgba(204,148,114,.4)'],[1,'rgba(239,202,172,0)']]);
    });
    binding([[334,270],[349,261],[369,273],[393,303],[424,328],[452,355],[454,367],[443,378],[415,354],[380,329],[352,304]]);
    brocade([[345,266],[354,263],[369,275],[393,302],[423,327],[450,351],[447,363],[439,372],[418,353],[390,331],[366,313],[356,296]],
      [[367,292,.83,.73],[394,323,.69,.81],[422,345,.52,.72]]);
    binding([[491,225],[504,228],[512,240],[513,265],[512,290],[509,308],[504,327],[498,345],[493,356],[477,368],[458,384],[439,389],[428,375],[443,352],[466,308]]);
    brocade([[491,229],[500,229],[504,244],[503,267],[502,290],[498,313],[493,332],[488,346],[484,353],[457,371],[442,382],[430,372],[441,350],[454,326],[469,302],[481,275]],
      [[490,264,-1.12,.72],[482,298,-1.42,.88],[469,329,-1.0,1.0],[447,358,-.90,.87]]);
    // 两道红带夹一股编辫。辫股交错，扎线下面的发梢才散开。
    const hairBody=(knots)=>{
      const p=contour(knots);shape(p);ink(p);
      paint('face',()=>{c.fillStyle='#211810';polyFill(c,p);});
      return p;
    };
    const braidRibbon=(knots,axis,stops)=>{
      const p=contour(knots);shape(p);
      // Small coloured forms were registered to the key block of the braid.
      if(blk==='red'){
        const off=BLK[1].off;c.save();c.translate(-off[0]/(SC8*RP8K.k),-off[1]/(SC8*RP8K.k));fill('red',.94,p);c.restore();
      }
      if(blk==='a:cloth')gradFill(p,...axis,stops);
      if(line){c.save();c.globalAlpha=.65;KC(p,.74);c.restore();}
    };
    const tieColors=[[0,'#e09447'],[.12,'#f28646'],[.32,'#ed4633'],[.75,'#ee4933'],[1,'#c84432']];
    braidRibbon([[251.4,214.9],[262.2,214.1],[272.3,214.7],[280.9,213.7],[278,217.0],[267.0,217.5],[258.0,217.7],[255,220.0]],[255,215,266,219],tieColors);
    braidRibbon([[261.0,227.0],[270.6,222.7],[276.3,220.5],[282.7,219.4],[281.4,222.0],[273.3,225.4],[267.0,229.7],[265.4,230.5]],[263,227,278,221],tieColors);
    const tailHair=hairBody([[295.9,199.0],[299,198.8],[303.1,202.1],[302.0,207.2],[299.6,212.0],[295.9,215.7],[292.6,216.4],[293.6,213.3],[289.4,217.3],[287.8,217.1],[289.5,214],[284.7,217.8],[281,218.6],[285.5,213.9],[280,216.7],[284.5,210.6],[289.7,205.6]]);
    for(let j=0;j<10;j++){
      const u=j/9,end=[277.3+19.3*u,216.4+5.4*Math.sin(Math.PI*u)-.4*u];
      const tuft=[[296.7+6*u,201.2],[292.3+8.4*u,208.4],[282.5+15.6*u,215+.8*u],end];
      if(line)K(tuft,1.5,{ti:.06,to:.84,sw:.10});
      paint('face',()=>stroke(tuft,1.2,'#4d3b2c'));
    }
    const weave=hairBody([[300,193.5],[302.1,190.3],[305,189],[306.2,186.2],[309.3,185.6],[311.4,182.5],[315.3,182.0],[317.4,180.3],[321,179.7],[323.9,178.1],[327,178.2],[331.1,178.4],[332.2,183.9],[327.8,193.8],[322.6,192.9],[318.8,192.7],[316.4,193.5],[312.6,193.7],[309.4,195],[305.6,195.9],[302.6,195.3]]);
    const crosses=[
      [[303.1,191.7],[305.4,190.2],[308.8,191],[310.7,193.9]],
      [[306.2,191.7],[306.4,188.5],[308.5,186.1],[310.7,185.7]],
      [[310,190.1],[310.8,186.8],[312.3,184.2],[315.0,182.8]],
      [[313.2,191.3],[313.9,187.4],[315.6,184.0],[318.2,181.9]],
      [[316.5,184.9],[319.5,185.4],[322.2,187.4],[322.9,190]],
      [[318,189.4],[319.4,186.2],[322.8,182.7],[325.3,180.8]]
    ];
    if(line){c.save();path8(c,weave);c.clip();c.globalCompositeOperation='destination-out';c.globalAlpha=.56;
      for(const q of crosses)K(q,1.27,{ti:.21,to:.43,sw:.16});
      c.restore();
    }
    paint('face',()=>{c.save();path8(c,weave);c.clip();for(const q of crosses)stroke(q,1.55,'#6d5841');c.restore();});
    braidRibbon([[325.3,180.6],[327.7,177.7],[331.2,178.2],[334.4,177.4],[339.3,176.7],[337.5,183.4],[335.8,193.7],[335.7,201.6],[332,199.3],[327.2,196.8],[324.0,193.5]],[324.1,188.2,337,190],tieColors);
    braidRibbon([[299.6,192.8],[303.5,195.3],[306,195.9],[305.2,198.3],[303,201.9],[300,201.4],[296.2,199.9],[296.4,197.8]],[298,195,304.5,201.5],tieColors);
    if(blk==='a:cloth'){
      stroke([[297.7,196.8],[300,198.5],[302.3,199.1],[304.6,199.7]],1.3,'#edac58');
      stroke([[327.1,179.0],[325.0,182.7],[324.1,188.7],[324.2,193.7]],.93,'#ed9d51');
      stroke([[252.7,215.4],[254.7,217.7],[256.3,219]],1.1,'#edb351');
      stroke([[261.9,226.8],[264.3,229.2],[265.7,229.2]],1.2,'#edbb55');
    }
    // 两耳各自起形。簪花侧的耳根藏在颊后。
    // Opaque white was brushed over the registered blocks at the jaw and earlobes.
    // Without this reserve a narrow displaced blue strip crosses into the child's skin.
    const reserveSkin=pts=>{
      if(blk!=='portrait-white')return;
      c.save();c.fillStyle=tonal8(c,[0,224,0,244],[[0,'rgba(255,254,250,0)'],[1,'#fffefa']]);
      polyFill(c,pts);c.restore();
    };
    const farEar=contour([[488,216],[490,210],[494,207],[498,206.7],[502,208.6],[505,214],[505.8,221],[508,227],[509.5,232],[509.1,240],[510.8,244.6],[509.1,251],[509.8,255.8],[507.9,260.5],[503.7,263],[498.2,263.5],[493,261],[491.4,250]]);
    shape(farEar);reserveSkin(farEar);light('face',()=>{c.fillStyle='#fff6e7';polyFill(c,farEar);});
    paint('face',()=>{
      gradFill(farEar,496,211,508,262,[[0,'#ffdfbc'],[.32,'#ffcb9e'],[.73,'#f9bd91'],[1,'#f6b18d']]);
      blushInside8(c,farEar,497.8,235.7,10.2,16.5,[[0,'rgba(189,112,77,.46)'],[.55,'rgba(226,146,101,.26)'],[1,'rgba(239,168,125,0)']]);
    });
    const earRim=(points,w,alpha=.72)=>{if(line){c.save();c.globalAlpha=alpha;K(points,w,{ti:.17,to:.33,sw:.11});c.restore();}};
    earRim([[488.8,214.6],[492.5,209.7],[497,207.1],[501.2,208.1],[504.1,212.1],[505.3,218.7],[505.8,222.5],[508.5,228.4],[509.7,235.6],[508.8,240.8],[510.3,245.5],[508.9,250.2],[509.8,255.9],[508,260.1],[504.6,262.7],[498.5,263.8],[494,262.3]],1.75);
    earRim([[495.1,225.9],[493.2,222.5],[493.9,219.4],[496.8,217.2],[499.8,219],[500.8,222.1],[499.8,225.6],[501.8,229.6],[502.5,234.2],[500.9,239.4],[498.1,242.5],[497,247.1]],1.72);
    earRim([[493.1,227.4],[496.5,230.4],[497.5,233.3],[497.8,237.1],[495.8,238],[494.9,235.1],[494.8,231.5],[493.1,228]],1.45);

    const crown=[[344,238.7],[340.5,229],[337.6,216.1],[336.6,202.3],[337.8,188.4],[341.8,176.3],[347.7,165.8],[357.2,155.1],[369,146.5],[383.8,139.2],[399.1,134.3],[414.8,131.4],[429.8,131.1],[445.0,132.1],[458.6,135.4],[471.6,140.2],[483.2,148.8],[491.8,160.9],[499.6,180],[502.8,193],[501,207.4]];
    const cheek=[[491.6,214],[491.3,224.3],[493.6,231.1],[495.5,240.8],[496.2,251.8],[495.3,262.1],[491.9,273.2],[487,282.0],[481.3,289.9],[474.3,296.7],[468.2,300.6],[462.5,303.8],[458.0,305.3],[452.1,310.0],[444.8,313.1],[437.0,314.9],[429.6,315.1],[422,314.0],[415.1,311.7],[410.6,308.6],[406.9,308.3],[399.3,306.6],[390.7,302.9],[382.9,298.1],[376.3,291.8],[370.2,283.9],[365.8,276.2],[362.6,267.6],[359.1,257.3],[356.4,248.1],[352.9,243],[349.1,240.3]];
    const face=contour(crown.concat(cheek));
    shape(face);reserveSkin(face);
    light('face',()=>{c.fillStyle='#fffefa';polyFill(c,face);});
    paint('face',()=>{
      c.save();path8(c,face);c.clip();c.drawImage(portraitWash8(),334,127,169,193);c.restore();
    });
    earRim(crown,1.48,.76);
    earRim([[494.1,229],[495.6,234.7],[496.7,243.1],[497.0,251.4],[496.3,259.2],[494.8,265.8]],1.16,.70);
    earRim(cheek.slice(4,16),1.32,.66);
    earRim(cheek.slice(14,24),1.12,.67);
    earRim(cheek.slice(22,34),1.43,.73);
    // A crooked helix and a soft hanging lobe, connected to the cheek by open ink.
    const nearEar=contour([[360.5,245.8],[357.9,241.1],[352.4,238.9],[347.8,238.4],[344.1,239.8],[342.9,242.8],[343.2,248],[345.1,253.6],[347.5,258.6],[350.2,263.5],[351.6,269.7],[353.8,273.4],[357,276],[357.6,281.6],[359.1,285.1],[362.7,286.6],[368.3,285.7],[372.0,283.2],[369.8,278.5],[366.0,268.3],[361.6,254.5]]);
    shape(nearEar);reserveSkin(nearEar);light('face',()=>{c.fillStyle='#fff7eb';polyFill(c,nearEar);});
    paint('face',()=>{
      gradFill(nearEar,348,241,367.6,285.5,[[0,'#ffe2bf'],[.27,'#ffd0a7'],[.58,'#fac99f'],[.87,'#f8b98c'],[1,'#f1a478']]);
      blushInside8(c,nearEar,356.4,254,10.5,15.3,[[0,'rgba(201,135,91,.5)'],[.63,'rgba(233,165,113,.20)'],[1,'rgba(235,171,123,0)']]);
    });
    earRim([[359.7,242.5],[354.7,239.7],[349.3,238.6],[345.8,239.1],[343.5,241.4],[342.9,245.7],[344.3,251.5],[347.4,257.6],[350.2,263.4],[351.7,269.9],[353.8,273.1],[356.9,276.2],[357.8,282.6],[359.5,285.4],[363.5,286.5],[368.3,285.6],[371.7,283.3]],1.6);
    earRim([[358.8,254.2],[357.3,250.7],[354.9,248.2],[351.5,247.5],[349.5,249.2],[350.0,253.0],[353.5,258.2],[355.7,261.8],[359,265.6],[364.2,269.1],[367.6,270.9]],1.74);
    earRim([[353.8,251.1],[356.2,250],[358.0,252.4],[357.7,255.3],[356.1,257.6],[357.0,260.6],[360.3,264],[363.6,266.5]],1.27);
    earRim([[359.1,254.1],[361.9,258.1],[363.7,264.6],[367.1,270.9],[369.3,276.4]],1.26);
    const fringe=contour([[378.2,172.3],[378.3,169.2],[380.4,163.1],[384.2,158.4],[392.3,154.3],[403.3,151.5],[415.3,150.4],[426.0,150.6],[433.3,152.4],[438.0,155.6],[441.8,161.3],[440.5,160.0],[436,158.1],[430.8,158.5],[423.1,160.9],[410.4,163.2],[398.4,165.1],[388.7,167.3],[380.2,171.5]]);
    const nearTemple=contour([[337.0,199.4],[338.0,187.9],[342.2,174.9],[349.4,163],[354.8,157.1],[352.1,162.8],[348.8,169.9],[346,179],[343.1,189.4],[340.2,197.7],[338.4,204.6]]);
    const farTemple=contour([[468.6,140.5],[475.3,143.3],[481.6,149.1],[489.8,157.6],[497.3,170.8],[502.3,187.6],[503.1,196.7],[500.3,194.8],[495.4,188.4],[488.8,178.4],[481.5,165.9],[475.6,156.5],[471.8,148.2]]);
    for(const lock of [nearTemple,farTemple,fringe]){
      shape(lock);ink(lock);
      // A dark painted bed still shows through the cut edges of the black block.
      paint('face',()=>{c.fillStyle='#221811';polyFill(c,lock);});
    }
    if(line||pg==='face'){
      c.save();
      if(!line)c.fillStyle='#302118';
      const hairInk=(q,w,o)=>kline(c,q,w,o);
      const hair=rng(8263);
      for(let j=0;j<25;j++){
        const u=j/24,x=377.6+65.4*u,edge=178.1-11.4*u+1.2*Math.sin(Math.PI*u),swing=-1.6+4.5*u;
        hairInk([[x-swing*1.2+.8,edge-10.6],[x-swing*.6,edge-6.1],[x+swing*.20,edge-2.9],[x+swing,edge-.7+1.4*hair()]],2.12+.61*hair(),{ti:.05,to:.73,sw:.08});
      }
      // Ink travels from the thick temple into the shaved area in short, curved hairs.
      const temples=[
        {edge:[[354.1,158.3],[347.9,168.2],[344.3,178.4],[341.3,188.4],[339.6,198.8],[339.6,207.5]],side:1,count:25},
        {edge:[[470.7,141.7],[472.3,149.8],[476.6,161.3],[483.0,172.1],[490.7,184.3],[498.0,196.4],[500.1,201.6]],side:-1,count:31}
      ];
      for(const {edge,side,count} of temples){
        const p=curvePts(edge,count);
        for(let j=0;j<p.length;j++){
          const [x,y]=p[j],t=j/(p.length-1),s=Math.sin(t*Math.PI),d=1.4+s*(7.4+2.7*hair());
          const tipY=y+(side<0?1.1:-2.1)+(side<0?7.3:5.9)*t+(hair()-.5)*1.8;
          hairInk([[x,y],[x+side*d*.48,y+.35],[x+side*d*.80,(y+tipY)/2],[x+side*d,tipY]],1.20+.46*hair(),{ti:.06,to:.65,sw:.11});
        }
      }
      c.restore();
    }
    // 鼻头以粉地留形，只在鼻梁转面和鼻翼下边落薄赭。
    const leftWing=[[416.6,260.7],[414.7,261.5],[413.1,263.8],[413.1,266.9],[414.1,269.5],[416.4,271.7],[419.3,272.35],[422.5,272],[425.2,271.7],[428,272.4],[430,272.7]];
    const rightWing=[[432.5,272.4],[435.2,271.5],[437.4,269.8],[440.1,268.5],[443.6,268.3],[447.25,267.65],[449.65,265.5],[450.8,262.55],[450.75,260],[448.9,257.7],[446.6,255.9],[444.6,255.2]];
    const philtrum=[[430.3,272.7],[431.2,276.3],[432.5,278.7],[433.9,279.4],[434.5,277.5],[434.2,274],[434.4,272]];
    paint('face',()=>{
      // 鼻翼迎光处以铅粉衬出。淡粉到眉心自行退去，鼻下返出一点杏色。
      // 胭脂在眼梢上方转成杏黄，眼尾落在这片水色里。
      for(const [cx,cy,rx,ry,tilt] of [[373.1,238.7,18.5,7.4,.18],[473.6,224.3,13.5,6.7,-.42]]){
        c.save();c.translate(cx,cy);c.rotate(tilt);
        blush8(c,0,0,rx,ry,[[0,'rgba(248,167,112,.77)'],[.43,'rgba(250,184,133,.70)'],[.72,'rgba(252,197,152,.46)'],[1,'rgba(253,211,174,0)']]);c.restore();
      }
      const bulb=Pth8('M414.7 261.4 C421.2 255.9 420.4 249 421.7 245.4 Q427.6 241.1 434.9 246.8 Q437.3 252.5 445.3 255.4 C453.8 257.5 452.9 267.4 444.3 268.3 Q440.2 268.5 437.5 269.9 Q433.3 274.1 426.2 272.0 Q421 272.1 418.7 272.4 C413.5 272.4 410.9 266.4 414.7 261.4Z');
      blush8(c,446.2,269.9,9.8,4.8,[[0,'rgba(246,160,103,.59)'],[.51,'rgba(248,178,128,.36)'],[1,'rgba(251,192,147,0)']]);
      blush8(c,417.8,274.1,10,3.9,[[0,'rgba(245,174,122,.49)'],[1,'rgba(250,188,149,0)']]);
      c.save();c.clip(bulb);
      blush8(c,416.9,266.1,10.6,7.0,[[0,'rgba(251,225,222,.82)'],[.51,'rgba(253,227,219,.67)'],[1,'rgba(255,228,216,0)']]);
      blush8(c,447.1,262.1,9.7,7.5,[[0,'rgba(255,242,240,.93)'],[.59,'rgba(255,232,223,.8)'],[1,'rgba(255,230,215,0)']]);
      c.restore();
      for(const [side,width] of [
        [[[400.1,219.5],[406.1,223.2],[413,229.2],[418.2,236.4],[420.7,243.6],[421,248.9],[419.7,253.6]],2.25],
        [[[445.5,213.9],[441.3,218.6],[436.4,226.7],[433.6,234.1],[433.7,240.9],[435.2,246.4],[437.8,250]],2.65]
      ]){
        stroke(side,width*2.5,'rgba(231,159,93,.16)');
        stroke(side,width*.83,'rgba(189,119,63,.35)');
        stroke(side.slice(3),width*.57,'rgba(141,82,45,.67)');
      }
      stroke(leftWing,1.84,'rgba(171,99,67,.67)');
      stroke(rightWing,1.75,'rgba(163,91,54,.71)');
      stroke(leftWing.slice(0,6),1.15,'rgba(134,71,49,.76)');
      stroke(rightWing.slice(2,8),1.18,'rgba(148,84,50,.63)');
      stroke([[426,272],[429.2,272.6],[432,272.65],[435.3,271.5],[437.4,269.8]],1.48,'rgba(167,97,59,.80)');
      stroke(philtrum,1.58,'rgba(164,99,61,.68)');
      blush8(c,424,270.3,4.1,5.2,[[0,'rgba(226,148,91,.69)'],[1,'rgba(239,165,107,0)']]);
      blush8(c,442.1,266.5,4.6,5.6,[[0,'rgba(237,151,89,.65)'],[1,'rgba(245,175,118,0)']]);
    });
    if(line){
      c.save();c.globalAlpha=.36;
      K(leftWing,1.04,{ti:.13,to:.32,sw:.11});
      K(rightWing,1.00,{ti:.2,to:.19,sw:.13});
      K(philtrum,.78,{ti:.20,to:.45,sw:.09});c.restore();
    }
    for(const [x,y,r] of [[425.5,207.75,3.2],[427.4,216.52,2.85]])dot('red',x,y,r,.94);
    // 发髻在鬓边压住簪花的梗和红绦。上髻略扁，下髻偏心向右，两髻的髻心各自收拢。
    const hairKnot=(outline,strokes)=>{
      const p=Pth8(outline);clearPetal(p);
      if(line){c.save();c.fill(p);c.restore();}
      if(blk==='a:cloth'){c.save();c.fillStyle='#15110e';c.fill(p);c.restore();}
      if(line){
        c.save();c.clip(p);c.globalCompositeOperation='destination-out';
        for(const [d,w,alpha] of strokes){c.globalAlpha=alpha;c.lineWidth=w;c.stroke(Pth8(d));}
        c.restore();
      }
      if(blk==='a:cloth'){
        c.save();c.clip(p);
        for(const [d,w] of strokes){c.strokeStyle='#594631';c.lineWidth=w*1.28;c.stroke(Pth8(d));}
        c.restore();
      }
      petalInk(p,1.05,.9);
    };
    hairKnot('M480 162 C482 161 496 156 506 158 C516 158 526 163 531 169 C538 176 535 185 529 190 C524 194 516 195 510 193.5 C495 192 485 180 480 162Z',[
      ['M494 170 C493 177 499 186 507 189',.8,.6],['M496 168 C495 176 500 183 506 185',.65,.48],
      ['M500 166 C498 175 504 183 509 185',.65,.40],['M516 192 C525 191.6 531 186 532 181',.65,.30],
      ['M491 172 C491 181 498 190 509 191.1',1.05,.82],['M493 170 C491.9 178.3 498 186.5 503.5 188.8',.65,.64]
    ]);
    const knotBand=Pth8('M479.8 159 C489 163.8 503.5 161 510.4 153.6 L515.5 160 C510 167 499 173 489.8 175Z');
    clearPetal(knotBand);
    if(blk==='red')c.fill(knotBand);
    if(blk==='a:cloth'){
      c.save();c.clip(knotBand);c.fillStyle=tonal8(c,[487,168,512,159],[[0,'#d44d37'],[.55,'#eb5e43'],[1,'#d84231']]);c.fill(knotBand);
      c.lineWidth=1.25;c.strokeStyle='#d8ae63';c.stroke(Pth8('M485 169 Q497 174 514 158.4'));c.restore();
    }
    petalInk(knotBand,.85);
    // 簪花斜向观者。叶在背后，三层瓣围着侧开的浅黄花心。
    const hairLeaf=(outline,axis,veins)=>{
      const p=Pth8(outline);clearPetal(p);
      if(blk==='yellow'||blk==='green'){
        c.save();const x=(axis[0]+axis[2])*.5,y=(axis[1]+axis[3])*.5;
        c.translate(x,y);c.scale(.44,.36);c.translate(-x,-y);
        c.globalAlpha=blk==='yellow'?.61:.32;c.fill(p);c.restore();
      }
      if(blk==='a:lotus'){
        c.save();c.clip(p);c.fillStyle=tonal8(c,axis,[[0,'#af8d40'],[.28,'#b0a361'],[.58,'#778455'],[1,'#956e36']]);c.fill(p);
        const speck=rng(Math.round(axis[0]*11+axis[1]));
        for(let i=0;i<265;i++){
          const x=axis[0]+(speck()-.51)*48,y=axis[1]+(speck()-.48)*40,w=.18+.62*speck();
          c.fillStyle=i%3?'rgba(80,75,44,.36)':'rgba(220,188,99,.47)';
          c.beginPath();c.ellipse(x,y,w,w*.56,.43,0,7);c.fill();
        }
        for(const d of veins){
          c.strokeStyle='rgba(84,88,44,.91)';c.lineWidth=1.0;c.stroke(Pth8(d));
          c.save();c.translate(0,-.65);c.strokeStyle='rgba(200,179,97,.7)';c.lineWidth=.65;c.stroke(Pth8(d));c.restore();
        }
        c.restore();
      }
      petalInk(p,1,.74);
    };
    hairLeaf('M520.2 131.9 C517.8 130.8 516.4 130.5 515.7 127.2 Q512.8 121.7 517.5 119.3 Q518.8 118.4 521.1 119.7 C525.4 118.3 527.4 121.3 528 123.7 C524 124.6 521.2 128.2 520.2 131.9Z',
      [517,119,525,131],['M516 120 C521 121 523 124 525 128','M517.6 123.1 L521.5 125.3 M521.8 120.3 L523 124.2 M516.2 127.3 L521.1 128.3']);
    hairLeaf('M552.2 141.4 C555.5 139.1 559.3 140.9 561.1 142.2 C565.1 142.6 566.3 147.3 566.9 149.4 Q569 151.7 565.6 153.7 Q562.1 154.6 560.2 156.9 C556.6 156.5 553.1 152 551.8 149.8Z',
      [562,139.8,556,155],['M551.8 145.9 C557.3 143 562.9 145.6 566.4 150.6','M558.1 143.3 L562.3 144.5 M559.4 146 L563.5 150.2 M555.9 146.8 L560.5 152.5 M554.4 149 L558 152.9']);
    hairLeaf('M538.8 163.6 C543.6 162.8 547.1 160.8 551.8 162 C556.6 162.1 558.2 166.6 557.7 168.1 Q560.2 173.6 554.8 174.9 C549.5 176.1 544.8 175.8 540.5 173.3 Q537.5 171.4 537.9 168.9Z',
      [552,162,547,176],['M538 172 C544.5 168 551.3 170.8 556.6 173','M540 166.4 L546.4 166.7 M543.6 169.5 L546.4 173.2 M548.8 169.7 L553.4 166.3']);
    const rosePetal=(outline,root,tip)=>{
      const lightColor='#fff1e7';
      return bloomContour(outline,[...root,...tip],[[0,'#c96552'],[.25,'#e47c6a'],[.52,'#f1a195'],[.80,lightColor],[1,'#fcf1e9']],1.05);
    };
    rosePetal('M522 148.9 C519 151.5 515.4 154.2 514.7 158 Q511.4 160.1 507.2 157.7 L505.8 155.1 Q504.2 154.7 503.8 151.1 Q507 152.7 509.3 150.6 Q512.3 147.8 514.2 146.2Z',[520.7,147.1],[507.6,156.4]);
    rosePetal('M527.1 149.9 C531.8 150.2 540 156 543.7 163.7 Q544.3 165.6 541.9 167.6 C544.2 169.8 540.5 171.1 538.2 170.6 C533.8 170.7 528.7 168.3 525.8 165.7 C522.7 163.2 521.6 158.5 522.7 152.5Z',[526.8,151],[534.4,167.9]);
    rosePetal('M522.2 148.4 C522.6 153.9 524.6 157 523.5 162.3 Q522.4 164.4 521 162.4 Q520 162 519.6 159.7 C519.4 155.3 520.4 152.3 520.3 150.3Z',[522.2,150.3],[521.4,161.7]);
    rosePetal('M529.4 150.2 C536 147.2 549.5 146.9 554.5 150.9 Q559 152.8 558.3 156.6 Q556.7 158.7 557.9 159.8 Q560.3 162.4 555 162.1 Q553.5 161.4 551.6 162.4 C546 163.9 542.6 161.8 540.2 159.7 C535.5 156 532.4 155.3 529.4 150.2Z',[532.5,150.6],[552,161.7]);
    rosePetal('M518.4 151.6 C514 153.7 509.2 149.1 506.1 150.1 Q503.5 150.1 503.4 147.1 Q503.3 145.5 501.8 142.8 C500 138.2 503 130.9 507.3 131 C511.8 130.1 515.4 134.1 518.8 134.2Z',[520.4,147.7],[503.3,134.8]);
    rosePetal('M533.5 125.6 Q536.4 126.1 539.3 124.7 C542.2 124.7 544.3 127.3 544.2 129.9 Q546.3 131.3 543.2 135.6 L537.2 138.5 L531.7 132.3Z',[536.1,135.1],[541.2,126.2]);
    rosePetal('M542.8 134.2 C545.1 130.6 547.3 132.4 548.9 132.8 Q551.7 132.6 552.6 134 Q553.7 135.1 551.6 137.1 Q553.2 138.9 550.8 139.4 L544.3 141.2Z',[544,139.5],[550,132.8]);
    const flowerGold=Pth8('M529.2 136.6 Q532 133.1 533.9 131.6 Q535.6 127.8 537.4 130 Q539.1 128.6 540.1 131 Q542.7 131.3 541 134.4 Q543.2 136.8 544.3 136.2 Q545 138.1 541.1 139.6 Q538.9 141.8 536.7 141.2 Q533.1 143.7 530.3 140.1 Q528.3 140.1 529.2 136.6Z');
    clearPetal(flowerGold);
    if(blk==='yellow')c.fill(flowerGold);
    if(blk==='a:lotus'){
      c.save();c.clip(flowerGold);c.fillStyle=tonal8(c,[530,141,539,131],[[0,'#eb9339'],[.45,'#ffcd48'],[1,'#e8a04c']]);c.fill(flowerGold);
      for(const [x,y,r,col] of [[531,138,.92,'#fee775'],[535,136,1,'#ffe67a'],[539,136.3,.75,'#fff09a'],[538.7,132.5,1.2,'#dd9154'],[534.1,139.4,.8,'#d89542']]){
        c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();
      }
      c.restore();
    }
    petalInk(flowerGold,.85);
    if(blk==='a:lotus'){
      c.save();c.clip(flowerGold);
      for(const [x,y,w,a] of [[533.7,132.4,1.43,.77],[537.1,131.2,1.61,.92],[542.1,136.1,1.31,.89],[540.1,138.8,1.26,.62],[533.5,140.4,1.3,.70]]){
        c.fillStyle='rgba(208,112,58,'+a+')';c.beginPath();c.ellipse(x,y,w,.71,.58,0,7);c.fill();
      }
      c.restore();
    }
    rosePetal('M519.7 142.6 C518.3 138.9 519.4 132.3 521.4 129.4 C523.6 125 527.4 123 531 124.7 C534.4 125.9 535.2 128.5 533.4 131.7 Q531.7 133.7 529.7 134.7 Q529.2 136.3 530 138.6 C526.7 139.6 525 143.7 520.9 143.9Z',[519.5,141.5],[530,128]);
    rosePetal('M536.8 142.3 Q539 138.1 542.3 139 Q544.8 139.7 546.1 139.6 C550.1 137.9 553.2 139.2 553.8 142.8 C555.2 145 552 146.2 551.6 147.7 Q552.5 150.8 549.5 151.5 C545 153.3 541.1 152.3 538 150.4 C535.5 149 534.6 145.7 536.8 142.3Z',[540.1,151.2],[548.4,141.8]);
    rosePetal('M520.1 143.7 Q522.3 142.1 524.3 141.8 Q526.4 139.1 529.3 140.1 C532.4 140.9 533.8 142.2 535.5 143.8 C539.8 146.4 540.2 148.8 537 150.3 Q533.4 151.9 529.7 151.3 Q526.1 151.2 524.6 152 C521 152.8 517.9 148.6 518.7 145.6Z',[523.7,151.6],[530.2,140.8]);
    if(line){K([[511,146.4],[514,146.8],[517.6,146.7]],.79);K([[526,152.8],[529.4,154.6],[532.1,155]],.8);}
    hairKnot('M472 148 C472.9 139 480.4 133.3 488.9 133.2 C499 132.4 507.4 136.9 510 145.8 C512.2 154.4 507.7 160.9 500.5 164.8 C491.7 168.9 482.1 166.7 477 162.8 C472 159.1 470.4 154.2 472 148Z',[
      ['M481 136 C474 141 471.3 151.5 476.2 158.1 C479 162.4 483.8 164.3 489.4 164.7',.8,.7],
      ['M482 136.5 C475.3 142 474 151.6 477.8 157.7',.65,.41],
      ['M480.8 160.3 C486.1 165 499.2 163.7 504.6 158.8',.72,.5],['M494.2 165.3 C501.4 163.7 506.6 160.4 508 155.7',.8,.50]
    ]);

  }else{
    cloth([[509,235],[521,236],[537,239],[552,245],[567,257],[578,271],[589,292],[600,309],[613,322],[625,333],[633,346],[635,362],[639,375],[645,389],[645,401],[639,423],[633,428],[619,418],[597,409],[575,399],[554,389],[538,393],[524,393],[516,385],[511,378],[503,370],[496,359],[492,356],[497,344],[502,329],[508,309],[512,286],[512,263]],
      [[[[513,257],[517,287],[514,314],[506,340],[505,351]],12],[[[505,357],[520,344],[536,336],[554,318],[567,315]],12],[[[564,278],[573,293],[595,310],[606,315]],8],[[[566,330],[589,328],[610,335],[625,348],[633,366]],11],[[[504,354],[503,365],[508,377]],7]],[542,265,617,392]);
    // 斜着包住前臂的滚边，袖口呈一前一后的椭弧。
    binding([[512,379],[519,372],[526,367],[540,362],[552,356],[561,353.7],[574,354.8],[590,356.7],[606,360.2],[616,365.4],[625,379],[633,396],[640,421],[642,429],[632,426],[619,414],[600,401],[576,393],[552,384],[537,385],[524,392],[519,389],[513,384]]);
    brocade([[523,386],[527,376],[540,370.7],[551,366],[560,363.1],[576,363.8],[591,365.4],[606,368.7],[615,379],[624,394],[631,413],[641,431],[627,426],[615,417],[602,407],[584,399],[568,392],[563,392],[553,397],[546,402],[541,408],[538,410],[533,407],[529,405],[525,401],[523,397],[521,391]],
      [[529,390,-.92,.71],[544,376,-.40,.78],[563,371,.14,.78],[582,378,.29,.86],[602,382,.43,.86],[620,399,.81,.76],[631,414,1.1,.65]]);
    // 袖里只在腕的两侧露白，缝在蓝袖的弧边上。
    for(const hem of [
      [[538,409],[546,401],[559,394],[565.8,392],[559.4,398],[549,411],[544.1,417],[541.6,416],[538,413]],
      [[612,416],[620,418],[630,426],[634,430],[627,428],[617,426],[613,423]]
    ]){
      const p=contour(hem);shape(p);
      light('cloth',()=>{c.fillStyle='rgba(255,252,241,.92)';polyFill(c,p);});
      paint('cloth',()=>gradFill(p,542,395,546,407,[[0,'rgba(121,123,128,.28)'],[.5,'rgba(155,160,164,.07)'],[1,'rgba(183,165,137,.06)']]));
      KC(p,1.05);
    }
    // 花托旁的弯梗是同一根圆茎。靠上的黄绿受光面沿弧转过去，到了掌心下面色才暗下来。
    {
      const knots=[
        [439,513.1],[447.4,517.1],[456.2,520.1],[466.4,523.7],[475.5,525.4],
        [483.4,525.8],[491,524.4],[497.8,520.7],[504.5,514.6],[510.7,505.6],
        [515.7,494.3],[520,481.6],[523.6,468.6],[528.0,457.4],[533.4,447.4],
        [540.1,440.9],[548.9,435.6],[556.8,429.1],[569.2,421.7],[583.7,417.8],
        [597.4,416.8],[610.7,417.4],[624.3,418.5],[638.0,419.9],[652.7,422.1],[663.5,424.0]
      ];
      const widths=[5.5,5.6,5.6,5.5,5.2,5.35,5.25,5.4,5.5,5.65,5.4,5.4,5.25,5.35,5.3,5.0,4.9,4.9,4.9,5,5,5.05,5.1,5.1,4.95,4.6];
      const axis=curvePts(knots,(knots.length-1)*8+1);
      const stations=[];let arc=0;
      for(let i=0;i<axis.length;i++){
        const point=axis[i],prev=axis[Math.max(0,i-1)],next=axis[Math.min(i+1,axis.length-1)];
        const dx=next[0]-prev[0],dy=next[1]-prev[1],ln=Math.hypot(dx,dy);
        if(i)arc+=Math.hypot(point[0]-prev[0],point[1]-prev[1]);
        const j=Math.min(knots.length-2,Math.floor(i/8));
        const width=lerp(widths[j],widths[j+1],Math.min(1,i/8-j));
        stations.push({x:point[0],y:point[1],tx:dx/ln,ty:dy/ln,w:width,arc});
      }
      const at=(s,v,along=0)=>[s.x+along*s.tx-v*s.w*s.ty,s.y+along*s.ty+v*s.w*s.tx];
      const atEnd=stations[stations.length-1],cap=[];
      for(let i=1;i<14;i++){const angle=i*Math.PI/14;cap.push(at(atEnd,-Math.cos(angle),2.8*Math.sin(angle)));}
      const edgeA=stations.map(s=>at(s,-1)),edgeB=stations.map(s=>at(s,1));
      const stalk=edgeA.concat(cap,edgeB.slice().reverse());
      shape(stalk);
      const stalkBlock=BLK.find(b=>b.k===blk);
      if(stalkBlock&&(blk==='green'||blk==='yellow')){
        // The narrow stalk was registered carefully: a residual ink fringe is smaller than a prickle.
        c.save();c.translate(-.89*stalkBlock.off[0]/(SC8*RP8K.k),-.89*stalkBlock.off[1]/(SC8*RP8K.k));
        fill('green',.77,stalk);fill('yellow',.44,stalk);c.restore();
      }
      paint('cloth',()=>{c.fillStyle='rgba(108,112,67,.49)';polyFill(c,stalk);});
      // A narrow shadow and the lifted blue-green point of each small prickle are offset in the same light.
      const teeth=[];
      for(const [row,v,phase] of [[0,-.87,.5],[1,-.47,2.25],[2,.04,.15],[3,.51,2.50],[4,.90,.72]]){
        const r=rng(8024+223*row);let i=1;
        for(let distance=phase;distance<arc;distance+=4.65+r()*1.10){
          while(i<stations.length-1&&stations[i].arc<distance)i++;
          const a=stations[i-1],b=stations[i],f=(distance-a.arc)/(b.arc-a.arc);
          const side=v+(r()-.5)*.115;
          const start=at(a,side),stop=at(b,side);
          const x=lerp(start[0],stop[0],f),y=lerp(start[1],stop[1],f);
          teeth.push({x,y,v:side,ang:Math.atan2(b.ty,b.tx),size:.76+r()*.38,lift:r(),rim:row===0||row===4});
        }
      }
      if(blk==='a:lotus'){
        c.save();path8(c,stalk);c.clip();c.fillStyle='#626741';polyFill(c,stalk);
        // Follow the bend rather than shading the whole stalk with a single straight gradient.
        const bands=[
          [-1,[185,147,91]],[-.82,[178,157,104]],[-.52,[159,151,100]],[-.18,[136,138,93]],
          [.12,[119,129,86]],[.55,[90,107,70]],[.84,[84,97,61]],[1,[105,102,64]]
        ];
        const shade=(v)=>{
          let i=1;while(i<bands.length-1&&v>bands[i][0])i++;
          const a=bands[i-1],b=bands[i],f=(v-a[0])/(b[0]-a[0]);
          return a[1].map((b0,j)=>Math.round(lerp(b0,b[1][j],f)));
        };
        for(let j=0;j<40;j++){
          const v=-1+j/20,rv=v+.089;
          const pts=stations.map(s=>at(s,v)).concat(stations.slice().reverse().map(s=>at(s,rv)));
          c.fillStyle='rgb('+shade(v+.025).join(',')+')';polyFill(c,pts);
        }
        const darkenAt=(x,y,rx,ry,stops)=>blush8(c,x,y,rx,ry,stops);
        darkenAt(450.3,517.7,15.5,13,[[0,'rgba(38,60,39,.73)'],[.52,'rgba(51,69,43,.42)'],[1,'rgba(69,80,46,0)']]);
        darkenAt(486.8,514.8,45,34,[[0,'rgba(229,180,109,.22)'],[.60,'rgba(217,174,107,.14)'],[1,'rgba(217,174,107,0)']]);
        darkenAt(549,438,16,15,[[0,'rgba(51,68,45,.53)'],[1,'rgba(51,68,45,0)']]);
        darkenAt(615,417,13,9,[[0,'rgba(64,71,45,.38)'],[1,'rgba(64,71,45,0)']]);
        darkenAt(644.4,421.5,51,22,[[0,'rgba(50,68,45,.28)'],[.7,'rgba(53,72,48,.16)'],[1,'rgba(53,72,48,0)']]);
        c.save();c.translate(atEnd.x,atEnd.y);c.rotate(Math.atan2(atEnd.ty,atEnd.tx));
        const capWash=c.createLinearGradient(0,-4.6,0,4.6);
        for(const [t,col] of [[0,'#baa676'],[.27,'#a0a071'],[.58,'#7c875d'],[1,'#535a36']])capWash.addColorStop(t,col);
        c.fillStyle=capWash;c.beginPath();c.ellipse(-.2,0,2.95,4.60,0,-Math.PI/2,Math.PI/2);c.fill();c.restore();c.restore();
        const fleck=(x,y,rx,ry,ang,tint)=>{c.fillStyle=tint;c.beginPath();c.ellipse(x,y,rx,ry,ang,0,2*Math.PI);c.fill();};
        for(const d of teeth){
          const {x,y,size,ang,v,lift,rim}=d;
          const tx=Math.cos(ang),ty=Math.sin(ang),normX=-ty,normY=tx;
          const xShade=x+.28*tx+.34*normX,yShade=y+.28*ty+.34*normY;
          const xLight=x-.35*tx-.74*normX,yLight=y-.35*ty-.74*normY;
          const small=rim?.83:1;
          fleck(xShade,yShade,1.01*size*small,.96*size,ang,'rgba(52,61,36,.92)');
          fleck(x+.03*tx,y+.03*ty,.83*size*small,.78*size,ang,'rgba(65,78,44,.84)');
          if(v<-.68){
            fleck(xLight,yLight,.81*size,.69*size,ang,'rgba(225,192,126,.85)');
          }else{
            fleck(xLight,yLight,.84*size,.76*size,ang,'rgba(136,196,164,.99)');
            if(lift>.27)fleck(xLight-.17*normX,yLight-.17*normY,.43*size,.39*size,ang,'rgba(176,214,180,.94)');
          }
        }
      }
      if(line){
        c.save();c.globalAlpha=.40;K(edgeA,.52,{ti:.03,to:.08,n:95,sw:.08});
        c.globalAlpha=.56;K(edgeB,.61,{ti:.07,to:.09,n:97,sw:.06});
        c.globalAlpha=.45;K([edgeA[edgeA.length-1],...cap,edgeB[edgeB.length-1]],.51,{sw:.05});
        c.globalAlpha=.30;
        for(const {x,y,rim,size} of teeth){c.beginPath();c.ellipse(x+.29,y+.27,(rim?.4:.45)*size,.48*size,0,0,2*Math.PI);c.fill();}
        c.restore();
      }
    }
    // 斜侧的花房只在两片立瓣的空隙露出，前排花瓣一一遮住后面的莲子与蕊脚。
    const foldedLotus=(d,tip,root,rolled=false,baseShade=0,washes=[])=>{
      const colors=rolled?
        [[0,'#d66d5b'],[.20,'#ef9280'],[.58,'#f5b5a4'],[1,'#de9b73']]:
        [[0,'#e67f6b'],[.14,'#ee9986'],[.33,'#f4b1a3'],[.53,'#fae8dd'],[.67,'#f0e4cd'],[.84,'#e5d0a5'],[1,baseShade?'#b7a06f':'#d3ba86']];
      const p=bloomContour(d,[...tip,...root],colors,rolled?.91:1.2);
      if(blk==='a:lotus'&&washes.length){
        c.save();c.clip(p);
        for(const [x,y,rx,ry,tone] of washes){
          blush8(c,x,y,rx,ry,[[0,tone],[1,'rgba(255,242,224,0)']]);
        }
        c.restore();
      }
      return p;
    };
    foldedLotus('M375 458 C375 448 380.3 443.8 381 437.1 Q382.7 440.2 388.9 439.4 C398.1 438.3 406.8 443.5 409.6 452.5 L421 479.2 L392.3 488 C380.9 482 373.7 470.6 375 458Z',[384,438],[392,475]);
    foldedLotus('M375 462.8 C375.1 452.3 381.4 444.4 381 437.1 Q379.4 434.6 378.3 440 C375.7 448.2 371.6 455.3 374.7 464.5Z',[379,439],[374,464],true);
    foldedLotus('M407.4 440.9 C403.3 433.5 408.4 428.2 413.2 420.1 C422.4 426.5 437.9 423.5 448.1 432.1 L457 452.7 L426 466.6Z',[414,420.6],[440,452.3]);
    foldedLotus('M453.9 443.4 C449.3 433.9 448.2 423.3 454.1 420.4 C456.1 419.2 458.1 420.7 462.4 419 Q461.5 426.2 467.9 432.1 C480.6 444.1 490.9 453.8 490.7 466.5 Q490.4 475.6 484.9 476.2 L466.6 474Z',[459,420],[485,473.8]);
    foldedLotus('M457.4 420.7 Q458.7 418.7 461 419 C460.1 428.2 468.2 435.8 474.3 441.3 Q462.2 435.7 459.5 431.3 Q456.1 425.2 457.4 420.7Z',[459,421],[470,438.8],true);
    const pod=Pth8('M386.9 466.8 C401 452.1 433.3 438.1 451.1 441.7 C461.5 446.1 459.6 453.9 453.3 464.4 C439.7 473.1 410 481.7 394.5 477.9Z');
    clearPetal(pod);
    if(blk==='green'||blk==='yellow'){c.save();c.globalAlpha=blk==='green'?.58:.72;c.fill(pod);c.restore();}
    if(blk==='a:lotus'){c.fillStyle=tonal8(c,[405,457,444,465],[[0,'#828752'],[.49,'#8b9665'],[1,'#77825b']]);c.fill(pod);}
    petalInk(pod,.96);
    for(const [x,y,tilt] of [[391,466,-.6],[397,459,-.62],[402,456.7,-.5],[407.5,454.9,-.5],[399.8,465.7,-.42],[405.8,463,-.54],[438.5,446,-.30],[444,446,-.30],[449.5,445.2,-.42],[443,451.1,-.36],[448.1,451,-.49],[449,457,-.55]]){
      c.save();c.translate(x,y);c.rotate(tilt);
      const seed=Pth8('M-2.5 0 C-2.4 -1.6 -.4 -2.2 1.2 -1.9 C3.3 -1.3 2.9 .2 1.4 1.3 Q-1.4 2.7 -2.5 .8Z');
      if(blk==='a:lotus'){
        c.fillStyle='#45573b';c.fill(seed);c.fillStyle='#cfbc74';c.beginPath();c.ellipse(.3,-.5,.65,.43,-.2,0,7);c.fill();
      }
      petalInk(seed,.62,.67);c.restore();
    }
    const stamens=[[384.3,464.6],[386.5,461.2],[388.8,459.3],[388,454.5],[391.1,457.4],[392.3,452.6],[394,454.5],[396.5,451],[398.9,446.8],[400,450.6],[402.5,447.2],[404.4,445.1],[406.2,448.8],[408.2,445.6],
      [428.7,441.8],[431.3,439.3],[434,441.2],[436.2,437.8],[438.3,440.4],[440.4,436.9],[442.4,438],[444.2,440],[446.1,437.2],[447.7,438.9],[449.5,437.7],[451,440]];
    for(const [j,[x,y]] of stamens.entries()){
      const a=(j%3-1)*.23,st=Pth8('M-.9 1.1 Q-1.5 .7 -1.1 -.7 Q-.7 -2 .3 -1.8 Q1.7 -1.5 1.4 -.1 Q1.9 .7 .8 1.5 Q.3 2 -.9 1.1Z');
      c.save();c.translate(x,y);c.rotate(a);
      if(blk==='yellow'){c.fill(st);c.lineWidth=.9;c.beginPath();c.moveTo(0,1);c.lineTo(.7,3.1);c.stroke();}
      if(blk==='a:lotus'){
        c.strokeStyle='#bd9737';c.lineWidth=.7;c.beginPath();c.moveTo(0,1);c.lineTo(.7,3.1);c.stroke();
        c.fillStyle=j%3?'#f4c84d':'#f9d758';c.fill(st);c.fillStyle='rgba(255,231,120,.85)';c.fillRect(-.5,-.85,1.4,.66);
      }
      petalInk(st,.5,.45);c.restore();
    }
    // 翻向下方的一片，其朱红从左侧卷唇斜退到右侧的白粉。
    foldedLotus('M377.1 518.8 C393.2 510.5 421.1 500.2 446.1 509 C451.6 515.3 455.2 524.7 450.1 532.6 C444.8 541.5 433.4 546.5 422.9 547.8 C411.9 549.1 400.8 545.7 392.8 541.8 Q385.2 538.4 379.2 534.7 Q376.8 536.3 375.0 533.4 Q372.4 530.1 377.1 518.8Z',[389,541],[442,514],false,0,[[401,536,24,11,'rgba(248,125,104,.44)'],[427,533,20,11,'rgba(255,242,239,.38)'],[430,514,20,12,'rgba(156,139,85,.63)']]);
    foldedLotus('M379.1 534.4 Q382.3 531.8 383.7 529.2 Q384.2 527.6 385.3 529.5 C389.6 538.5 398.7 543.8 407.3 546.3 C395.6 543.6 385.3 538.6 379.1 534.4Z',[383,532],[406,545],true);
    foldedLotus('M334.6 477.3 C340.5 476.8 347.4 471.5 355.1 470.8 C372.2 467.3 388.8 474.1 398.6 483.6 C409.8 493.8 416.2 509.8 406.4 523.3 C399.7 526.2 387.5 526.1 377.1 523.5 C365 520.6 355.4 511.5 348.7 501.6 C343.6 493.9 337.5 483.3 334.6 477.3Z',[339,477.1],[398,519],false,0,[[356,489,17,19,'rgba(255,236,228,.36)'],[395,515,19,16,'rgba(235,214,159,.54)']]);
    foldedLotus('M334.6 477.3 C343.5 481.6 347.8 487.7 351.3 497.9 Q352.8 503.2 355.8 507.5 C347 502.1 340.9 491.8 334.6 477.3Z',[335,478],[356,507],true);
    foldedLotus('M380.1 463 C383.7 465.5 386.2 466.7 390.3 465.4 C404 462.8 420.6 473 428.8 486.1 Q436.1 496.9 439.3 512.6 Q441.1 518.6 436.2 520.7 C426.1 524.8 413.2 523.1 403.1 517.2 C390.8 510.4 381.2 498.3 379.4 486.8 C378.1 478.6 378.8 468.2 380.1 463Z',[385.9,465],[431,518],false,1,[[399,491,23,13,'rgba(255,243,239,.75)'],[415,511,22,16,'rgba(203,175,119,.54)']]);
    foldedLotus('M406.2 439.1 C414.5 441.9 421 439.3 427.3 440.9 C439.8 442.1 448.5 450.9 449.1 461.6 C451.3 477.1 435.9 496.5 441.6 512.5 Q442.1 514.8 439.6 515.1 C427.3 512.8 417.5 501.7 412.4 489.9 C406.6 477.2 409.1 453.6 406.2 439.1Z',[416.1,442],[437,513],false,1,[[418,447,26,18,'rgba(241,129,110,.57)'],[427,464,23,17,'rgba(255,227,216,.67)'],[429,478,17,14,'rgba(245,232,200,.63)'],[434,499,14,17,'rgba(197,174,111,.56)']]);
    foldedLotus('M450.2 432.9 C459.7 434.7 469.1 439.3 475.1 446.1 C485.7 457.8 489.3 473.9 485.2 484.8 Q483.5 489 479.8 490.6 C477.7 503.3 471.7 511.9 459.3 514.4 C452.2 515.9 445 514.9 439.1 512.8 C434.1 509.1 434.1 497 435.6 487.8 C436.7 478.3 441.9 471.5 445.9 466 C451.4 459.7 446.6 445.2 450.2 432.9Z',[454,434],[451.3,514.5],false,0,[[455,445,21,15,'rgba(240,127,105,.58)'],[461,465,18,10,'rgba(255,227,218,.34)'],[467,493,26,26,'rgba(220,193,127,.64)']]);
    if(line){
      K([[479.8,490.5],[480.6,483],[480.2,475.7],[480,470.4]],1.02,{ti:.08,to:.74,sw:.13});
      K([[438.7,512.5],[442.6,514.3],[448.1,515],[456.4,515]],1.7,{ti:.22,to:.85});
      K([[408.2,521.4],[400.5,525],[394.4,525.4]],1.35,{ti:.1,to:.77});
    }
    // 近手的拇指横压花梗。梗从虎口露出，食、中、无名三指收在掌下，小指垂到鱼鳞上。
    const nearHand=contour([[533,425],[538,422],[544,414],[550,405],[557,397],[563,392.5],[567,392],
      [579,395.2],[594,400.6],[606,406.5],[611.2,409.8],[613.1,417],[614.7,428.5],[613.9,440],
      [611.8,451],[609,465],[605.2,477.7],[602.9,481],[598.9,482.1],[594.9,480.5],[593.2,477.1],
      [593.2,474],[594.3,466.7],[595.5,461],[595.6,457.6],[597.7,454.4],[594,457.8],
      [589.8,459.9],[585.1,460.2],[580.4,459],[578,457],[574,458.5],[569.1,458.6],[564.5,457.4],
      [561.5,455.8],[559.6,453.6],[555,454.8],[549,454.3],[543.4,452.7],[540.5,450.8],
      [541.4,448.4],[545.8,444.5],[550.2,441.6],[554.2,437.5],[556.9,431.2],
      [553,433.1],[550.1,434.5],[545.4,435.9],[541.2,437.6],[535.8,437.9],[532.1,436.8],
      [529.7,434.3],[528.2,430.3],[528.2,427.2],[530.1,426.2]]);
    shape(nearHand);
    // 色版各有木印套位。指缝里的梗要暗，拇指和食指上的退让留白则须对正。
    const plate=BLK.find(b=>b.k===blk);
    if(plate){
      c.save();c.translate(-plate.off[0]/(SC8*RP8K.k),-plate.off[1]/(SC8*RP8K.k));
      occ(nearHand);c.restore();
    }
    light('face',()=>{c.fillStyle='rgba(255,252,245,.92)';polyFill(c,nearHand);});
    const thumbPad=[[528.3,429.4],[529.8,434.1],[533.2,437],[537.8,437.9],[544.4,436.1],[550.3,434.6],[554.7,432.6],[557.2,431.2]];
    const indexPad=[[540.5,450.2],[544.1,452.5],[550.2,454.5],[555.7,454.9],[560,453.5],[564.7,449.6],[571,444.9]];
    const middlePad=[[559.7,453.6],[563.6,457],[569,458.4],[574.2,458.4],[578.7,456.8],[582.1,453.4],[585.7,449.6]];
    const ringPad=[[578.1,457.2],[581.8,459.4],[587,460],[591.8,459.4],[596,456.8],[599.4,453.3]];
    const underLittle=[[595.5,461.8],[593.6,471.5],[593.1,476.3],[594.7,479.6],[597.8,481.6],[601.1,481.7],[604,479.7]];
    const warmWash=(x,y,rx,ry,angle,color,mid,edge)=>{
      c.save();c.translate(x,y);c.rotate(angle);
      blush8(c,0,0,rx,ry,[[0,color],[.55,mid],[1,edge]]);c.restore();
    };
    paint('face',()=>{
      c.save();path8(c,nearHand);c.clip();
      // 腕背沿蓝袖有暖朱晕，中间的光跨过掌背和三枚指节；小指外侧另有一道偏橙的倒染。
      gradFill(nearHand,563,437,576,393,[[0,'rgba(250,190,164,.065)'],[.52,'rgba(249,170,153,.14)'],[.8,'rgba(246,138,116,.32)'],[1,'rgba(248,135,88,.52)']]);
      warmWash(541,418,12,15,.6,'rgba(247,157,103,.45)','rgba(250,177,137,.25)','rgba(253,206,176,0)');
      warmWash(550,434,17,12,-.46,'rgba(253,199,163,.32)','rgba(251,192,155,.18)','rgba(249,201,160,0)');
      warmWash(593,405,28,21,.40,'rgba(253,162,139,.40)','rgba(252,188,168,.22)','rgba(250,202,182,0)');
      warmWash(571,391,33,10,.32,'rgba(244,137,69,.54)','rgba(246,157,93,.29)','rgba(248,167,113,0)');
      warmWash(583,401,34,12,.33,'rgba(248,142,157,.29)','rgba(245,164,161,.11)','rgba(247,189,168,0)');
      warmWash(614,431,15.2,54,-.09,'rgba(248,120,63,.73)','rgba(248,138,83,.60)','rgba(239,148,113,0)');
      warmWash(608.5,463,11.5,26,.21,'rgba(247,147,78,.55)','rgba(246,167,104,.35)','rgba(245,181,132,0)');
      warmWash(553.7,434.2,8,9,.65,'rgba(217,135,71,.59)','rgba(231,158,95,.3)','rgba(247,189,137,0)');
      // 顺着三道斜褶分染，暖色在指腹间连通，褶尖上方一点一点退回掌背的白。
      warmWash(574,455,34,12,.14,'rgba(250,177,131,.22)','rgba(250,185,147,.13)','rgba(250,200,168,0)');
      for(const [x,y,rx,ry] of [[564,447.3,11.8,4.1],[579.8,452.3,10.2,4.1],[594.9,456,7.4,3.8]]){
        warmWash(x,y,rx,ry,-.68,'rgba(240,150,88,.53)','rgba(246,165,105,.29)','rgba(247,192,141,0)');
      }
      for(const [x,y,rx,ry,angle] of [[552,451,15.5,8.7,-.14],[568.3,455.7,13.5,8,.02],[586.3,458.1,11.2,7.9,-.16],[533.3,435.4,8.5,4.8,.15],[597.3,479,7,4.4,-.16]]){
        warmWash(x,y,rx,ry,angle,'rgba(246,152,72,.66)','rgba(248,163,94,.49)','rgba(244,184,134,0)');
      }
      // 折入掌心的几个短缝只在根部有暖棕色，手背上不勾完整的指节。
      for(const [q,w] of [[indexPad,2.3],[middlePad,2.2],[ringPad,2.15],[thumbPad,1.7]]){
        stroke(q.map(([x,y])=>[x,y-.7]),w*1.6,'rgba(218,131,75,.25)');
        stroke(q,w,'rgba(161,94,58,.60)');
      }
      c.restore();
    });
    const nearLine=(path,width,opacity)=>{
      if(line){c.save();c.globalAlpha=opacity;K(path,width,{ti:.12,to:.23,sw:.07});c.restore();}
    };
    nearLine([[530,426.2],[535,424],[540.1,419.9],[546.6,410.2],[554.1,401],[562.3,393.4],[566.4,392]],1.25,.79);
    nearLine([[565.8,392],[575.8,394.4],[591,399.4],[606,406.5],[611.3,409.8],[613.4,418.7],[614.8,430.1],[613.7,441.9],[611.4,453.9],[608.7,467.3],[606.1,476],[603.1,480.7]],1.16,.58);
    nearLine(thumbPad,1.32,.80);
    nearLine([[528.4,430.6],[528,427.6],[530.3,426],[533.4,425.4]],1.2,.72);
    nearLine([[556.9,431.1],[555.2,436.9],[552.9,440.8],[549.6,443.8]],1.32,.79);
    for(const edge of [indexPad,middlePad,ringPad])nearLine(edge,1.24,.81);
    nearLine(underLittle,1.32,.76);
    // 只看见拇指和小指的指甲。小指甲朝侧面，甲床的弧线和屈折纹各有一个方向。
    for(const [bed,edge,fold] of [
      [[[530.3,427.8],[532,426.5],[534.1,426.7],[535.4,429.5],[533.3,431],[531.2,430]],
       [[530.4,427.4],[531.4,429.8],[533.5,431],[535.5,429.9],[535,427.9]],
       [[535.8,425.8],[536.8,426.7],[537.5,428.4]]],
      [[[598.2,477.1],[599,474.6],[601.1,474.8],[604.1,476.1],[604.2,478.8],[602.2,480.2],[599.7,479.6]],
       [[599.5,480.2],[598.3,478.8],[598.6,476],[599.9,474.8],[602.2,475.3],[604.1,476.7],[603.7,479.3]],
       [[598.9,471.8],[600.9,472.1],[603.6,473.4],[605.1,473.4]]]
    ]){
      paint('face',()=>{
        const nail=contour(bed);gradFill(nail,...bed[0],...bed[3],[[0,'rgba(217,143,96,.40)'],[.64,'rgba(242,177,146,.33)'],[1,'rgba(252,204,174,.16)']]);
        stroke(edge,1.3,'rgba(146,84,57,.65)');stroke(fold,1.2,'rgba(160,95,59,.60)');
      });
      nearLine(edge,.89,.77);nearLine(fold,.74,.67);
    }
    // 托鱼手的掌根仍在鱼后，只有屈指的一侧跨过鱼头轮廓。
    farHand(true);
  }
  c.restore();
}
// ---------- 预先印好各版：墨线版、四块色版、绘的几组颜色、开脸的粉 ----------
// 木版、铅粉和薄水色落在同一种细纸纹上。纹理是带种子的颜料颗粒，与参考图像无关。
function pigmentTile8(){
  const tile=mk(148,148),c=tile.getContext('2d'),im=c.createImageData(148,148),r=rng(84309);
  for(let i=0;i<im.data.length;i+=4){
    const f=r(),bright=f>.48,spore=r();
    im.data[i]=bright?255:87;im.data[i+1]=bright?241:63;im.data[i+2]=bright?211:57;
    im.data[i+3]=Math.round((spore>.973?49:6+19*r())*(bright?.95:.75));
  }
  c.putImageData(im,0,0);return tile;
}
function prepNian(){KW=1;prepHead8();B8.pigment=pigmentTile8();
  const pc=mk(P8W,P8H);{const px=pc.getContext('2d');const img=px.createImageData(P8W,P8H);const d=img.data;const n1=noise2(830,8,6),n2=noise2(831,200,153);const r=rng(832);
    for(let i=0;i<d.length;i+=4){const p=i/4,u=(p%P8W)/P8W,v=Math.floor(p/P8W)/P8H;const l=1+(n1(u*8,v*6)-0.5)*0.009+(n2(u*200,v*153)-0.5)*0.018+(r()-.5)*0.024;d[i]=clamp(246*l,0,255);d[i+1]=clamp(232*l,0,255);d[i+2]=clamp(220*l,0,255);d[i+3]=255;}
    px.putImageData(img,0,0);}B8.paper=pc;
  const draw=(part,k)=>{const cv=mk(P8W,P8H);const x=cv.getContext('2d');x.setTransform(MS8,0,0,MS8,P8W/2,P8H/2);x.fillStyle='#000';x.strokeStyle='#000';scene8(x,part,k);x.setTransform(1,0,0,1,0,0);
    if(k.startsWith('p:')||k.startsWith('a:')){x.globalCompositeOperation='source-atop';x.globalAlpha=.76;x.fillStyle=x.createPattern(B8.pigment,'repeat');x.fillRect(0,0,P8W,P8H);}
    return cv;};
  for(const part of ['back','front']){
    for(const B of BLK.concat([{k:'line',col:[28,22,20]}])){const cv=draw(part,B.k);const x=cv.getContext('2d');
      // 木版的墨色：不匀、带木纹
      const img=x.getImageData(0,0,P8W,P8H);const d=img.data;const n1=noise2(800+B.k.length*7,10,8),n2=noise2(810+B.k.length,6,107);const r=rng(820+B.k.length);const ln=B.k==='line';
      for(let i=3;i<d.length;i+=4){if(!d[i])continue;const p=(i-3)/4,u=(p%P8W)/P8W,v=Math.floor(p/P8W)/P8H;const m=(ln?0.03:0.12)+(ln?0.1:0.2)*clamp((n1(u*10,v*8)-0.45)*1.6)+(ln?0.05:0.1)*clamp((n2(u*6,v*107)-0.6)*3)+(r()<0.02?0.35*r():0);d[i]=d[i]*(1-clamp(m));}
      x.putImageData(img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=`rgb(${B.col})`;x.fillRect(0,0,P8W,P8H);
      if(part==='back' && B.k==='line'){
        // The title's loaded downstrokes retain denser soot than the figure outlines.
        for(const [px,py] of [[120,156],[240,160],[664,160],[770,158]]){
          const [left,top]=T8L(RP8(px-34,py-31)),rx=Math.floor(P8W/2+left*MS8),ry=Math.floor(P8H/2+top*MS8);
          const w=Math.ceil(68*RP8K.k*SC8*MS8),h=Math.ceil(64*RP8K.k*SC8*MS8);
          const patch=x.getImageData(rx,ry,w,h),dots=patch.data;
          const fibre=rng(8530+px);
          for(let j=0;j<h;j++)for(let i=0;i<w;i++){
            const k=(j*w+i)*4,pepper=fibre();
            if(!dots[k+3])continue;
            const pool=.56+.44*Math.sin(i*.23+j*.11+px)*Math.cos(j*.17);
            dots[k]=9+7*pool;dots[k+1]=8+5*pool;dots[k+2]=8+4*pool;
            dots[k+3]=Math.min(255,dots[k+3]*(1.035+.09*(1-pool))*(pepper>.972?.68+5*(pepper-.972):1));
          }
          x.putImageData(patch,rx,ry);
        }
      }
      B8['c'+part+B.k]=cv;}
    for(const g of ['face','lotus','cloth']){B8['pt'+part+g]=draw(part,'p:'+g);B8['lt'+part+g]=draw(part,'l:'+g);}
    for(const g of ['lotus','cloth'])B8['at'+part+g]=draw(part,'a:'+g);}
  B8.reservebackface=draw('back','portrait-white');
  {const cv=draw('front','sil');const x=cv.getContext('2d');x.globalCompositeOperation='source-in';x.drawImage(pc,0,0);B8.frontKO=cv;}
  B8.tmp=mk(P8W,P8H);prepareHandPlates8();}
// 两种后手只在鱼完整盖过手时互换。复用同一张套色版的纸纹与套印偏移。
function prepareHandPlates8(){
  const a=T8L(RP8(224,393)),b=T8L(RP8(313,505));
  const x=Math.floor((PR8+a[0])*MS8),y=Math.floor((PR8Y+a[1])*MS8);
  const w=Math.ceil((PR8+b[0])*MS8)-x,h=Math.ceil((PR8Y+b[1])*MS8)-y;
  const raw=mk(w,h),pen=raw.getContext('2d',{willReadFrequently:true});
  const sample=(block,loose)=>{
    pen.reset();pen.setTransform(MS8,0,0,MS8,P8W/2-x,P8H/2-y);pen.fillStyle=pen.strokeStyle='#000';
    B8.inkingLooseHand=loose;
    try{scene8(pen,'back',block);}finally{B8.inkingLooseHand=false;}
    if(block.startsWith('p:')||block.startsWith('a:')){
      pen.setTransform(1,0,0,1,-x,-y);pen.globalCompositeOperation='source-atop';
      pen.globalAlpha=.76;pen.fillStyle=pen.createPattern(B8.pigment,'repeat');pen.fillRect(x,y,w,h);
    }
    return pen.getImageData(0,0,w,h).data;
  };
  const targets=BLK.concat([{k:'line',col:[28,22,20]}]).map(({k,col})=>['cback'+k,k,col]);
  for(const group of ['face','lotus','cloth']){
    targets.push(['ltback'+group,'l:'+group],['ptback'+group,'p:'+group]);
    if(group!=='face')targets.push(['atback'+group,'a:'+group]);
  }
  const plates=[];
  for(const [name,block,colour] of targets){
    const ink=B8[name].getContext('2d'),held=ink.getImageData(x,y,w,h);
    const orig=sample(block,false),next=sample(block,true);
    const loose=new ImageData(new Uint8ClampedArray(held.data),w,h);
    let modified=false;
    for(let i=0;i<next.length;i+=4){
      if(orig[i]===next[i]&&orig[i+1]===next[i+1]&&orig[i+2]===next[i+2]&&orig[i+3]===next[i+3])continue;
      modified=true;
      if(colour){
        const grain=orig[i+3]?held.data[i+3]/orig[i+3]:(block==='line'?.92:.82);
        loose.data[i]=colour[0];loose.data[i+1]=colour[1];loose.data[i+2]=colour[2];loose.data[i+3]=next[i+3]*grain;
      }else{
        loose.data.set(next.subarray(i,i+4),i);
      }
    }
    if(modified){
      // 鱼尾上一叶经过时先放开袖口，到另一叶遮住指腹时再翻开手。
      const crease=T8L(RP8(250,445));
      const shift=BLK.find(layer=>layer.k===block)?.off||[0,0];
      const diagonal=(PR8+crease[0]+PR8Y+crease[1]-shift[0]-shift[1])*MS8-x-y;
      const opening=new ImageData(new Uint8ClampedArray(held.data),w,h);
      for(let row=0;row<h;row++){
        const count=Math.min(w,Math.max(0,Math.round(diagonal-row)));
        if(count)opening.data.set(loose.data.subarray(4*row*w,4*(row*w+count)),4*row*w);
      }
      plates.push({ink,held,opening,loose,block,colour,orig});
    }
  }
  const setRelease=pose=>{
    const hand=B8.handPrints;
    if(hand.pose==='receiving')B8.receiveStamps.restore();
    B8.release=pose;
    try{
      for(const plate of plates){
        const {block,colour,held,orig}=plate,raw=sample(block,pose.isOpen);
        const dst=new ImageData(new Uint8ClampedArray(held.data),w,h),data=dst.data;
        for(let i=0;i<data.length;i+=4){
          if(raw[i]===orig[i]&&raw[i+1]===orig[i+1]&&raw[i+2]===orig[i+2]&&raw[i+3]===orig[i+3])continue;
          if(colour){
            const grain=orig[i+3]?held.data[i+3]/orig[i+3]:(block==='line'?.92:.82);
            data[i]=colour[0];data[i+1]=colour[1];data[i+2]=colour[2];data[i+3]=raw[i+3]*grain;
          }else data.set(raw.subarray(i,i+4),i);
        }
        plate.ink.putImageData(dst,x,y);
      }
    }finally{B8.release=null;}
    hand.pose='releasing';hand.isLoose=false;
  };
  B8.handPrints={x,y,plates,setRelease,pose:'held',isLoose:false};

  prepareReceiveStamps8();
}
function prepareReceiveStamps8(){
  const a=T8L(RP8(211,345)),b=T8L(RP8(365,508));
  const x=Math.floor((PR8+a[0])*MS8),y=Math.floor((PR8Y+a[1])*MS8);
  const w=Math.ceil((PR8+b[0])*MS8)-x,h=Math.ceil((PR8Y+b[1])*MS8)-y;
  const r=mk(w,h),pen=r.getContext('2d',{willReadFrequently:true});
  const sample=(loose)=>{
    pen.reset();pen.setTransform(MS8,0,0,MS8,P8W/2-x,P8H/2-y);pen.fillStyle=pen.strokeStyle='#000';
    B8.inkingLooseHand=loose;try{scene8(pen,'back','line');}finally{B8.inkingLooseHand=false;}
    return pen.getImageData(0,0,w,h).data;
  };
  const ink=B8.cbackline.getContext('2d'),linePlate={ink,held:ink.getImageData(x,y,w,h),orig:sample(false)};
  const composite=(raw,plate,original)=>{
    const dst=new ImageData(new Uint8ClampedArray(plate.held.data),w,h),d=dst.data;
    for(let i=3;i<d.length;i+=4){
      if(raw[i]===original[i])continue;
      const grain=original[i]?plate.held.data[i]/original[i]:.92;
      d[i-3]=28;d[i-2]=22;d[i-1]=20;d[i]=Math.round(raw[i]*grain);
    }
    return dst;
  };
  const backInk=pose=>{
    B8.receive=pose;
    try{const next=sample(true);linePlate.ink.putImageData(composite(next,linePlate,linePlate.orig),x,y);}
    finally{B8.receive=null;}
  };
  const stamps=[mk(w,h),mk(w,h)];
  const stamp=(pose,block,id)=>{
    const tile=stamps[id],c=tile.getContext('2d');c.reset();
    c.setTransform(MS8,0,0,MS8,P8W/2-x,P8H/2-y);c.fillStyle=c.strokeStyle='#000';
    B8.receive=pose;try{scene8(c,'receivingTips',block);}finally{B8.receive=null;}
    c.resetTransform();c.globalCompositeOperation='source-in';
    if(block==='sil')c.drawImage(B8.paper,-x,-y);
    else{c.fillStyle='rgba(28,22,20,.92)';c.fillRect(0,0,w,h);}
    return tile;
  };
  const restore=()=>ink.putImageData(linePlate.held,x,y);
  B8.receiveStamps={x,y,w,h,backInk,stamp,restore};
}

function selectBackHand8(t){
  // 入画时鱼身完整盖住手腕。游走时，镂空的尾瓣先后盖住袖口和指腹。
  const hand=B8.handPrints;
  if(hand.pose==='receiving'){B8.receiveStamps.restore();hand.pose=null;}
  let pose='held';
  if(t<103.243||t>=107.371)pose='loose';
  else if(t>=107.296)pose='opening';
  if(hand.pose===pose)return;
  for(const plate of hand.plates)plate.ink.putImageData(plate[pose],hand.x,hand.y);
  hand.pose=pose;
  hand.isLoose=pose==='loose';
}
// 绘：一组颜色顺着一个方向刷开（软边）
function paintSweep8(part,g,k,pass,composite){if(k<=0)return;const T=B8.tmp,tx=T.getContext('2d');
  const put=(src,comp)=>{if(k>=1){ctx.save();ctx.globalCompositeOperation=comp;ctx.drawImage(src,...PRINT_RECT8);ctx.restore();return;}
    tx.setTransform(1,0,0,1,0,0);tx.globalCompositeOperation='source-over';tx.clearRect(0,0,P8W,P8H);tx.drawImage(src,0,0);
    const [a,b]=SWEEP8[g].map(T8L);const ax=(a[0]+PR8)*MS8,ay=(a[1]+PR8Y)*MS8,bx=(b[0]+PR8)*MS8,by=(b[1]+PR8Y)*MS8;const l=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/l,uy=(by-ay)/l,soft=34*MS8;
    const fx=lerp(ax-ux*soft,bx+ux*soft,k),fy=lerp(ay-uy*soft,by+uy*soft,k);const gr=tx.createLinearGradient(fx-ux*soft,fy-uy*soft,fx+ux*soft,fy+uy*soft);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');
    tx.globalCompositeOperation='destination-in';tx.fillStyle=gr;tx.fillRect(0,0,P8W,P8H);ctx.save();ctx.globalCompositeOperation=comp;ctx.drawImage(T,...PRINT_RECT8);ctx.restore();};
  put(B8[pass+part+g],composite);}
// 腕和屈指在同一张木版上。鱼经过时先压住整只手，入位后才让鳃下沿回到指腹后面。
function drawPrint8(part,t){
  if(t>RELEASE8.start && t<RELEASE8.end){drawRelease8(part,t);return;}
  if(t>RECEIVE8.touch && t<RECEIVE8.finish){drawReceiving8(part,t);return;}
  if(part==='back')selectBackHand8(t);
  const reach=smooth(103.57,103.83,t)*(1-smooth(106.82,106.98,t));
  if(reach===1){drawPrintArt8(part,t);return;} // 托稳时直接印原版完整掌面与指腹。
  // 从前景版中挖掉托手小窗，保留持荷手、袖口等原有遮挡。
  const q=T8L(RP8(235,424)),r=T8L(RP8(295,489));
  const windowPath=new Path2D();windowPath.rect(S8X+q[0],S8Y+q[1],r[0]-q[0],r[1]-q[1]);
  if(part==='back'){
    drawPrintArt8(part,t);
    if(B8.handPrints.isLoose)return;
    // 把原有指甲、刀线、粉色套在掌上；鱼未入画和离开后仍是原木版上同一只手。
    ctx.save();ctx.clip(windowPath);
    if(B8.handPrints.pose==='opening'){
      // 已松开的袖口不能再叠托鱼时的指腹。
      const fixed=new Path2D();
      const corners=[[220,475],[320,375],[320,510],[220,510]].map(([x,y])=>T8L(RP8(x,y)));
      fixed.moveTo(S8X+corners[0][0],S8Y+corners[0][1]);
      for(const [x,y] of corners.slice(1))fixed.lineTo(S8X+x,S8Y+y);
      fixed.closePath();ctx.clip(fixed);
    }
    drawPrintArt8('front',t);ctx.restore();return;
  }
  const area=new Path2D();area.rect(...PRINT_RECT8);area.rect(S8X+r[0],S8Y+q[1],q[0]-r[0],r[1]-q[1]);
  ctx.save();ctx.clip(area);drawPrintArt8(part,t);ctx.restore();
  if(reach<=0)return;
  // 两段三次曲线取自 HEAD_OUT8 的下缘，随真实鱼头一起移动。其余鱼身与龙睛始终遮住后手。
  const wrap=smooth(.84,.995,reach),ex=-1-8*wrap,ey=2+32*wrap;
  const lip=new Path2D();lip.moveTo(235,367);
  lip.bezierCurveTo(246,395,264,431,285,437);lip.bezierCurveTo(296,440,309,439,313,430);
  // 托稳时，鳃外露出的掌侧与翻上来的指腹连在一起，原版粉色与刻线完整穿过交界。
  lip.lineTo(298+ex,459+ey);lip.bezierCurveTo(294+ex,468+ey,281+ex,469+ey,270+ex,466+ey);
  lip.bezierCurveTo(249+ex,460+ey,231+ex,424+ey,220+ex,396+ey);lip.closePath();
  const jaw=new Path2D();jaw.addPath(lip,new DOMMatrix(headMatrix8(heroPoseNow(t))));
  ctx.save();ctx.clip(jaw);ctx.clip(windowPath);
  // 指根藏在鳃后，圆钝的指端从下沿翻上来。移动指面而不切去指尖的轮廓。
  const anchor=T8L(RP8(273,480.5)),ax=S8X+anchor[0],ay=S8Y+anchor[1];
  ctx.translate(ax,ay+21*(1-reach)*SC8*RP8K.k);ctx.scale(.77+.23*reach,.80+.20*reach);ctx.translate(-ax,-ay);
  ctx.clip(windowPath);
  drawPrintArt8(part,t);ctx.restore();
}
function drawRelease8(part,t){
  const pose=releasePose8(t);
  if(part==='back'){
    B8.handPrints.setRelease(pose);drawPrintArt8('back',t);return;
  }
  const a=T8L(RP8(233,421)),b=T8L(RP8(298,491)),rest=new Path2D();
  rest.rect(...PRINT_RECT8);rest.rect(S8X+b[0],S8Y+a[1],a[0]-b[0],b[1]-a[1]);
  ctx.save();ctx.clip(rest);drawPrintArt8('front',t);ctx.restore();
  const outsideOpacity=1-smooth(106.900,106.963,t);
  if(!pose.front && outsideOpacity<=0)return;
  const hand=new Path2D();
  hand.rect(S8X+a[0],S8Y+a[1],b[0]-a[0],b[1]-a[1]);
  const world=T8L(RP8(0,0)),k=SC8*RP8K.k;
  const printFinger=()=>{
    const x=S8X+world[0],y=S8Y+world[1];
    ctx.translate(x,y);ctx.scale(k,k);ctx.transform(...pose.wrist);
    ctx.scale(1/k,1/k);ctx.translate(-x,-y);ctx.clip(hand);
    drawPrintArt8('front',t);
  };
  if(outsideOpacity===1){ctx.save();printFinger();ctx.restore();return;}
  const head=new Path2D();head.addPath(HEAD_OUT8,new DOMMatrix(headMatrix8(heroPoseNow(t))));
  const outside=new Path2D();outside.rect(...PRINT_RECT8);outside.addPath(head);
  // Both faces carry exactly the same skin contour. Merge the ink density
  // outside the live gill as the near impression gives way to the back one.
  const m=ctx.getTransform(),lo=T8L(RP8(203,387)),hi=T8L(RP8(332,515));
  const p=m.transformPoint({x:S8X+lo[0],y:S8Y+lo[1]}),q=m.transformPoint({x:S8X+hi[0],y:S8Y+hi[1]});
  const sx=Math.floor(p.x),sy=Math.floor(p.y),w=Math.ceil(q.x)-sx,h=Math.ceil(q.y)-sy;
  if(w<=0||h<=0)return;
  let tile=B8.releaseUnder;
  if(!tile||tile.width!==w||tile.height!==h)tile=B8.releaseUnder=mk(w,h);
  const copy=tile.getContext('2d');
  copy.clearRect(0,0,w,h);copy.drawImage(ctx.canvas,sx,sy,w,h,0,0,w,h);
  ctx.save();
  if(!pose.front)ctx.clip(outside,'evenodd');
  printFinger();ctx.restore();
  ctx.save();if(pose.front)ctx.clip(outside,'evenodd');ctx.resetTransform();
  ctx.globalAlpha=1-outsideOpacity;ctx.drawImage(tile,sx,sy);ctx.restore();
}

function drawReceiving8(part,t){
  const h=B8.receiveStamps,pose=receivePose8(t);
  if(part==='back'){
    if(B8.handPrints.pose==='releasing')selectBackHand8(t);
    h.backInk(pose);B8.handPrints.pose='receiving';B8.handPrints.isLoose=false;
    drawPrintArt8(part,t);return;
  }
  const a=T8L(RP8(233,421)),b=T8L(RP8(298,491)),wnd=new Path2D();
  wnd.rect(...PRINT_RECT8);wnd.rect(S8X+b[0],S8Y+a[1],a[0]-b[0],b[1]-a[1]);
  ctx.save();ctx.clip(wnd);drawPrintArt8('front',t);ctx.restore();
  if(!pose.fingers.some(p=>p.front))return;
  const x=PRINT_RECT8[0]+h.x/MS8,y=PRINT_RECT8[1]+h.y/MS8;
  for(const [i,block] of ['sil','line'].entries()){
    ctx.save();ctx.globalAlpha=i?.95:1;ctx.drawImage(h.stamp(pose,block,i),x,y,h.w/MS8,h.h/MS8);ctx.restore();
  }
}

function drawPrintArt8(part,t){
  if(part==='front')ctx.drawImage(B8.frontKO,...PRINT_RECT8);
  for(const g of ['face','lotus','cloth'])paintSweep8(part,g,p8k(t,g),'lt','source-over');   // 先扑粉
  BLK.forEach((B,i)=>{const k=b8k(t,i);if(k<=0)return;ctx.save();ctx.globalAlpha=0.9*k;ctx.globalCompositeOperation='multiply';ctx.translate(...B.off);ctx.drawImage(B8['c'+part+B.k],...PRINT_RECT8);ctx.restore();});
  if(part==='back')paintSweep8(part,'face',p8k(t,'face'),'reserve','source-over');
  for(const g of ['face','lotus','cloth'])paintSweep8(part,g,p8k(t,g),'pt','multiply');
  for(const g of ['lotus','cloth'])paintSweep8(part,g,p8k(t,g),'at','source-over');   // 再染
  ctx.save();ctx.globalAlpha=0.95;ctx.drawImage(B8['c'+part+'line'],...PRINT_RECT8);ctx.restore();}
// 鱼身先垫一层年画纸，套色版压在这层纸上：在纸面上和纸一模一样；离开了纸，它也是一条不透明的、印出来的鱼，
// 红框、墙上的接缝都不会透过来。离开纸以后再给它一点影子，像一张从画里走出来的纸片
const NIAN_PAPER='rgb(246,232,220)';
function drawNianFish(c,TR,p,t){const z=TR[0];
  layerBegin(hctx,TR);hctx.fillStyle=NIAN_PAPER;nianFishParts(hctx,p,'sil');hctx.globalCompositeOperation='source-atop';hctx.drawImage(B8.paper,...PAPER_RECT8);hctx.globalCompositeOperation='source-over';
  BLK.forEach((B,i)=>{const k=b8k(t,i);if(k<=0)return;layerBegin(eb1,TR);eb1.translate(B.off[0],B.off[1]);eb1.fillStyle='#000';eb1.strokeStyle='#000';nianFishParts(eb1,p,B.k);layerColor(eb1,`rgb(${B.col})`);
    hctx.save();hctx.setTransform(1,0,0,1,0,0);hctx.globalAlpha=0.92*k;hctx.globalCompositeOperation='multiply';hctx.drawImage(EB1,0,0);hctx.restore();});
  const pk=p8k(t,'fish');
  if(pk>0){layerBegin(eb1,TR);nianFishPaint(eb1,p,pk);hctx.save();hctx.setTransform(1,0,0,1,0,0);hctx.globalCompositeOperation='source-over';hctx.drawImage(EB1,0,0);hctx.restore();}
  // 套色的错位溢出鱼身的那一点剪掉
  layerBegin(eb1,TR);eb1.fillStyle='#000';nianFishParts(eb1,p,'sil');hctx.save();hctx.setTransform(1,0,0,1,0,0);hctx.globalCompositeOperation='destination-in';hctx.drawImage(EB1,0,0);hctx.restore();
  layerBegin(eb1,TR);eb1.fillStyle='#000';eb1.strokeStyle='#000';nianFishParts(eb1,p,'line');layerGrain(eb1,TR,0.1);layerColor(eb1,'rgb(28,22,20)');
  hctx.save();hctx.setTransform(1,0,0,1,0,0);hctx.globalAlpha=0.95;hctx.drawImage(EB1,0,0);hctx.restore();
  if(pk>0){hctx.save();hctx.setTransform(...TR);nianFishLights(hctx,p,pk);
    hctx.transform(...nianGeom(p).m);hctx.globalCompositeOperation='source-atop';hctx.globalAlpha=.74*pk;hctx.fillStyle=hctx.createPattern(B8.pigment,'repeat');hctx.fillRect(-760,-680,2360,1990);hctx.restore();}
  nianEyes(hctx,TR,p,t);
  ctx.save();ctx.setTransform(...TR);ctx.beginPath();ctx.rect(-1e5,-1e4,2e5,2e4);ctx.rect(...PAPER_RECT8);ctx.clip('evenodd');
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=0.3;ctx.filter=`brightness(0) blur(${(4*z).toFixed(1)}px)`;ctx.drawImage(HEROC,-5*z,9*z);ctx.restore();
  blitLayer(HEROC,1);}
// 动的五官同静态脸共用原画像素坐标。眨眼时上下睑合拢，眼珠一直裁在眼裂内。
function face8(t,TR){
  const startle=smooth(T8SLIP,T8SLIP+.25,t);
  const look=smooth(101.8,102.8,t)*(1-smooth(103.4,104.2,t))*(1-startle);
  const joy=smooth(T8HOLD[0]+.1,T8HOLD[0]+.6,t)*(1-startle);
  const blink=smooth(105.92,105.98,t)*(1-smooth(106.02,106.14,t))*(1-startle);
  const pink=b8k(t,1),powder=p8k(t,'face');
  const c=ctx;c.save();c.setTransform(...TR);c.translate(S8X,S8Y+DY8);c.scale(SC8,SC8);refSpace8(c);
  const ink=(pts,w,col,o={})=>{c.fillStyle=col;kline(c,pts,w,{ti:.22,to:.36,sw:.15,...o});};
  // 朱砂花钿上宽下小；第二点的笔心回锋留一点浅朱。
  if(powder>0){
    c.save();c.globalAlpha=powder*.85;
    for(const [cx,cy,rx,ry,tilt] of [[422.85,210.83,3.02,2.63,.23],[424.80,219.12,2.61,2.68,.17]]){
      c.save();c.translate(cx,cy);c.rotate(tilt);c.scale(rx,ry);
      const pigment=c.createRadialGradient(-.23,-.21,0,.03,.04,1);
      pigment.addColorStop(0,'rgba(245,91,62,.77)');pigment.addColorStop(.64,'rgba(240,65,48,.83)');pigment.addColorStop(1,'rgba(224,60,45,.06)');
      c.fillStyle=pigment;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore();
    }
    blush8(c,424.96,219.23,1.31,1.18,[[0,'rgba(255,190,153,.55)'],[.53,'rgba(255,174,138,.41)'],[1,'rgba(255,147,108,0)']]);c.restore();
  }
  // 定格时眼裂低而长，外眼角的浓墨和上下睑间的一线浅赭分开。
  const brushEdge=(knots,widths,colour)=>{
    const points=curvePts(knots,52),a=[],b=[],n=points.length-1;
    for(let k=0;k<=n;k++){
      const q=points[k],prev=points[Math.max(0,k-1)],next=points[Math.min(n,k+1)];
      const dx=next[0]-prev[0],dy=next[1]-prev[1],len=Math.hypot(dx,dy)||1;
      const pos=k/n*(widths.length-1),idx=Math.min(widths.length-2,Math.floor(pos));
      const half=lerp(widths[idx],widths[idx+1],pos-idx)*.5;
      a.push([q[0]-dy/len*half,q[1]+dx/len*half]);b.push([q[0]+dy/len*half,q[1]-dx/len*half]);
    }
    c.fillStyle=colour;polyFill(c,a.concat(b.reverse()));
  };
  const eyes=[
    {upper:[[379,243.5],[383.7,242.9],[389,241.7],[395.1,240.8],[400.4,240.7],[405.6,241.7],[409.5,245.6]],
     lower:[[379,243.5],[383.7,245.5],[389,247.7],[395.1,248.0],[400.4,247.4],[405.6,246.7],[409.5,245.6]],
     fold:[[378.1,242.1],[384.1,240.4],[390.1,238],[396.5,237.3],[402.2,237.8],[406.2,239.6],[408.5,242]],
     bag:[[399.7,251.8],[402.9,251.7],[405.8,250.8],[408,249.3],[409.4,247.6]],
     brow:[[369.6,229.1],[373.6,224.9],[380.2,221],[387.1,218.7],[393.1,218.3],[398.6,219],[401.9,220.1]],
     iris:[398.2,242.8],r:5.75,tail:[377.05,242.8]},
    {upper:[[445.3,239.45],[449,234.1],[452.8,231.3],[457.7,229.55],[462.7,228.85],[467,228.55],[471.9,227.1]],
     lower:[[445.3,239.45],[449,239.8],[452.8,238.6],[457.7,237.0],[462.7,235.1],[467,232.5],[471.9,227.1]],
     fold:[[444.9,234.8],[447.6,230.7],[452.1,227.9],[458.5,225.9],[464.7,225.1],[468.9,225.2],[472.5,225.4]],
     bag:[[445.5,239.9],[446.7,241.9],[450.8,242.7],[455.8,241.9],[459.5,240.4]],
     brow:[[443.1,214.8],[447.2,211.2],[452.7,208.4],[459,206.6],[465.3,206.1],[471.1,206.5],[475.8,207.8]],
     iris:[455.8,233.0],r:5.55,tail:[473.55,226.65]}
  ];
  eyes.forEach((eye,i)=>{
    const upper=eye.upper.map(([x,y],j)=>{
      const hump=Math.sin(Math.PI*j/(eye.upper.length-1));
      return [x,lerp(y-hump*(4.5*startle+.8*(1-joy)),eye.lower[j][1]-.15,blink)];
    });
    const lower=eye.lower.map(([x,y],j)=>[x,y+Math.sin(Math.PI*j/6)*(3.1*startle+.15*(1-joy))*(1-blink)]);
    const lid=curvePts(upper,38).concat(curvePts(lower.slice().reverse(),38));
    const fold=eye.fold.map(([x,y],j)=>[x,y+1.6*blink-2.8*startle*Math.sin(Math.PI*j/6)]);
    if(powder>0){
      c.save();c.globalAlpha=powder;
      const lidBand=curvePts(fold,35).concat(curvePts(upper.slice().reverse(),35));
      const mid=eye.iris[0],floor=eye.iris[1];
      c.save();c.globalAlpha=powder*(1-.78*blink);
      c.fillStyle=tonal8(c,[mid-2,floor-6,mid,floor],[[0,'rgba(189,115,63,.27)'],[.38,'rgba(230,154,89,.60)'],[.69,'rgba(241,178,119,.48)'],[1,'rgba(156,87,50,.34)']]);polyFill(c,lidBand);c.restore();
      const rise=fold.map(([x,y])=>[x,y-.45]);
      ink(rise,8.4,'rgba(198,131,76,.16)');
      ink(rise,5.6,'rgba(221,150,88,.21)');
      const depths=i?[.42,1.47,2.12,2.38,2.24,1.73,.37]:[.12,.70,1.52,2.37,2.87,2.12,.46];
      const padded=lower.map(([x,y],j)=>[x,y+depths[j]*(1-.48*blink)]);
      const roll=curvePts(lower,35).concat(curvePts(padded.slice().reverse(),35));
      const end=i?lower[0]:lower[6],far=i?lower[6]:lower[0];
      c.fillStyle=tonal8(c,[...end,...far],[[0,'rgba(249,210,193,.7)'],[.29,'rgba(255,215,207,.82)'],[.64,'rgba(247,189,188,.6)'],[1,'rgba(225,151,135,.26)']]);polyFill(c,roll);
      const rim=lower.map(([x,y],j)=>[x,y+.64*depths[j]]);
      brushEdge(rim,i?[.35,1.05,.62,.37,.26,.27,.01]:[.05,.31,.44,.51,.68,.82,.10],
        i?'rgba(218,173,167,.8)':'rgba(224,172,161,.78)');
      const rose=eye.bag.map(([x,y])=>[x,y+.78]);
      ink(rose,2.9,i?'rgba(223,136,100,.44)':'rgba(228,145,121,.41)');
      ink(eye.bag.map(([x,y])=>[x,y-.65]),1.9,'rgba(255,222,204,.63)');
      ink(eye.bag,1.04,'rgba(147,78,58,.82)');
      c.restore();
    }
    if(blink<.995){
      c.save();path8(c,lid);c.clip();
      const referenceY=eye.iris[1];
      const rise=i?.49:0.04,span=i?6.3:5.45,startY=referenceY-(i?3.25:1.9),startX=eye.iris[0];
      c.fillStyle=tonal8(c,[startX,startY,startX+span*rise,startY+span],[[0,'#77767e'],[.34,'#bfc4d2'],[.56,'#e7e8ef'],[.84,'#faf6f4'],[1,'#e5d4d3']]);c.fill();
      const x=eye.iris[0]-3.1*look-1.25*startle,y=referenceY+.95*look,r=eye.r*(1-.11*startle);
      c.fillStyle='#302520';c.beginPath();c.ellipse(x,y,r,r*1.08,-.14,0,7);c.fill();
      c.fillStyle=tonal8(c,[x-1,y-r,x+1,y+r],[[0,'#2d231f'],[.41,'#35271e'],[.77,'#6b4c33'],[1,'#4a3025']]);
      c.beginPath();c.ellipse(x,y-.25,r-.76,r*.98,-.13,0,7);c.fill();
      c.fillStyle='#261d1a';c.beginPath();c.ellipse(x+.14,y-.65,r*.48,r*.55,-.2,0,7);c.fill();
      c.fillStyle='rgba(181,139,85,.78)';c.beginPath();c.ellipse(x-2.9,y+2.05,1.12,.78,-.54,0,7);c.fill();
      c.fillStyle='rgba(255,250,234,.96)';c.beginPath();c.ellipse(x+1.28,y-.94,1.01,.85,-.38,0,7);c.fill();c.restore();
    }
    const upperInk=i?upper.concat([eye.tail]):[eye.tail].concat(upper);
    const upperWidths=i?[.20,2.33,2.81,2.66,2.60,2.24,1.75,.08]:[.12,.98,2.10,2.59,2.66,2.33,1.91,.35];
    const tailColor=tonal8(c,[eye.upper[0][0],0,eye.upper[6][0],0],i?[[0,'#60473a'],[.18,'#302824'],[.39,'#201d1b'],[.60,'#2e2720'],[.77,'#392b23'],[.86,'#30241f'],[1,'#6d5034']]:[[0,'#806145'],[.15,'#5c4938'],[.40,'#322721'],[.55,'#26211d'],[.64,'#352821'],[.79,'#231d1a'],[.90,'#3e2e25'],[1,'#70513d']]);
    if(powder>0){
      c.save();c.globalAlpha=powder;
      // 眼角一笔窝墨，先衬略宽的暖墨，再叠最窄的浓墨心。
      brushEdge(upperInk.map(([x,y])=>[x,y+.21]),upperWidths.map(w=>w*2.0),'rgba(130,92,65,.28)');
      brushEdge(upperInk.map(([x,y])=>[x,y-.04]),upperWidths.map(w=>w*1.48),'rgba(96,66,49,.40)');c.restore();
    }
    brushEdge(upperInk,upperWidths,tailColor);
    if(powder>0){
      c.save();c.globalAlpha=powder;
      const lifted=upperInk.slice(1,7);
      brushEdge(lifted.map(([x,y],j)=>[x,y-.48+.10*Math.cos(j*1.7)]),[.03,.24,.45,.17,.37,.02],'rgba(138,103,68,.53)');c.restore();
    }
    if(i&&powder>0){
      c.save();c.globalAlpha=powder*(1-.75*blink);
      const hood=fold.slice(2).map(([x,y])=>[x,y+.6]);
      brushEdge(hood,[.05,.67,1.63,1.79,.28],'rgba(120,81,51,.77)');c.restore();
    }
    const moist=tonal8(c,[lower[0][0],0,lower[6][0],0],i?[[0,'#624a3d'],[.21,'#7d6052'],[.57,'#73564a'],[.84,'#4f4039'],[1,'#68534b']]:[[0,'#766154'],[.29,'#5c463e'],[.63,'#6b4d44'],[.86,'#795649'],[1,'#976a54']]);
    brushEdge(lower,i?[.76,1.58,1.20,1.32,1.65,1.55,.36]:[.40,1.38,1.72,1.42,1.25,1.59,.62],moist);
    if(!i&&powder>0){
      c.save();c.globalAlpha=powder*(1-.80*blink);
      const inner=lower.slice(-2).map(([x,y])=>[x-.25,y+.28]);
      inner.push([409.6,246.4],[408.9,247.9]);
      brushEdge(inner,[.04,1.16,.91,.02],'rgba(135,80,58,.68)');c.restore();
    }
    ink(fold,1.20,'rgba(116,69,44,.86)',{ti:.35,to:.30});
    const brow=eye.brow.map(([x,y],j)=>[x,y-startle*(3.3+2.0*Math.sin(Math.PI*j/6))]);
    // 眉腰留浓，眉头和鬓边的干锋有各自的轻重；墨晕仅漫出约半个纸上像素。
    const xb=brow[0][0],xe=brow[6][0];
    const browTone=tonal8(c,[xb,0,xe,0],i?[[0,'rgba(124,90,65,.12)'],[.08,'rgba(101,76,58,.56)'],[.22,'rgba(68,52,44,.91)'],[.45,'#41372f'],[.70,'#3c302b'],[.82,'#534337'],[1,'rgba(105,78,60,.42)']]:[[0,'rgba(117,80,56,.32)'],[.12,'rgba(80,60,45,.77)'],[.32,'#46392e'],[.46,'#4d3c32'],[.62,'#3b2e28'],[.79,'#493930'],[.94,'rgba(82,64,53,.85)'],[1,'rgba(132,98,73,.25)']]);
    const bw=i?[.56,2.65,3.56,3.64,3.39,1.81,.25]:[.26,1.72,3.14,3.60,3.51,2.18,.55];
    if(powder>0){
      c.save();c.globalAlpha=powder;
      brushEdge(brow.map(([x,y])=>[x,y+.3]),bw.map(w=>w*1.6),'rgba(129,93,67,.19)');
      brushEdge(brow.map(([x,y])=>[x,y-.13]),bw.map(w=>w*1.30),'rgba(103,79,64,.29)');c.restore();
    }
    brushEdge(brow,bw,browTone);
    const spine=brow.slice(1,6).map(([x,y],j)=>[x,y-.28+.13*Math.sin(j*2.2)]);
    brushEdge(spine,[.05,.76,1.24,1.08,.04],'rgba(58,46,40,.69)');
    if(powder>0){
      c.save();c.globalAlpha=powder;
      const silk=brow.slice(2).map(([x,y],j)=>[x+.06,y+.49+.18*Math.sin(j*2)]);
      brushEdge(silk,[.06,.48,.30,.18,.04],'rgba(124,96,77,.45)');
      const root=i?brow.slice(0,3):brow.slice(-3).reverse();
      for(const [offset,thickness] of [[-.48,.31],[.47,.23]]){
        brushEdge(root.map(([x,y],j)=>[x+(j===0?(i?1:-1):0),y+offset*(1.8-j*.48)]),[.06,thickness,.03],'rgba(105,77,58,.42)');
      }
      c.restore();
    }
  });
  const P=(a,b)=>a.map(([x,y],i)=>[lerp(x,b[i][0],startle),lerp(y,b[i][1],startle)]);
  const l=420.5-.4*joy,r=448.8+.35*joy;
  const top=P([[l,285.9],[423.4,283.3],[429.2,281.65],[432,281.47],[434.5,281.98],[437.7,280.6],[442.3,280.1],[r,280.5]],
              [[429,284],[429.9,281.6],[431.9,279.4],[433.6,278.6],[435,278.3],[436.3,278.5],[438.3,279.3],[440,282]]);
  const bottom=P([[r,280.5],[448.4,285.6],[445.3,290.1],[440.0,292.6],[433.4,294.4],[429.1,294.2],[423.6,291.3],[l,285.9]],
                 [[440,282],[441.1,286],[440.9,290.2],[438.5,293.8],[435.5,295],[432.6,294.4],[430.3,291.4],[429,284]]);
  const lip=curvePts(top,34).concat(curvePts(bottom,34));
  if(pink>0){
    c.save();c.globalAlpha=.96*pink;
    c.fillStyle=tonal8(c,[430,280,435,295],[[0,'#ae4939'],[.17,'#ce493d'],[.35,'#ec6050'],[.54,'#cc453c'],[.71,'#e6574b'],[.87,'#ed7a63'],[1,'#ba6658']]);polyFill(c,lip);
    c.save();path8(c,lip);c.clip();
    c.globalAlpha*=1-startle;
    // 唇弓的薄朱从高点向两角收暗，浓浅落在每瓣的位置上。
    for(const [x,y,rx,ry,stops] of [
      [429.0,283.75,6.8,1.75,[[0,'rgba(250,109,82,.97)'],[.54,'rgba(249,99,73,.81)'],[1,'rgba(243,91,67,0)']]],
      [439.6,282.55,7.7,1.8,[[0,'rgba(252,124,93,.94)'],[.52,'rgba(249,103,76,.72)'],[1,'rgba(242,91,64,0)']]],
      [434.4,282.1,2.5,1.3,[[0,'rgba(184,60,47,.72)'],[1,'rgba(197,66,51,0)']]],
      [445.8,281.1,3.9,2.2,[[0,'rgba(160,76,57,.74)'],[1,'rgba(193,77,57,0)']]],
      [424.2,287.9,3.7,3.5,[[0,'rgba(179,65,52,.72)'],[1,'rgba(192,67,52,0)']]],
      [428.7,281.8,4.4,1.21,[[0,'rgba(208,52,46,.86)'],[.61,'rgba(215,61,50,.57)'],[1,'rgba(222,71,52,0)']]],
      [433.0,291.08,5.6,1.5,[[0,'rgba(204,54,54,.96)'],[.64,'rgba(213,62,56,.79)'],[1,'rgba(224,72,62,0)']]],
      [427.5,291.5,3.1,1.3,[[0,'rgba(249,87,64,.87)'],[1,'rgba(245,93,72,0)']]],
      [432.3,293.1,9.3,2.9,[[0,'rgba(246,142,117,.94)'],[.46,'rgba(248,125,103,.81)'],[1,'rgba(245,106,83,0)']]],
      [441.7,290.7,4.8,2.5,[[0,'rgba(247,134,110,.90)'],[1,'rgba(241,102,78,0)']]],
      [446.5,287.1,3.5,3.4,[[0,'rgba(179,55,41,.83)'],[1,'rgba(191,61,46,0)']]]
    ])blush8(c,x,y,rx,ry,stops);
    // 胭脂中的细笔顺着两片唇的转面，湿处亮、两角厚。
    const lipMarks=[
      [[[424.4,284.65],[426.3,283.93],[427.9,283.64]],[.04,.64,.08],'rgba(251,132,98,.67)'],
      [[[429.2,281.98],[430.7,282.02],[431.8,282.21]],[.08,.51,.04],'rgba(189,48,45,.69)'],
      [[[435.2,283.46],[436.4,283.08],[437.3,282.99]],[.04,.52,.06],'rgba(249,127,94,.62)'],
      [[[444.2,280.89],[445.0,280.98],[445.8,281.06]],[.06,.49,.04],'rgba(163,69,55,.50)'],
      [[[425.6,291.1],[426.1,291.55],[426.8,291.84]],[.06,.62,.08],'rgba(254,150,120,.59)'],
      [[[432.9,292.19],[433.6,292.38],[434.5,292.36]],[.08,.45,.04],'rgba(250,146,122,.74)'],
      [[[441.2,290.81],[442.4,290.22],[443.4,289.69]],[.06,.68,.05],'rgba(255,151,118,.68)']
    ];
    for(const [pts,weights,pigment] of lipMarks)brushEdge(pts,weights,pigment);
    brushEdge([[424.2,284.3],[427.4,283.6],[430.5,283.25],[432.3,283.6]],[.05,.32,.44,.04],'rgba(252,162,124,.66)');
    brushEdge([[437.4,282.15],[440.1,281.85],[442.3,281.70],[444.9,281.55]],[.05,.41,.34,.03],'rgba(255,165,127,.60)');
    c.restore();
    const opening=P([[l+1.2,285.8],[426.8,285.9],[432.4,285.6],[439.1,284.5],[445.5,282.9],[r-.8,281.6],[445.7,286.5],[439.6,288.8],[433.2,290],[427.2,290.1],[424,289]],
                    [[430.4,284],[430.8,282.2],[431.9,280.6],[434.1,279.6],[436.2,280.1],[438.3,282.1],[438.5,287.8],[436.7,291.8],[433.9,292.2],[431.7,290.4],[430.7,287.2]]);
    c.fillStyle=tonal8(c,[426,287.5,447,286],[[0,'#68362b'],[.19,'#382a25'],[.46,'#813c36'],[.73,'#71342a'],[.93,'#3d2a25'],[1,'#743927']]);polyFill(c,loop8(opening,5));
    c.globalAlpha*=1-startle;
    const tongue=loop8([[426.4,289.9],[429.3,288.55],[432.5,287.64],[434.5,287.68],[438.2,286.94],[441.5,286.55],[442.8,286.65],[441,288.15],[435.3,289.95],[431.1,290.55],[428.5,290.55]],5);
    c.fillStyle=tonal8(c,[428.5,288.2,441,287.6],[[0,'#693733'],[.18,'#ae5143'],[.39,'#e76450'],[.61,'#ee7062'],[.79,'#e36550'],[1,'#ba5443']]);polyFill(c,tongue);
    brushEdge([[430.2,289.7],[432.6,289.6],[435.5,289.3],[438.3,288.7],[439.5,288.2]],[.03,.38,.72,.52,.04],'rgba(247,164,144,.71)');
    brushEdge([[427.4,289.65],[430.5,290.35],[433.6,290.0],[436.8,289.6],[440.5,288.53],[443.0,286.65]],[.09,.65,.89,.95,.72,.06],'rgba(112,94,104,.72)');
    const teeth=loop8([[l+2,286.65],[426.6,286.3],[432.3,285.9],[439.4,284.8],[445.5,283.2],[r-1.6,282.3],[445.8,284.65],[440.2,286.13],[434,287.23],[427.6,287.63],[424.5,287.38]],5);
    c.fillStyle=tonal8(c,[424.9,0,447.1,0],[[0,'#927979'],[.15,'#abb8d1'],[.32,'#d4dced'],[.45,'#f9faf4'],[.59,'#efe8f0'],[.78,'#cfd1e4'],[.90,'#bac1d6'],[1,'#88727c']]);polyFill(c,teeth);
    brushEdge([[427.2,286.72],[430.1,286.62],[432.8,286.34],[435.2,285.89],[437.1,285.53]],[.05,.48,.71,.40,.04],'rgba(255,250,242,.90)');
    const light=[[426.6,291.9],[429.6,292.77],[432.1,292.99],[434.6,292.8],[438.1,292.08],[440.7,291.05],[442.1,290.6]];
    brushEdge(light,[.05,.46,.65,.49,.31,.53,.05],'rgba(255,174,150,.88)');
    brushEdge([[430.6,292.84],[431.5,292.98],[432.3,292.99],[433.2,292.95]],[.02,.54,.48,.02],'rgba(255,208,184,.85)');
    brushEdge([[438.9,291.68],[439.7,291.41],[440.2,291.24]],[.03,.46,.02],'rgba(255,198,172,.76)');
    c.restore();
  }
  // 唇缝、朱唇与唇周肤色分三层，不沿整张嘴勾等宽的硬边。
  const crownTone=tonal8(c,[top[0][0],0,top[7][0],0],[[0,'rgba(98,60,49,.85)'],[.17,'rgba(131,68,55,.75)'],[.34,'rgba(125,68,48,.78)'],[.48,'rgba(172,93,62,.62)'],[.58,'rgba(122,66,53,.81)'],[.78,'rgba(145,84,60,.68)'],[1,'rgba(93,58,48,.86)']]);
  brushEdge(top,[.53,.82,1.02,.74,.81,.68,.75,.33],crownTone);
  const bellyTone=tonal8(c,[bottom[7][0],0,bottom[0][0],0],[[0,'rgba(107,62,50,.83)'],[.21,'rgba(156,84,66,.69)'],[.39,'rgba(139,80,61,.82)'],[.55,'rgba(190,110,77,.65)'],[.73,'rgba(151,75,55,.75)'],[1,'rgba(98,57,46,.84)']]);
  if(powder>0){
    c.save();c.globalAlpha=powder;
    const lowerTurn=bottom.slice(1,-1).map(([x,y])=>[x,y+.37]);
    brushEdge(lowerTurn,[.06,.9,1.38,1.43,1.04,.10],'rgba(136,95,78,.41)');c.restore();
  }
  brushEdge(bottom,[.38,1.03,.96,.83,.76,1.08,.85,.42],bellyTone);
  ink(P([[410.7,281.6],[412.9,282.6],[415.7,284.1],[l,285.6],[422.4,285.9]],[[422,283.2],[424,283.9],[426.2,284.1],[428,284.5],[429.8,284]]),1.20,'rgba(108,69,56,.88)');
  ink(P([[r-.8,281.1],[451,279.4],[453.6,277.7],[455.7,276.3],[457.5,276]],[[439,282],[440.4,281.3],[441.7,280.4],[443.1,279.5],[444.1,279.6]]),1.22,'rgba(96,56,40,.88)');
  c.restore();
}
const T8OWN=[101.35,108.85];
function drawS8Panel(t,cam,TR){const x0=S8X-S8W/2,y0=S8Y-S8H/2;panelShadow(x0,y0,S8W,S8H);
  ctx.save();ctx.beginPath();ctx.rect(x0,y0,S8W,S8H);ctx.clip();ctx.drawImage(LINEN,0,0,S8W*2,S8H*2,x0,y0,S8W,S8H);ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgb(150,42,36)';ctx.fillRect(x0,y0,S8W,S8H);ctx.globalCompositeOperation='source-over';
  ctx.save();ctx.shadowColor='rgba(30,10,8,0.45)';ctx.shadowBlur=14*cam.z;ctx.shadowOffsetY=5*cam.z;ctx.drawImage(B8.paper,...PAPER_RECT8);ctx.restore();
  drawPrint8('back',t);face8(t,TR);ctx.setTransform(...TR);ctx.restore();
  ctx.strokeStyle='rgba(60,20,16,0.4)';ctx.lineWidth=1;ctx.strokeRect(x0,y0,S8W,S8H);   // 框边先画，鱼游过时压在它上面
  if(t>=T8OWN[0]&&t<=T8OWN[1]){ctx.setTransform(...TR);const p=heroPoseNow(t);splitStyle(t,cam,TR,p,null,MEDIA.s8.path,MEDIA.s8.tIn,MEDIA.s8.prev,(t,cam,TR,p)=>drawNianFish(ctx,TR,p,t));}
  ctx.setTransform(...TR);ctx.save();ctx.beginPath();ctx.rect(x0,y0,S8W,S8H);ctx.clip();drawPrint8('front',t);ctx.restore();}
function styleNian(t,cam,TR,p,clip){if(clip){ctx.save();ctx.beginPath();ctx.rect(...clip);ctx.clip();}drawNianFish(ctx,TR,p,t);if(clip)ctx.restore();}

// ---------------- 捌 的登记 ----------------
STN.push({key:'s8',cx:S8X,hw:S8W/2,x0:-4980,x1:-4400,draw:drawS8Panel,owns:t=>t>=T8OWN[0]&&t<=T8OWN[1],drawHero:()=>{},style:styleNian,prep:prepNian});
LABELS.push([S8X,S8W,S8H,'捌','莲年有余','清 · 杨柳青木版年画']);
LIGHTS.push({x:S8X,y:-10,r:600,k:t=>smooth(98.8,100.8,t)});
// 游进来：顺着停住时那一兜的脊线倒着游（从尾尖那头进来，一路弯进娃娃怀里），越游越慢，正好停在第一块色版压下去之前
{const P=curvePts(SP8,260);const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const D=S[S.length-1];
 const at=s=>{let i=1;while(i<S.length-1&&S[i]<s)i++;const a=(s-S[i-1])/((S[i]-S[i-1])||1);return[lerp(P[i-1][0],P[i][0],a),lerp(P[i-1][1],P[i][1],a)];};
 const T0=101.3,TA=103.75,a=94*(TA-T0)/D,g=u=>a*u+(3-2*a)*u*u+(a-2)*u*u*u;
 for(let k=1;T0+0.15*k<TA-0.01;k++){const t=T0+0.15*k;const q=at(D*(1-g((t-T0)/(TA-T0))));GK.push([t,S8X+q[0],S8Y+q[1]]);}
 const fx=SP8[0][0]-SP8[1][0],fy=SP8[0][1]-SP8[1][1],fl=Math.hypot(fx,fy);const H=d=>[S8X+M8[0]+fx/fl*d,S8Y+M8[1]+fy/fl*d];
 // 停住以后鱼头沿着朝向极慢地往前蹭一点点；一扭，顺着鱼头往左上窜，再拐向左边
 GK.push([TA,...H(0)],[104.4,...H(0.6)],[105.2,...H(1.3)],[106.0,...H(2.0)],[106.7,...H(2.6)],[107.15,...H(3.2)],
   [107.35,...H(16)],[107.55,...H(40)],[107.8,S8X-150,-92],[108.1,S8X-200,-105],[108.5,S8X-262,-100],[109.0,S8X-330,-78],[109.6,-5100,-22]);}
HL.push([101.2,150],[102.9,L8],[107.6,L8],[109.0,190],[110.4,140]);
// 被抱着的时候几乎不动；点睛以后尾巴轻轻摆一下（活了），然后猛地一扭
const flick8=t=>smooth(105.92,106.08,t)*(1-smooth(106.22,106.55,t));
HAMP.push(t=>(1-0.92*smooth(103.5,103.8,t)*(1-smooth(106.7,106.85,t))*(1-0.62*flick8(t)))*(1+1.6*smooth(106.75,106.9,t)*(1-smooth(107.3,107.9,t))));
HFB.push(t=>0.9*flick8(t)+3.0*smooth(106.75,106.9,t)*(1-smooth(107.4,108.0,t)));
for(const tc of T8C)SHAKES.push([tc,2.5]);
CK.push({t:101.2,x:S8X+60,y:0,z:1.55,f:0.4,ox:-40},{t:102.5,x:S8X+4,y:2,z:2.5},{t:105.1,x:S8X,y:S8Y,z:2.67},{t:107.1,x:S8X,y:S8Y,z:2.74},{t:108.2,x:S8X-70,y:-20,z:1.6,f:0.4,ox:-60},{t:109.4,z:1.2,f:1,ox:-150,oy:-10});
