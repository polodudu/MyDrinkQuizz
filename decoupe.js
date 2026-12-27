/* Détourage de la tête, calculé dans le téléphone : aucune photo n'est envoyée.
   1. repère le visage (menton, mâchoire)  2. sépare la personne du fond  3. garde cheveux + visage, coupe sous le menton. */
const Decoupe=(()=>{
const JAW=[132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361],
OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
const base=new URL('vision/',document.baseURI).href;
const script=s=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=base+s;e.crossOrigin='anonymous';e.onload=ok;e.onerror=()=>{e.remove();no(Error('chargement '+s))};document.head.append(e)});
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let mesh,seg,ready;
async function load(){await script('face_mesh/face_mesh.js');mesh=new FaceMesh({locateFile:f=>base+'face_mesh/'+f});mesh.setOptions({maxNumFaces:1,refineLandmarks:false,minDetectionConfidence:.5,minTrackingConfidence:.5});await mesh.initialize();
await script('selfie/selfie_segmentation.js');seg=new SelfieSegmentation({locateFile:f=>base+'selfie/'+f});seg.setOptions({modelSelection:0});await seg.initialize()}
const prepare=()=>ready||(ready=load().catch(e=>{ready=null;throw e}));
const run=async(m,image)=>{let r=null;m.onResults(x=>r=x);m.reset();await m.send({image});return r};
async function points(src){const W=src.width,H=src.height;
for(const k of[1,.7,.5]){const w=W*k,h=H*k,x=(W-w)/2,y=(H-h)*(k==1?0:.35),c=cnv(Math.round(w),Math.round(h));c.getContext('2d').drawImage(src,-x,-y);const r=await run(mesh,c),l=r&&r.multiFaceLandmarks&&r.multiFaceLandmarks[0];if(l)return l.map(p=>[p.x*w+x,p.y*h+y])}
return null}
async function head(src){await prepare();const pts=await points(src);if(!pts)return null;
const a=Math.atan2(pts[263][1]-pts[33][1],pts[263][0]-pts[33][0]),cos=Math.cos(-a),sin=Math.sin(-a),cx=(pts[10][0]+pts[152][0])/2,cy=(pts[10][1]+pts[152][1])/2,fh=Math.hypot(pts[10][0]-pts[152][0],pts[10][1]-pts[152][1]);
const N=640,k=N/(fh*2.5),ox=N/2,oy=N*.56,P=pts.map(([x,y])=>{x-=cx;y-=cy;return[(x*cos-y*sin)*k+ox,(x*sin+y*cos)*k+oy]});
const c=cnv(N,N),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#888';g.fillRect(0,0,N,N);g.imageSmoothingQuality='high';g.translate(ox,oy);g.rotate(-a);g.scale(k,k);g.drawImage(src,-cx,-cy);g.setTransform(1,0,0,1,0,0);
const r=await run(seg,c),m=cnv(N,N),mg=m.getContext('2d',{willReadFrequently:true});mg.drawImage(r.segmentationMask,0,0,N,N);const M=mg.getImageData(0,0,N,N).data;
/* zone permise : au-dessus de la mâchoire, cheveux arrondis sur les côtés */
const z=cnv(N,N),zg=z.getContext('2d',{willReadFrequently:true}),low=N*.006,L=P[234],R=P[454],fw=R[0]-L[0],J=JAW.slice(2,-2).map(i=>[P[i][0],P[i][1]+low*(1+2*Math.max(0,(P[i][1]-P[172][1])/(P[152][1]-P[172][1])))]);
zg.filter='blur(1.5px)';zg.beginPath();zg.moveTo(-9,-9);zg.lineTo(-9,L[1]);zg.lineTo(L[0]-fw*.55,L[1]);zg.quadraticCurveTo(L[0]-fw*.42,J[0][1],J[0][0],J[0][1]);J.forEach(p=>zg.lineTo(...p));zg.quadraticCurveTo(R[0]+fw*.42,J.at(-1)[1],R[0]+fw*.55,R[1]);zg.lineTo(N+9,R[1]);zg.lineTo(N+9,-9);zg.fill();
const Z=zg.getImageData(0,0,N,N).data,o=cnv(N,N),og=o.getContext('2d',{willReadFrequently:true});og.filter='blur(3px)';og.beginPath();OVAL.forEach((i,n)=>og[n?'lineTo':'moveTo'](...P[i]));og.fill();const O=og.getImageData(0,0,N,N).data;
const A=new Float32Array(N*N);for(let i=0;i<N*N;i++){let v=(M[i*4+3]*M[i*4]/65025-.45)/.35;v=Math.max(0,Math.min(1,v));v=v*v*(3-2*v);A[i]=Math.max(v,O[i*4+3]/255)*Z[i*4+3]/255}
/* ne garder que le morceau qui contient le visage */
const seen=new Uint8Array(N*N),st=[Math.round(P[1][1])*N+Math.round(P[1][0])];seen[st[0]]=1;let x0=N,x1=0,y0=N,y1=0;while(st.length){const i=st.pop(),x=i%N,y=(i-x)/N;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;for(const[j,ok]of[[i-1,x>0],[i+1,x<N-1],[i-N,y>0],[i+N,y<N-1]])if(ok&&!seen[j]&&A[j]>.04){seen[j]=1;st.push(j)}}
const D=g.getImageData(0,0,N,N);for(let i=0;i<N*N;i++)D.data[i*4+3]=seen[i]?A[i]*255:0;g.putImageData(D,0,0);
return fin(c,x0,y0,x1-x0+1,y1-y0+1)}
function fin(c,x,y,w,h){const s=Math.min(1,360/h,340/w),o=cnv(Math.round(w*s),Math.round(h*s)),g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,x,y,w,h,0,0,o.width,o.height);return o.toDataURL('image/webp',.86)}
return{prepare,head,fin}})();
