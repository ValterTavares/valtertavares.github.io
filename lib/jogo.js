// Aspecto «Jogo» do 3D (só visual: não altera estrada, bermas, trajectória nem notas)
export function suavizar(Z,info,xy){
  const nx=info.nx,ny=info.ny,st=info.step;
  let A=Float32Array.from(Z),B=new Float32Array(Z.length);
  for(let it=0;it<2;it++){   // relevo à volta: tira o ruído fino do LiDAR
    for(let i=0;i<ny;i++)for(let j=0;j<nx;j++){const k=i*nx+j,l=j>0?k-1:k,r=j<nx-1?k+1:k;B[k]=(A[l]+2*A[k]+A[r])/4}
    for(let i=0;i<ny;i++)for(let j=0;j<nx;j++){const k=i*nx+j,u=i>0?k-nx:k,d=i<ny-1?k+nx:k;A[k]=(B[u]+2*B[k]+B[d])/4}
  }
  const hz=(X,Y)=>{const fx=(X-info.x0)/st,fy=(info.y1-Y)/st;const j=Math.max(0,Math.min(nx-2,Math.floor(fx))),i=Math.max(0,Math.min(ny-2,Math.floor(fy))),u=fx-j,v=fy-i;return A[i*nx+j]*(1-u)*(1-v)+A[i*nx+j+1]*u*(1-v)+A[(i+1)*nx+j]*(1-u)*v+A[(i+1)*nx+j+1]*u*v};
  const n=xy.length;let P=new Float32Array(n),Q=new Float32Array(n);
  for(let i=0;i<n;i++)P[i]=hz(xy[i][0],xy[i][1]);
  for(let it=0;it<4;it++){   // perfil da estrada: liso ao longo do comprimento (±12 m por passagem)
    for(let i=0;i<n;i++){let s=0,c=0;for(let k=-6;k<=6;k++){const q=i+k;if(q>=0&&q<n){s+=P[q];c++}}Q[i]=s/c}
    [P,Q]=[Q,P]}
  const R=14,rw=5.0,best=new Float32Array(Z.length).fill(1e9),bz=new Float32Array(Z.length);
  for(let m=0;m<n;m++){const X=xy[m][0],Y=xy[m][1];
    const j0=Math.max(0,Math.floor((X-R-info.x0)/st)),j1=Math.min(nx-1,Math.ceil((X+R-info.x0)/st)),i0=Math.max(0,Math.floor((info.y1-(Y+R))/st)),i1=Math.min(ny-1,Math.ceil((info.y1-(Y-R))/st));
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const dx=info.x0+j*st-X,dy=info.y1-i*st-Y,d=Math.hypot(dx,dy),k=i*nx+j;if(d<best[k]){best[k]=d;bz[k]=P[m]}}}
  const out=new Float32Array(Z.length);
  for(let k=0;k<Z.length;k++){const d=best[k];let w=d<=rw?1:d>=R?0:(R-d)/(R-rw);w=w*w*(3-2*w);out[k]=A[k]*(1-w)+bz[k]*w}
  return out}
export function ceu(THREE){const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
  gr.addColorStop(0,'#2f6fb8');gr.addColorStop(.5,'#78aee3');gr.addColorStop(.78,'#cfe3f3');gr.addColorStop(1,'#f4ead8');g.fillStyle=gr;g.fillRect(0,0,4,256);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
export function luz(THREE,sc,ren){
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
  sc.add(new THREE.HemisphereLight(0xdcebff,0x9a8a70,.85));
  const dl=new THREE.DirectionalLight(0xfff0d8,1.05);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);
  const sh=dl.shadow.camera;sh.left=-16;sh.right=16;sh.top=16;sh.bottom=-16;sh.near=1;sh.far=400;dl.shadow.bias=-.0004;dl.shadow.normalBias=.15;
  sc.add(dl);sc.add(dl.target);const off=new THREE.Vector3(-70,80,45);
  return {dl,seguir:p=>{dl.target.position.copy(p);dl.position.copy(p).add(off);dl.target.updateMatrixWorld();dl.updateMatrixWorld()}}}
