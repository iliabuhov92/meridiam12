(() => {
'use strict';
const root=document.getElementById('experience'), planet=document.getElementById('planet'), trigger=document.getElementById('planet-trigger'), explore=document.getElementById('explore'), arrival=document.getElementById('arrival'), hint=document.getElementById('hint');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse=()=>matchMedia('(hover: none)').matches;
let active=false, zoomStart=null, zoomed=false, loadFailed=false;
let scenePaused = false;
let departureVariant = 'horizon';
const sunlightPosition = new THREE.Vector3();
function reveal(value){active=value;planet.classList.toggle('active',value);trigger.setAttribute('aria-expanded',String(value));hint.style.opacity=value?'0':'1';}
function revealAtPointer(event) {
 if (event.pointerType !== 'mouse' || zoomed) return;
 const bounds = planet.getBoundingClientRect();
 const x = (event.clientX - bounds.left) / bounds.width - .5;
 const y = (event.clientY - bounds.top) / bounds.height - .5;
 reveal(x * x + y * y < .48 * .48);
}
planet.addEventListener('pointerenter', revealAtPointer);
planet.addEventListener('pointermove', revealAtPointer);
planet.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!zoomed)reveal(false)});
trigger.addEventListener('click',()=>reveal(coarse()?!active:true));
trigger.addEventListener('focus',()=>{if(!coarse())reveal(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!zoomed){trigger.focus();reveal(false);}});
document.addEventListener('pointerdown',e=>{if(!planet.contains(e.target))reveal(false);});
explore.addEventListener('click', event => {
 event.stopPropagation();
 if (zoomed) return;
 window.parent.postMessage({ type: 'meridiam:explore' }, location.origin);
});
window.addEventListener('message', event => {
 if (event.origin !== location.origin || event.source !== window.parent) return;
 if (event.data?.type === 'meridiam:depart') {
  departureVariant = ['sunrise', 'horizon'].includes(event.data.variant) ? event.data.variant : 'orbit';
  zoomed = true;
  zoomStart = performance.now();
  explore.disabled = true;
  root.classList.add('departing');
  requestFrame();
  document.getElementById('meridiam-contact').inert = true;
 }
 if (event.data?.type === 'meridiam:pause') { scenePaused = true; stopFrame(); }
 if (event.data?.type === 'meridiam:reset') {
  scenePaused = false;
  zoomed = false;
  zoomStart = null;
  explore.disabled = false;
  root.classList.remove('departing');
  document.getElementById('meridiam-contact').inert = false;
  reveal(false);
  requestFrame();
  if (!coarse()) trigger.focus({ preventScroll: true });
 }
});
document.getElementById('return').addEventListener('click',()=>{arrival.hidden=true;zoomStart=null;zoomed=false;root.classList.remove('zooming');reveal(false);trigger.focus();});
// A separate star canvas keeps distant stars sharp on mobile without large GPU buffers.
const starCanvas=document.getElementById('stars'),ctx=starCanvas.getContext('2d');
let starData=[],W=0,H=0,ratio=1;
function rand(seed){let n=seed;return()=>{n=(n*16807)%2147483647;return(n-1)/2147483646;};}
function resizeStars(){W=root.clientWidth;H=root.clientHeight;ratio=Math.min(devicePixelRatio||1,2);starCanvas.width=W*ratio;starCanvas.height=H*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);const random=rand(9731);starData=Array.from({length:Math.round(W*H/18000)},()=>({x:random()*W,y:random()*H,r:random()>.985?1.3:random()*.65+.15,a:random()*.3+.08,phase:random()*Math.PI*2}));}
function paintStars(t){ctx.clearRect(0,0,W,H);for(const s of starData){const alpha=s.a*(.7+.3*Math.sin(t*.35+s.phase));ctx.fillStyle=`rgba(175,215,255,${alpha})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();if(s.r>1){ctx.strokeStyle=`rgba(108,187,255,${alpha*.4})`;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(s.x-5,s.y);ctx.lineTo(s.x+5,s.y);ctx.moveTo(s.x,s.y-5);ctx.lineTo(s.x,s.y+5);ctx.stroke();}}}
resizeStars();
let renderer;
try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});}catch(e){document.getElementById('loading').textContent='Для объёмной сцены включи WebGL в браузере';return;}
const mobileScene = matchMedia("(max-width: 760px) and (pointer: coarse), (max-width: 600px)").matches;
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobileScene ? 1.5 : 2));renderer.setClearColor(0x000000,0);document.getElementById('scene').appendChild(renderer.domElement);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.01,100);camera.position.z=3.8;
const group=new THREE.Group();scene.add(group);
const geometry=new THREE.SphereGeometry(1, mobileScene ? 80 : 128, mobileScene ? 56 : 96);
const manager=new THREE.LoadingManager();
let earthTexturesReady=false,earthRevealScheduled=false;
function beginEarthIntroduction(){
 if(!earthTexturesReady||earthRevealScheduled||!root.dataset.introStarted)return;
 earthRevealScheduled=true;
 const textStart=Number(root.dataset.introStarted);
 const textDuration=Number(root.dataset.introDuration);
 const delay=reduced?0:Math.max(0,textStart+700-performance.now());
 setTimeout(()=>{
  // Share the typing timeline, but never jump to full brightness on a slow load.
  const duration=reduced?0:Math.max(7000,textStart+textDuration+200-performance.now());
  root.style.setProperty('--earth-reveal-duration',duration+'ms');
  root.classList.add('earth-revealing');
  setTimeout(()=>{
   root.classList.add('earth-introduced');
   window.parent.postMessage({type:'meridiam:intro-complete'},location.origin);
  },duration);
 },delay);
}
document.addEventListener('meridiam:intro-start',beginEarthIntroduction,{once:true});
manager.onLoad=()=>{
 if(loadFailed){const l=document.getElementById('loading');l.textContent='Не удалось загрузить поверхность Земли. Обнови страницу.';l.style.visibility='visible';return;}
 // Paint a complete first frame before lifting the darkness.
 mapsLoaded=true;
 requestFrame();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  root.classList.add('ready');
  earthTexturesReady=true;
  beginEarthIntroduction();
  window.parent.postMessage({type:'meridiam:earth-ready'},location.origin);
 }));
};
// Retain the same texture object even when an older browser needs the JPEG/PNG.
function texture(name, fallback, onReady, required=false){
 const map=new THREE.Texture();
 const loader=new THREE.ImageLoader(required ? manager : undefined);
 function ready(image){
  map.image=image;
  map.needsUpdate=true;
  if(onReady)onReady(map);
  requestFrame();
 }
 loader.load(name,ready,undefined,()=>{
  loader.load(fallback,ready,undefined,()=>{if(required)loadFailed=true;});
 });
 return map;
}
const size=mobileScene?'mobile':'desktop';
const day=texture('earth-day-'+size+'.avif','earth-day-'+size+'.jpg',null,true);
const night=mobileScene?texture('earth-night-mobile.avif','earth-night-mobile.jpg',null,true)
                       :texture('earth-night.webp','earth-night.png',null,true);
const clouds=texture('earth-clouds-'+size+'.avif','earth-clouds-'+size+'.jpg',null,true);
const nightDetail=night;
const textureAnisotropy = Math.min(mobileScene ? 2 : 4, renderer.capabilities.getMaxAnisotropy());
[day, night, clouds].forEach(map => {
 map.anisotropy = textureAnisotropy;
});
nightDetail.wrapS = THREE.RepeatWrapping;
const cloudShadowOffset={value:0},auroraCloudOffset={value:0};
const cinematicGrade = { value: .85 };
const earthMat=new THREE.ShaderMaterial({uniforms:{cinematic:cinematicGrade,cloudOffset:cloudShadowOffset,dayMap:{value:day},nightMap:{value:night},nightDetailMap:{value:nightDetail},detailPixel:{value:new THREE.Vector2(1/(mobileScene?1024:2048),1/(mobileScene?512:1024))},cloudMap:{value:clouds},lightDirection:{value:new THREE.Vector3(-.75,.62,-.26).normalize()}},vertexShader:`varying vec2 vUv; varying vec3 vNormal; varying vec3 vPosition;void main(){vUv=uv;vNormal=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.0);vPosition=p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform float cinematic;uniform float cloudOffset;uniform sampler2D dayMap;uniform sampler2D nightMap;uniform sampler2D nightDetailMap;uniform vec2 detailPixel;uniform sampler2D cloudMap;uniform vec3 lightDirection;varying vec2 vUv;varying vec3 vNormal;varying vec3 vPosition;
void main(){vec3 n=normalize(vNormal),eye=normalize(-vPosition);float mu=dot(n,lightDirection);float sun=smoothstep(-.06,.22,mu);vec3 d=texture2D(dayMap,vUv).rgb;vec3 city=texture2D(nightMap,vUv).rgb;float c=texture2D(cloudMap,vec2(fract(vUv.x+cloudOffset+.002),vUv.y-.002)).r;
float diffuse=pow(max(mu,0.),.62);
vec3 base=d*(vec3(.018,.029,.046)+diffuse*vec3(1.18,1.14,1.05));
base*=1.-.36*c*sun;
float lights=max(0.,(city.r+city.g)*.5-city.b*.65-.035);base+=vec3(1.,.66,.30)*pow(lights,.9)*3.2*(1.-sun)*(.95-.5*c);
// Keep the silhouette dark without an added blue rim.
base*=mix(.48,1.,smoothstep(0.,.18,max(dot(n,eye),0.)));
if(cinematic < .001){gl_FragColor=vec4(base,1.);return;}
// Use actual higher-resolution radiance for close-ups, with a small local
// contrast correction. The halo spans only one texture pixel.

float detailCentre = texture2D(nightDetailMap, vUv).r;
float detailMean = (
 texture2D(nightDetailMap, vUv + vec2(detailPixel.x, 0.)).r +
 texture2D(nightDetailMap, vUv - vec2(detailPixel.x, 0.)).r +
 texture2D(nightDetailMap, vUv + vec2(0., detailPixel.y)).r +
 texture2D(nightDetailMap, vUv - vec2(0., detailPixel.y)).r
) * .25;
float detailedLights = clamp(detailCentre * 1.18 - detailMean * .18, 0., 1.);
float cityHalo = max(0., detailMean - .06);
vec3 oldEmission = vec3(1., .66, .30) * pow(lights, .9) * 3.2 * (1. - sun) * (.95 - .5 * c);
oldEmission *= mix(.48, 1., smoothstep(0., .18, max(dot(n, eye), 0.)));
vec3 newEmission = mix(vec3(1., .73, .46), vec3(1., .90, .72), detailedLights);
newEmission *= pow(max(detailedLights - .012, 0.), .9) * 2.6 * (1. - sun) * (.94 - .62 * c);
// Compress the brightest city cores gradually to preserve their internal detail.
newEmission = newEmission / (vec3(1.) + newEmission * .50);
vec3 cinema = max(vec3(0.), base - oldEmission) + newEmission;
cinema *= mix(vec3(.67, .80, .96), vec3(1.10, 1.015, .90), sun);
cinema *= 1. - .10 * c * sun;
cinema += vec3(1., .62, .25) * cityHalo * .055 * (1. - sun);
float water = smoothstep(.012, .11, d.b - max(d.r,d.g*.82)) * (1. - c * .85);
float seaReflection = pow(max(0., dot(reflect(-lightDirection, n), eye)), 38.) * water * sun;
cinema += vec3(1., .91, .76) * seaReflection * .27;
float twilight = exp(-pow((mu - .035) * 8., 2.));
cinema += d * vec3(.045, .018, .006) * twilight;
float luminance = dot(cinema, vec3(.2126, .7152, .0722));
cinema = mix(cinema * .88, cinema, smoothstep(.025, .32, luminance));
cinema = cinema / (vec3(1.) + max(cinema - .82, vec3(0.)) * .24);
gl_FragColor=vec4(mix(base, cinema, cinematic),1.);}
`});
const earth=new THREE.Mesh(geometry,earthMat);earth.rotation.y=4.38;earth.rotation.x=.16;earth.rotation.z=-.08;group.add(earth);
const cloudLayer=new THREE.Mesh(new THREE.SphereGeometry(1.006,mobileScene?48:80,mobileScene?32:56),new THREE.ShaderMaterial({uniforms:{cinematic:cinematicGrade,cloudMap:{value:clouds},lightDirection:{value:new THREE.Vector3(-.75,.62,-.26).normalize()}},transparent:true,depthWrite:false,vertexShader:earthMat.vertexShader,fragmentShader:`uniform float cinematic;uniform sampler2D cloudMap;uniform vec3 lightDirection;
varying vec2 vUv;varying vec3 vNormal;varying vec3 vPosition;
void main(){
 vec3 n=normalize(vNormal),eye=normalize(-vPosition);
 float c=texture2D(cloudMap,vUv).r;
 float mu=dot(n,lightDirection);
 float sun=smoothstep(-.09,.28,mu);
 // Two nearby density samples shape cloud relief without another texture.
 float nearDensity=texture2D(cloudMap,vUv+vec2(-.0015,.001)).r;
 float farDensity=texture2D(cloudMap,vUv+vec2(.0015,-.001)).r;
 float relief=clamp((nearDensity-farDensity)*1.7,-.22,.26);
 float diffuse=pow(max(mu,0.),.52);
 vec3 col=vec3(.055,.078,.115)+vec3(.97,.97,.94)*diffuse;
 col*=1.+relief*sun;
 float twilight=exp(-pow((mu+.005)*10.,2.));
 col+=vec3(.16,.085,.035)*twilight*smoothstep(.15,.7,c);
 float limb=pow(1.-max(dot(n,eye),0.),3.);
 col=mix(col,vec3(.18,.39,.65),limb*sun*.25);
 float alpha=smoothstep(.10,.83,c)*.92;
 alpha*=smoothstep(0.,.08,max(dot(n,eye),0.));
 gl_FragColor=vec4(col,alpha);
}`}));cloudLayer.rotation.copy(earth.rotation);group.add(cloudLayer);
// A thin optical shell: approximate path length, sunlight and a soft outer falloff.
// No screen-space bloom or extra image downloads are needed.
const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(1.018,mobileScene?64:96,mobileScene?40:64),new THREE.ShaderMaterial({
 uniforms:{lightDirection:earthMat.uniforms.lightDirection},
 transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.FrontSide,
 vertexShader:earthMat.vertexShader,
 fragmentShader:`uniform vec3 lightDirection;varying vec3 vNormal;varying vec3 vPosition;
 void main(){
  vec3 n=normalize(vNormal),eye=normalize(-vPosition);
  float facing=max(dot(n,eye),0.);
  float outer=1.018;
  float impact2=outer*outer*(1.-facing*facing);
  float halfPath=sqrt(max(outer*outer-impact2,0.));
  float path=impact2<1.?halfPath-sqrt(max(1.-impact2,0.)):2.*halfPath;
  float optical=1.-exp(-path*7.);
  float mu=dot(n,lightDirection);
  float lit=smoothstep(-.24,.42,mu);
  float sunset=exp(-pow((mu+.03)*9.,2.));
  vec3 tint=mix(vec3(.10,.34,.76),vec3(.46,.65,.91),smoothstep(.12,.65,mu)*.5);
  tint=mix(tint,vec3(.72,.36,.15),sunset*.30);
  float limb=pow(1.-facing,2.);
  gl_FragColor=vec4(tint,optical*limb*(.025+.52*lit));
 }`
}));group.add(atmosphere);
// Aurora sheets are projected onto spherical shells, not placed over the viewport.
const mPath=document.getElementById('m-path'),pathLength=mPath.getTotalLength();
const invEarth=earth.quaternion.clone().conjugate();
const auroraVertex=`varying vec2 vUv;varying vec2 vCloud;void main(){vUv=uv;vCloud=uv2;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const auroraFragment=`uniform sampler2D cloudMap;uniform float strength;uniform float cloudOffset;varying vec2 vUv;varying vec2 vCloud;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
 float u=vUv.x,v=vUv.y;
 float flow=noise(vec2(u*32.,v*3.));
 float q=v+.055*sin(u*47.+v*4.)+.025*sin(u*117.+v*9.)+.14*(flow-.5);
 float envelope=pow(max(0.,sin(v*3.14159)),1.9);
 float haze=noise(vec2(u*71.,q*9.));
 float silk=pow(.5+.5*sin(q*48.+noise(vec2(u*63.,v*7.))*6.),5.);
 float fine=pow(.5+.5*sin(q*93.+noise(vec2(u*108.,v*9.))*5.),18.);
 float ends=smoothstep(0.,.055,u)*smoothstep(0.,.055,1.-u);
 float cloud=texture2D(cloudMap,vec2(fract(vCloud.x+cloudOffset),vCloud.y)).r;
 float a=envelope*(.04+.18*silk*(.5+.5*haze)+.045*fine+.075*haze)*ends*strength*(1.-.4*smoothstep(.25,.85,cloud));
 vec3 col=mix(vec3(.32,.37,.53),vec3(.46,.66,.79),smoothstep(.15,.8,flow));
 gl_FragColor=vec4(col,a);
}`;
// Cache path samples once; keep the original tessellation and all three layers.
const N=900,K=36,pathSamples=[];
for(let i=0;i<=N;i++){
 const t=i/N,at=t*pathLength,p=mPath.getPointAtLength(at);
 const a=mPath.getPointAtLength(Math.max(0,at-1)),b=mPath.getPointAtLength(Math.min(pathLength,at+1));
 const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
 const cornerDistance=Math.min(Math.hypot(p.x-235.556,p.y-133.333),Math.hypot(p.x-509.333,p.y-456),Math.hypot(p.x-782.222,p.y-133.333));
 pathSamples.push({x:p.x,y:p.y,dx,dy,len,taper:Math.min(1,cornerDistance/110)});
}
const origin=new THREE.Vector3(0,0,3.8),dir=new THREE.Vector3(),pos=new THREE.Vector3(),local=new THREE.Vector3();
const projectionRay=new THREE.Ray(),projectionShell=new THREE.Sphere(new THREE.Vector3(),1);
for(let layer=0;layer<3;layer++){
 const positions=new Float32Array((N+1)*(K+1)*3),uvs=new Float32Array((N+1)*(K+1)*2),cloudUvs=new Float32Array((N+1)*(K+1)*2),indices=new Uint16Array(N*K*6);
 const radius=1.013+layer*.009;projectionShell.radius=radius;
 let positionIndex=0,uvIndex=0,indexIndex=0;
 for(let i=0;i<=N;i++){
  const t=i/N,p=pathSamples[i],{dx,dy,len,taper}=p;
  const width=(9+53*taper)*(1+.12*Math.sin(t*51+layer)+.07*Math.sin(t*113));
  for(let j=0;j<=K;j++){
   const v=j/K,offset=(v-.5)*width*2+layer*5;
   const x=((p.x-dy/len*offset)/1000-.5)*2/.965,y=(.5-(p.y+dx/len*offset)/1000)*2/.965;
   dir.set(x,y,-3.8).normalize();projectionRay.set(origin,dir);
   if(!projectionRay.intersectSphere(projectionShell,pos))pos.set(x,y,0).normalize().multiplyScalar(radius);
   positions[positionIndex++]=pos.x;positions[positionIndex++]=pos.y;positions[positionIndex++]=pos.z;
   uvs[uvIndex]=t;uvs[uvIndex+1]=v;
   local.copy(pos).normalize().applyQuaternion(invEarth);let phi=Math.atan2(local.z,-local.x);if(phi<0)phi+=Math.PI*2;
   cloudUvs[uvIndex++]=phi/(2*Math.PI);cloudUvs[uvIndex++]=1-Math.acos(Math.max(-1,Math.min(1,local.y)))/Math.PI;
   if(i<N&&j<K){const n=i*(K+1)+j;indices[indexIndex++]=n;indices[indexIndex++]=n+K+1;indices[indexIndex++]=n+1;indices[indexIndex++]=n+1;indices[indexIndex++]=n+K+1;indices[indexIndex++]=n+K+2;}
  }
 }
 const meshGeo=new THREE.BufferGeometry();meshGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));meshGeo.setAttribute('uv',new THREE.BufferAttribute(uvs,2));meshGeo.setAttribute('uv2',new THREE.BufferAttribute(cloudUvs,2));meshGeo.setIndex(new THREE.BufferAttribute(indices,1));
 const mat=new THREE.ShaderMaterial({uniforms:{cloudOffset:auroraCloudOffset,cloudMap:{value:clouds},strength:{value:layer===0?1.65:1.15}},vertexShader:auroraVertex,fragmentShader:auroraFragment,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
 const sheet=new THREE.Mesh(meshGeo,mat);sheet.renderOrder=5+layer;group.add(sheet);
}
// Higher-resolution maps are requested only on interaction, never during opening.
let detailRequested=false;
function requestDetail(){
 if(detailRequested||!root.classList.contains('ready'))return;
 detailRequested=true;

 if(mobileScene){
  texture('earth-day-desktop.avif','earth-day-desktop.jpg',map=>{
   map.anisotropy=textureAnisotropy;
   earthMat.uniforms.dayMap.value=map;
   day.dispose();
  });
  texture('earth-clouds-desktop.avif','earth-clouds-desktop.jpg',map=>{
   map.anisotropy=textureAnisotropy;
   group.children.forEach(mesh=>{
    const uniform=mesh.material?.uniforms?.cloudMap;
    if(uniform)uniform.value=map;
   });
   clouds.dispose();
  });
 }
 texture('earth-night-detail.webp','earth-night-detail.jpg',map=>{
  map.wrapS=THREE.RepeatWrapping;map.anisotropy=textureAnisotropy;
  earthMat.uniforms.nightDetailMap.value=map;
  earthMat.uniforms.detailPixel.value.set(1/4096,1/2048);
 });
}
planet.addEventListener('pointerenter',requestDetail);
planet.addEventListener('pointerdown',requestDetail);
trigger.addEventListener('focus',requestDetail);
explore.addEventListener('click',requestDetail);
document.querySelector('.monogram').style.visibility='hidden';
// The smoked glass CTA replaces the former storm effect.

let baseZ=3.8;
let frameId=null, mapsLoaded=false, elapsed=0, previous=null, last=-Infinity;
function requestFrame(){
 if(frameId===null && mapsLoaded && !scenePaused && !document.hidden)
  frameId=requestAnimationFrame(frame);
}
function stopFrame(){
 if(frameId!==null)cancelAnimationFrame(frameId);
 frameId=null;
 previous=null;
}
function resize() {
 if(W!==root.clientWidth || H!==root.clientHeight)resizeStars();
 const pixelRatio=renderer.getPixelRatio();
 if(renderer.domElement.width!==Math.floor(W*pixelRatio) || renderer.domElement.height!==Math.floor(H*pixelRatio))
  renderer.setSize(W,H);
 last=-Infinity;
 requestFrame();
 camera.aspect = W / H;
 // Both rectangles use viewport coordinates. Their difference stays local
 // to the scene when the document is scrolled or pinch-zoomed.
 const sceneRect = root.getBoundingClientRect();
 const planetRect = planet.getBoundingClientRect();
 const diameter = planetRect.width * .965;
 const viewHeight = H / diameter;
 camera.fov = 2 * Math.atan(viewHeight / 3.8) * 180 / Math.PI;
 camera.updateProjectionMatrix();
 const unitsPerPixel = 2 * viewHeight / H;
 const flareBounds = document.querySelector('.sun-flare').getBoundingClientRect();
 const sunDepth = -.1;
 const depthRatio = (baseZ - sunDepth) / baseZ;
 sunlightPosition.set(
  (flareBounds.left - sceneRect.left + flareBounds.width / 2 - W / 2) * unitsPerPixel * depthRatio,
  (H / 2 - (flareBounds.top - sceneRect.top + flareBounds.height / 2)) * unitsPerPixel * depthRatio,
  sunDepth
 );
 group.position.x = (planetRect.left - sceneRect.left + planetRect.width / 2 - W / 2) * unitsPerPixel;
 group.position.y = (H / 2 - (planetRect.top - sceneRect.top + planetRect.height / 2)) * unitsPerPixel;
}
resize();
window.addEventListener('resize', resize);
const layoutObserver = new ResizeObserver(resize);
layoutObserver.observe(root);
layoutObserver.observe(planet);
document.getElementById('scene').addEventListener('webglcontextlost',()=>{document.getElementById('loading').textContent='Сцена приостановлена. Обнови страницу.';});
// Advance only while visible and loaded, preserving the approved opening pose.
const projectedSun=new THREE.Vector3(), centre=new THREE.Vector3(), orbitLight=new THREE.Vector3();
const baseLight=new THREE.Vector3(-.75,.62,-.26).normalize();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFrame();else requestFrame();});
function frame(now){
 frameId=null;
 if(document.hidden || scenePaused){previous=null;return;}
 if(!reduced)requestFrame();
 const dt=previous===null?0:Math.min((now-previous)/1000,.1);previous=now;
 if(!reduced&&root.classList.contains('ready')&&!loadFailed)elapsed+=dt;
 const earthAngle=elapsed*Math.PI*2/270,cloudAngle=elapsed*Math.PI*2/330;
 earth.rotation.y=4.38+earthAngle;
 cloudLayer.rotation.y=4.38+cloudAngle;
 cloudShadowOffset.value=(earthAngle-cloudAngle)/(2*Math.PI);
 auroraCloudOffset.value=-cloudAngle/(2*Math.PI);
 if(now-last>40){paintStars(reduced?0:elapsed);last=now;}
 const duration = departureVariant === 'orbit' ? 4400 : 3200;
 const progress = zoomStart === null ? 0 : Math.min((now - zoomStart) / duration, 1);
 const gradeIn = Math.min(progress / .27, 1);
 const gradeOut = Math.max(0, (progress - .78) / .22);
 cinematicGrade.value = departureVariant === 'orbit' && !reduced
  ? .85 + .15 * gradeIn * gradeIn * (3 - 2 * gradeIn) * (1. - .28 * gradeOut)
  : .85;
 if(zoomStart!==null || root.style.getPropertyValue('--cinematic-strength')!=='0.85')
  root.style.setProperty('--cinematic-strength', String(cinematicGrade.value));
 const travel = reduced ? 0 : progress * progress * progress * (progress * (progress * 6 - 15) + 10);

 if (departureVariant === 'orbit') {
  // Move around the planet on a real spherical arc. Toward the end, aim
  // above its centre so its upper limb aligns with the gallery horizon.
  const radius = baseZ + (1.38 - baseZ) * travel;
  const azimuth = travel * 1.65;
  const elevation = travel * .20;
  centre.set(
   group.position.x * travel,
   group.position.y * travel,
   0
  );
  group.scale.set(1, 1, 1);
  camera.position.set(
   centre.x + radius * Math.sin(azimuth) * Math.cos(elevation),
   centre.y + radius * Math.sin(elevation),
   radius * Math.cos(azimuth) * Math.cos(elevation)
  );
  camera.lookAt(centre);
  const angularRadius = Math.asin(1 / radius);
  const horizonHeight = Math.atan(.64 * Math.tan(camera.fov * Math.PI / 360));
  camera.rotateX((angularRadius - horizonHeight) * travel);
  camera.rotateY(Math.atan(.24 * Math.tan(camera.fov * Math.PI / 360) * camera.aspect) * travel);
  camera.updateMatrixWorld();
  orbitLight.copy(baseLight).transformDirection(camera.matrixWorldInverse);
  earthMat.uniforms.lightDirection.value.copy(orbitLight);
  cloudLayer.material.uniforms.lightDirection.value.copy(orbitLight);

  if (zoomStart !== null) {
   projectedSun.copy(sunlightPosition).project(camera);
   window.parent.postMessage({
    type: 'meridiam:sun-position',
    x: (projectedSun.x + 1) / 2,
    y: (1 - projectedSun.y) / 2
   }, location.origin);
  }
 } else if (departureVariant === 'sunrise') {
  camera.rotation.set(0, 0, 0);
  // Fly toward the actual opening flare, then let its light conceal the scene change.
  group.scale.set(1, 1, 1);
  camera.position.set(
   sunlightPosition.x * travel,
   sunlightPosition.y * travel,
   baseZ + (1.1 - baseZ) * travel
  );
  if (zoomStart !== null) {
   camera.updateMatrixWorld();
   projectedSun.copy(sunlightPosition).project(camera);
   window.parent.postMessage({
    type: 'meridiam:sun-position',
    x: (projectedSun.x + 1) / 2,
    y: (1 - projectedSun.y) / 2
   }, location.origin);
  }
 } else {
  camera.rotation.set(0, 0, 0);
  const finalDistance = 1.55;
  const horizonSlope = .60 * Math.tan(camera.fov * Math.PI / 360);
  const finalHeight = Math.sqrt(1 + horizonSlope * horizonSlope) - horizonSlope * finalDistance;
  group.scale.set(1 + 1.45 * travel, 1, 1);
  camera.position.set(
   group.position.x * travel,
   (group.position.y + finalHeight) * travel,
   baseZ + (finalDistance - baseZ) * travel
  );
 }

 renderer.render(scene,camera);
}
})();
