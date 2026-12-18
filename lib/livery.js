// Pintura do X3 (maqueta Graph Cover): as vistas da maqueta são projectadas no modelo 3D, por cima de uma base branca mate.
// Aproximação visual: lado direito, lado esquerdo, capot (de cima), frente e traseira.
export async function applyLivery(THREE,root,base,opt={}){
  const P=Object.assign({zf:1.7,zr:-1.8,y0:0.3,y1:1.0,hx:0.62,hz0:1.75,hz1:-0.1,hy0:0.1,hy1:1.1,flip:false},opt);
  const L=new THREE.TextureLoader();
  const T=n=>new Promise((ok,ko)=>L.load(base+n,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;ok(t)},undefined,ko));
  const [tD,tE,tT,tR,tF]=await Promise.all(['lado_dir.png','lado_esq.png','topo.png','tras.png','frente.png'].map(T));
  root.updateWorldMatrix(true,true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();
  const U={tD:{value:tD},tE:{value:tE},tT:{value:tT},tR:{value:tR},tF:{value:tF},
    S:{value:new THREE.Vector4(P.zf,P.zr,P.y0,P.y1)},H:{value:new THREE.Vector4(P.hx,P.hz0,P.hz1,0)},R:{value:new THREE.Vector4(P.hy0,P.hy1,0,0)}};
  let n=0;
  root.traverse(o=>{if(!o.isMesh||!o.material||o.material.name!=='paint_red')return;
    const g=o.geometry.clone(),pos=g.attributes.position,nor=g.attributes.normal;const M=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),N=new THREE.Matrix3().getNormalMatrix(M);
    const pp=new Float32Array(pos.count*3),nn=new Float32Array(pos.count*3),v=new THREE.Vector3();
    for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(M);pp.set([v.x,v.y,v.z],i*3);v.fromBufferAttribute(nor,i).applyMatrix3(N).normalize();nn.set([v.x,v.y,v.z],i*3)}
    g.setAttribute('pp',new THREE.BufferAttribute(pp,3));g.setAttribute('nn',new THREE.BufferAttribute(nn,3));o.geometry=g;
    const m=new THREE.MeshStandardMaterial({color:0xf2f2f0,roughness:.62,metalness:0,name:'vinil_mate'});
    m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 pp;attribute vec3 nn;varying vec3 vP;varying vec3 vN;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nvP=pp;vN=nn;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN;uniform sampler2D tD,tE,tT,tR,tF;uniform vec4 S,H,R;')
        .replace('#include <color_fragment>',`#include <color_fragment>
{ vec3 n=normalize(vN);vec3 c=diffuseColor.rgb;
  float L=S.x-S.y,hh=S.w-S.z;
  float wx=clamp(pow(abs(n.x),2.)*1.6,0.,1.),wy=clamp(pow(max(n.y,0.),2.)*1.6,0.,1.),wf=clamp(pow(max(n.z,0.),2.)*1.6,0.,1.),wr=clamp(pow(max(-n.z,0.),2.)*1.6,0.,1.);
  vec2 uv=vec2((S.x-vP.z)/L,(S.w-vP.y)/hh);
  bool ok=uv.x>=0.&&uv.x<=1.&&uv.y>=0.&&uv.y<=1.;
  if(n.x>0.){vec4 t=texture2D(tD,uv);c=mix(c,t.rgb,ok?smoothstep(.15,.6,t.a)*wx:0.);}
  else{vec2 u2=vec2((vP.z-S.y)/L,uv.y);vec4 t=texture2D(tE,u2);bool o2=u2.x>=0.&&u2.x<=1.&&uv.y>=0.&&uv.y<=1.;c=mix(c,t.rgb,o2?smoothstep(.15,.6,t.a)*wx:0.);}
  vec2 ut=vec2((vP.x+H.x)/(2.*H.x),(H.y-vP.z)/(H.y-H.z));bool ot=ut.x>=0.&&ut.x<=1.&&ut.y>=0.&&ut.y<=1.;
  {vec4 t=texture2D(tT,ut);c=mix(c,t.rgb,ot?smoothstep(.15,.6,t.a)*wy:0.);}
  vec2 uf=vec2((vP.x+.85)/1.7,(R.y-vP.y)/(R.y-R.x));bool of=uf.x>=0.&&uf.x<=1.&&uf.y>=0.&&uf.y<=1.;
  {vec4 t=texture2D(tF,uf);c=mix(c,t.rgb,of?smoothstep(.15,.6,t.a)*wf:0.);}
  {vec2 ur=vec2((vP.x+.85)/1.7,(R.y-vP.y)/(R.y-R.x));bool orr=ur.x>=0.&&ur.x<=1.&&ur.y>=0.&&ur.y<=1.;vec4 t=texture2D(tR,ur);c=mix(c,t.rgb,orr?smoothstep(.15,.6,t.a)*wr:0.);}
  float y=vP.y,z=vP.z;
  bool roof=y>1.28&&n.y>0.45&&z<0.55&&z>-1.05;
  bool vin=roof||(y>0.35&&y<(z>0.3?0.92:1.0));
  bool rim=abs(vP.x)>0.75&&length(vec2(y-0.03,abs(z)-1.41))<0.36;
  bool orng=y<0.35&&abs(z)>1.0&&!rim;
  if(roof){vec2 ur=vec2((vP.x+H.x)/(2.*H.x),(0.55-z)/1.6);vec4 t=texture2D(tT,ur);c=mix(vec3(.95),t.rgb,smoothstep(.15,.6,t.a));}
  if(!vin)c=orng?vec3(0.80,0.20,0.01):vec3(0.012,0.014,0.017);
  diffuseColor.rgb=c;}`);};
    o.material=m;n++});
  return n}