export function poeira(THREE,sc){
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
  const tex=new THREE.CanvasTexture(c),N=44,S=[];
  for(let i=0;i<N;i++){const m=new THREE.SpriteMaterial({map:tex,color:0xe6d6b4,transparent:true,depthWrite:false,opacity:0}),s=new THREE.Sprite(m);s.visible=false;s.userData={l:0};sc.add(s);S.push(s)}
  let st={x:0,y:0,z:0,fx:0,fz:1,v:0,t:0},acc=0,last=performance.now(),idx=0;
  return {estado(p,ry,v){st={x:p.x,y:p.y,z:p.z,fx:Math.sin(ry),fz:Math.cos(ry),v,t:performance.now()}},
   tick(){const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
    const v=now-st.t>200?0:st.v;
    if(v>6){acc+=dt*Math.min(55,v*1.6);while(acc>=1){acc--;const s=S[idx++%N],d=s.userData,lat=(Math.random()-.5)*1.2;
      s.position.set(st.x-st.fx*1.9-st.fz*lat,st.y+.25,st.z-st.fz*1.9+st.fx*lat);
      d.l=1.7;d.vx=-st.fx*v*.1+(Math.random()-.5)*.8;d.vz=-st.fz*v*.1+(Math.random()-.5)*.8;d.vy=.55+Math.random()*.4;d.s0=1.6;d.k=Math.min(1,v/22);s.visible=true}}
    S.forEach(s=>{const d=s.userData;if(d.l<=0){s.visible=false;return}d.l-=dt;const a=Math.max(0,d.l/1.7);
      s.position.x+=d.vx*dt;s.position.z+=d.vz*dt;s.position.y+=d.vy*dt;d.vx*=.97;d.vz*=.97;
      const sz=d.s0+(1-a)*4.4;s.scale.set(sz,sz*.8,1);s.material.opacity=.7*a*d.k})}}}

// v94: árvores reais (LiDAR DGT, classe 5): posição, altura e raio da copa medidos; desenho simples (tronco + copa)
export async function arvores(THREE,sc,P3,VE,url){
  const d=await (await fetch(url)).json(),A=d.arvores||[];if(!A.length)return null;
  const n=A.length,g=new THREE.Group();
  const tG=new THREE.CylinderGeometry(.5,.7,1,5);tG.translate(0,.5,0);
  const cG=new THREE.IcosahedronGeometry(1,0);
  const tM=new THREE.MeshLambertMaterial({color:0x5a4632});
  const cM=new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true});
  const T=new THREE.InstancedMesh(tG,tM,n),C=new THREE.InstancedMesh(cG,cM,n);
  const PX=new Float32Array(n),PZ=new Float32Array(n),MT=[],MC=[];
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),col=new THREE.Color();
  let rnd=12345;const rr=()=>(rnd=(rnd*16807)%2147483647)/2147483647;
  for(let k=0;k<n;k++){const [x,y,h,r,dr]=A[k],b=P3(x,y,0);
    // copa limitada para não tapar a estrada (o eixo está a dr m; meia estrada + folga = 4,5 m)
    const tr=Math.max(.08,Math.min(.15,h*.008)),cr=Math.max(.7,Math.min(r,3.2,(dr||99)-4.5)),ch=Math.max(1.5,Math.min(h*.55,cr*3.2,h-1));
    q.setFromAxisAngle(new THREE.Vector3(0,1,0),rr()*6.28);
    s.set(tr*2,(h-ch*.8)/VE,tr*2);p.set(b.x,b.y,b.z);m.compose(p,q,s);T.setMatrixAt(k,m);MT.push(m.clone());PX[k]=b.x;PZ[k]=b.z;
    s.set(cr,ch*.5/VE,cr);p.set(b.x,b.y+(h-ch*.5)/VE,b.z);m.compose(p,q,s);C.setMatrixAt(k,m);MC.push(m.clone());
    col.setHSL(.22+rr()*.09,.30+rr()*.15,.27+rr()*.10);C.setColorAt(k,col)}
  T.instanceMatrix.needsUpdate=C.instanceMatrix.needsUpdate=true;if(C.instanceColor)C.instanceColor.needsUpdate=true;
  C.castShadow=false;T.castShadow=false;C.receiveShadow=false;   // a sombra só existe num quadrado à volta do carro; as das árvores apareciam enormes à passagem
  // árvores entre a câmara e o carro ficam escondidas (para não taparem a vista)
  const Z0=new THREE.Matrix4().makeScale(0,0,0);let hid=new Set(),hT=new Set(),fr=0;
  g.userData.ocultar=(c,a)=>{if((fr++)%6)return;const ax=a.x,az=a.z,dx=c.x-ax,dz=c.z-az,L2=dx*dx+dz*dz||1,nh=new Set();
    for(let k=0;k<n;k++){const px=PX[k]-ax,pz=PZ[k]-az;let t=(px*dx+pz*dz)/L2;if(t<.03||t>1.05)continue;const ex=px-dx*t,ez=pz-dz*t,lim=hid.has(k)?20:12;if(ex*ex+ez*ez<lim)nh.add(k)}   // v122: só as que tapam mesmo o carro (3,5 m; 4,5 m para voltar a aparecer, sem pisca-pisca)
    let ch=false;hid.forEach(k=>{if(!nh.has(k)){C.setMatrixAt(k,MC[k]);ch=true}});nh.forEach(k=>{if(!hid.has(k)){C.setMatrixAt(k,Z0);ch=true}});   // v122: só a copa desaparece; o tronco fica
    // troncos e copas coladas à câmara (vista de fora) também saem da frente
    if(L2>225){const nT=new Set();for(let k=0;k<n;k++){const ex=PX[k]-c.x,ez=PZ[k]-c.z,q=ex*ex+ez*ez;if(q<(hT.has(k)?400:289)&&Math.abs(MT[k].elements[13]-c.y)<30)nT.add(k)}
      let cT=false;hT.forEach(k=>{if(!nT.has(k)){T.setMatrixAt(k,MT[k]);if(!nh.has(k))C.setMatrixAt(k,MC[k]);cT=true}});nT.forEach(k=>{if(!hT.has(k)){T.setMatrixAt(k,Z0);cT=true}C.setMatrixAt(k,Z0)});if(cT){T.instanceMatrix.needsUpdate=true;ch=true}hT=nT}
    hid=nh;if(ch){C.instanceMatrix.needsUpdate=true}};
  g.add(T,C);sc.add(g);return g}

