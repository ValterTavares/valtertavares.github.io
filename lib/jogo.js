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
