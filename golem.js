/* LA STATUE VIVANTE : corps articulé (golem.bin) et ses attitudes. L'avant est vers +z, les pieds à y = 0. */
import*as T from'./three.min.js';
const OS=[[0,86,0],[0,98,0],[0,160,1],[24,139,0],[-24,139,0],[44,118,-1],[-44,118,-1],[9.7,84,0],[-9.7,84,0],[12.5,47,2],[-12.5,47,2]],PA=[-1,0,1,1,1,3,4,0,0,7,8];
export const POSE={
repos:{bz:.42,ax:-.12},rugir:{bx:-2.55,bz:-.1,ax:-.2,tx:-.42,to:-.2,cu:-.12,ge:.2},prise:{to:.75,ha:.25,bx:-.75,bz:.5,ax:-.35,cu:-.95,ge:1.450,y:-20,tx:-.35},porte:{bx:-2.780,bz:.5,ax:-.12,to:-.12,tx:-.3},
lance:{to:.62,bx:-1.050,bz:.4,ax:-.08,cu:-.25,ge:.4,y:-3},plie:{to:.55,cu:-1.150,ge:1.900,ha:.2,y:-31,bx:.75,bz:.3,tx:-.3},vol:{bx:-2.100,bz:-.35,cu:-.45,ge:.85,to:.12},recul:{to:-.4,bx:-1.100,bz:-.5,tx:-.3,cu:.15,ge:.25}};
const CL=['ha','to','tx','bx','bz','ax','cu','ge','y'];
export const mele=(a,b,k)=>{const o={};CL.forEach(c=>o[c]=(a[c]||0)+((b[c]||0)-(a[c]||0))*k);return o};
export const pas=f=>{const s=Math.sin(f),c=Math.cos(f);return{to:.13,bz:.36,ax:-.35,marche:s,ge0:Math.max(0,c)*.95,ge1:Math.max(0,-c)*.95,y:-3+Math.abs(s)*-3.500}};
export async function golem(){const r=await fetch('golem.bin?v=1');if(!r.ok)throw Error('golem');const b=await r.arrayBuffer(),[n,m]=new Uint32Array(b,0,2);let p=8;const P=new Int16Array(b,p,n*3);p+=n*6;const C=new Uint8Array(b,p,n*3);p+=n*3;const J=new Uint8Array(b,p,n*2);p+=n*2;const W=new Uint8Array(b,p,n);p+=n;p+=p%2;const I=new Uint16Array(b,p,m*3);
const g=new T.BufferGeometry,si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si[i*4]=J[i*2];si[i*4+1]=J[i*2+1];sw[i*4]=W[i]/255;sw[i*4+1]=1-W[i]/255}
g.setAttribute('position',new T.BufferAttribute(Float32Array.from(P,v=>v/100),3));g.setAttribute('color',new T.BufferAttribute(Float32Array.from(C,v=>(v/255)**1.6*.95),3));g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4));g.setIndex(new T.BufferAttribute(I,1));
const os=OS.map(()=>new T.Bone);OS.forEach((v,i)=>{const q=PA[i]<0?[0,0,0]:OS[PA[i]];os[i].position.set(v[0]-q[0],v[1]-q[1],v[2]-q[2]);if(PA[i]>=0)os[PA[i]].add(os[i])});
const s=new T.SkinnedMesh(g,new T.MeshBasicMaterial({vertexColors:true}));s.add(os[0]);s.updateMatrixWorld(true);s.bind(new T.Skeleton(os));s.frustumCulled=false;const G=new T.Group;G.add(s);
/* yeux qui s'allument */
const mo=new T.MeshBasicMaterial({color:'#ff8a2a',toneMapped:false}),ha=document.createElement('canvas');ha.width=ha.height=64;{const x=ha.getContext('2d'),q=x.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,'rgba(255,170,70,1)');q.addColorStop(.3,'rgba(255,110,30,.45)');q.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=q;x.fillRect(0,0,64,64)}
const mh=new T.SpriteMaterial({map:new T.CanvasTexture(ha),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}),oeil=[-1,1].map(q=>{const e=new T.Mesh(new T.SphereGeometry(1.900,10,8),mo),h=new T.Sprite(mh);e.position.set(q*4.900,15.200,14.400);h.scale.setScalar(20);h.position.set(q*4.900,15.200,17);os[2].add(e,h);return h});
let der=POSE.repos;const pose=o=>{der=o;const v=c=>o[c]||0,mm=o.marche||0;os[0].position.y=86+v('y');os[0].rotation.x=v('ha');os[1].rotation.x=v('to');os[1].rotation.y=mm*.16;os[2].rotation.x=v('tx');os[2].rotation.y=-mm*.1;[1,-1].forEach((q,i)=>{os[3+i].rotation.set(v('bx')+q*mm*.75,0,-q*v('bz'));os[5+i].rotation.set(v('ax')-Math.abs(mm)*.2,0,0);os[7+i].rotation.x=v('cu')-v('ha')-q*mm*.62;os[9+i].rotation.x=v('ge')+(i?v('ge1'):v('ge0'))})};pose(POSE.repos);
const A=new T.Vector3,B=new T.Vector3;return{G,pose,der:()=>der,yeux(k){oeil.forEach(h=>h.scale.setScalar(20*k))},mains(o){G.updateMatrixWorld(true);A.set(13,-27,8).applyMatrix4(os[5].matrixWorld);B.set(-13,-27,8).applyMatrix4(os[6].matrixWorld);return o.copy(A).add(B).multiplyScalar(.5)}}}