// v122: edifícios (LiDAR classe 6) como volumes simples: paredes claras, telhado com a cor média da ortofoto
export async function edificios(THREE,sc,P3,VE,url){
  const d=await (await fetch(url)).json(),E=d.edificios||[];if(!E.length)return null;const g=new THREE.Group();
  for(const e of E){const B=e.p.map(q=>P3(q[0],q[1],0)),yb=Math.min(...B.map(b=>b.y))-.5/VE,yt=Math.max(...B.map(b=>b.y))+e.h/VE,pw=[],pr=[];
    for(let k=0;k<4;k++){const a=B[k],b=B[(k+1)%4];pw.push(a.x,yb,a.z,b.x,yb,b.z,b.x,yt,b.z,a.x,yb,a.z,b.x,yt,b.z,a.x,yt,a.z)}
    pr.push(B[0].x,yt,B[0].z,B[1].x,yt,B[1].z,B[2].x,yt,B[2].z,B[0].x,yt,B[0].z,B[2].x,yt,B[2].z,B[3].x,yt,B[3].z);
    const gw=new THREE.BufferGeometry();gw.setAttribute('position',new THREE.Float32BufferAttribute(pw,3));gw.computeVertexNormals();
    const gr=new THREE.BufferGeometry();gr.setAttribute('position',new THREE.Float32BufferAttribute(pr,3));gr.computeVertexNormals();
    const c=e.cor||[150,120,100],w=new THREE.Mesh(gw,new THREE.MeshLambertMaterial({color:0xd8d0c2,side:THREE.DoubleSide})),r=new THREE.Mesh(gr,new THREE.MeshLambertMaterial({color:new THREE.Color(c[0]/255,c[1]/255,c[2]/255),side:THREE.DoubleSide}));
    w.castShadow=r.castShadow=true;g.add(w,r)}
  sc.add(g);return g}
