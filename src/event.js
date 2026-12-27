import * as T from 'three'
import {gsap} from 'gsap'
import pieces from './emblem.json'
const canvas=document.querySelector('canvas'), link=document.querySelector('.discord')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let exiting=false
let pointer={x:0,y:0},state={zoom:1,assembly:0,fly:0,hot:0}
window.addEventListener('pointermove',e=>{
 pointer.x=e.clientX/innerWidth*2-1;pointer.y=1-e.clientY/innerHeight*2
})
link.onpointermove=e=>{
 if(reduced.matches||e.pointerType==='touch')return
 let r=link.getBoundingClientRect()
 gsap.to(link,{x:(e.clientX-r.left-r.width/2)*.12,y:(e.clientY-r.top-r.height/2)*.24,duration:.35,overwrite:true})
}
link.onpointerenter=()=>{gsap.to(state,{hot:1,duration:.45})}
link.onpointerleave=()=>{gsap.to(link,{x:0,y:0,duration:.5,overwrite:true});gsap.to(state,{hot:0,duration:.55})}
document.querySelectorAll('a[href="https://discord.gg/arkuzo"]').forEach(a=>a.onclick=async e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return
 e.preventDefault();if(exiting)return;exiting=true
 // Keep the horizon and emblem intact while Discord resolves the invite.
 const motion=!reduced.matches
 const settle=motion ? gsap.to(state,{fly:1,duration:.58,ease:'power2.inOut'}) : Promise.resolve()
 if(motion)gsap.to('header,.title,.projects',{opacity:0,duration:.24,overwrite:'auto'})
 const invite=fetch('https://discord.com/api/v10/invites/arkuzo',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.status===404?link.dataset.fallback:link.href).catch(()=>link.href)
 const destination=Promise.race([invite,new Promise(resolve=>setTimeout(()=>resolve(link.href),1650))])
 const [url]=await Promise.all([destination,settle])
 location.assign(url)
})
window.onpageshow=e=>{
 if(!e.persisted||!exiting)return
 exiting=false
 gsap.killTweensOf(state)
 Object.assign(state,{fly:0,zoom:1,assembly:0,hot:0})
 gsap.set('header,.title,.projects',{opacity:1})
 gsap.set(link,{x:0,y:0})
}
canvas.addEventListener("webglcontextlost",()=>canvas.style.opacity=0);canvas.addEventListener("webglcontextrestored",()=>canvas.style.opacity=1)
const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:true,powerPreference:'high-performance'})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100)
camera.position.z=10
const bytes=new Uint8Array(256*256)
let seed=37
for(let i=0;i<bytes.length;i++){seed=seed*16807%2147483647;bytes[i]=seed%256}
const tex=new T.DataTexture(bytes,256,256,T.RedFormat)
tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true
const u={clock:{value:0},aspect:{value:1},center:{value:new T.Vector2()},radius:{value:1},sea:{value:.23},field:{value:tex},hot:{value:0},drift:{value:new T.Vector2()}}
const common=`
uniform float clock,aspect,radius,sea,hot;
uniform vec2 center,drift;
uniform sampler2D field;
float n(vec2 p){return texture2D(field,(p+.5)/256.).r;}
float fb(vec2 p){
 mat2 m=mat2(1.63,1.22,-1.22,1.63);
 float v=0.,a=.51;
 for(int i=0;i<4;i++){v+=a*n(p);p=m*p+13.2;a*=.5;}
 return v;
}
float sq(float a){return a*a;}
vec3 blue=vec3(.035,.31,1.);
`
// Render the environment separately to keep the emblem at display resolution.
const environment=new T.Scene()
const backdrop=new T.WebGLRenderTarget(1,1,{depthBuffer:false,stencilBuffer:false})
// Supersample only the emblem bounds; the final pass resolves four samples.
const markScene=new T.Scene()
const markTarget=new T.WebGLRenderTarget(1,1)
const bounds=new T.Vector4()
const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{image:{value:backdrop.texture},mark:{value:markTarget.texture},bounds:{value:bounds},pixel:{value:new T.Vector2()}},depthWrite:false,depthTest:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D image,mark;
 uniform vec4 bounds;
 uniform vec2 pixel;
 varying vec2 v;
 void main(){
  vec4 bg=texture2D(image,v);
  vec2 uv=(v-bounds.xy)/bounds.zw;
  if(min(uv.x,uv.y)>0. && max(uv.x,uv.y)<1.){
   vec4 m=.25*(texture2D(mark,uv+pixel)+texture2D(mark,uv-pixel)
             +texture2D(mark,uv+vec2(pixel.x,-pixel.y))+texture2D(mark,uv+vec2(-pixel.x,pixel.y)));
   bg=vec4(bg.rgb*(1.-m.a)+m.rgb,1.);
  }
  gl_FragColor=bg;
 }`
}))
quad.renderOrder=-5;quad.frustumCulled=false;scene.add(quad)
function surface(geo,vertexShader,fragmentShader,order){
 const mesh=new T.Mesh(geo,new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,depthTest:false,depthWrite:false,side:T.DoubleSide}))
 mesh.frustumCulled=false;mesh.renderOrder=order;environment.add(mesh)
}
surface(new T.PlaneGeometry(2,2),`
varying vec2 v;
uniform float sea;
void main(){v=vec2(uv.x,mix(max(0.,sea-.012),1.,uv.y));gl_Position=vec4(v*2.-1.,0.,1.);}
`,common+`
varying vec2 v;
void main(){
 vec2 p=vec2(v.x*aspect,v.y);
 vec2 q=(p-center)/radius;
 float t=clock;
 vec2 uv=p+.024*drift;
 vec3 c=vec3(.002,.006,.017);
 for(int i=0;i<2;i++){
  vec2 s=uv*(i==0?130.:240.)+vec2(.24*t,.08*t);
  float rnd=n(floor(s)*3.);
  c+=vec3(.7,.82,1.)*smoothstep(.963,1.,rnd)*exp(-dot(fract(s)-.5,fract(s)-.5)*95.)*(.65+.35*sin(t*1.6+rnd*425.));
 }
 float h=abs(v.y-sea),x=abs(q.x);
 float mist=fb(p*vec2(4.,8.)-vec2(t*.14,t*.06));
 float cloud=fb(p*vec2(9.,15.)+3.*mist-vec2(.24*t,0.));
 float glow=exp(-x*1.3);
 float nebula=fb(vec2(p.x*3.-p.y*2.,p.y*4.)+.18*t+2.6*mist);
 c+=vec3(.019,.12,.43)*glow*(.17+.77*cloud+hot*.2);
 c+=blue*pow(nebula,3.)*exp(-abs(q.x-q.y*.7)*.95)*1.15;
 c+=vec3(.26,.5,1.)*(.08+glow)*smoothstep(.19,.84,cloud)*exp(-h*(6.+10.*mist))*3.1;
 c+=vec3(.15,.43,1.)*(.25+glow)*exp(-h*32.)+vec3(.6,.81,1.)*(.25+glow*2.)*exp(-h*420.);
 c+=vec3(.66,.8,1.)*exp(-h*65.-x*3.);
 gl_FragColor=vec4(c,1.);
}`,-3)
// Perspective grid. The spacing expands toward the horizon.
surface(new T.PlaneGeometry(1,1,144,92),common+`
varying vec2 grad;
varying vec3 world;
varying float depth;
void main(){
 float inv=mix(1.23,.003,uv.y);
 float z=1./inv;
 vec2 p=vec2((uv.x-.5)*aspect*z,z);
 float a=.008,h=0.;
 vec2 slope=vec2(0.);
 for(int i=0;i<5;i++){
  float f=6.7*pow(1.39,float(i));
  vec2 dir=vec2(sin(float(i)*2.4+.68),cos(float(i)*2.4+.68));
  // Attenuate waves smaller than the projected mesh cells.
  float span=f*(aspect/(144.*inv)+.0134/(inv*inv));
  float amp=a*(1.-smoothstep(.72,2.7,span));
  float wave=f*dot(p,dir)+sqrt(f*.32)*clock;
  h+=amp*(sin(wave)-.09*cos(2.*wave));
  slope+=amp*f*(cos(wave)+.18*sin(2.*wave))*dir;
  a*=.58;
 }
 grad=slope;world=vec3(p.x,h,p.y);depth=inv;
 gl_Position=vec4(uv.x*2.-1.,(sea-(sea-h)*inv)*2.-1.,0.,1.);
}`,common+`
varying vec2 grad;
varying vec3 world;
varying float depth;
float ripples(vec2 p){
 vec2 a=p*vec2(6.6,14.4);
 float t=clock*.28;
 float h=n(a+vec2(t*.36,t*.91));
 h+=.52*n(a*2.15+vec2(-t*1.4,t*1.35)+h*.65);
 h+=.27*n(a*4.9-vec2(t*.6,t*1.85));

 return h;
}
void main(){
 vec2 p=world.xz;
 float footprint=max(length(dFdx(p)),length(dFdy(p)));
 float f=ripples(p),dx=ripples(p+vec2(.009,0.))-f,dz=ripples(p+vec2(0.,.009))-f;
 vec3 N=normalize(vec3(-grad.x,1.,-grad.y));
 if(N.y<0.)N=-N;
 N=normalize(N-vec3(dx*.48,0.,dz*.38)*(1.-smoothstep(.025,.16,footprint)));
 vec2 farUV=vec2(world.x*depth*84.,depth*390.-clock*.42);
 float chop=(n(farUV+clock*.14)-.5)+.57*(n(farUV*1.82-clock*.19)-.5);
 float distant=(1.-smoothstep(.15,.43,depth))*smoothstep(.0,.06,depth);
 N=normalize(N+vec3(chop*.22,0.,(n(farUV*vec2(.72,1.3)+chop)-.53)*.23)*distant);
 vec3 V=normalize(vec3(-p.x,sea-world.y,-p.y));
 vec3 R=reflect(-V,N);
 float x=(p.x*depth+aspect*.5-center.x)/radius;
 float ray=x+N.x*1.33+dx*.38;
 float crest=smoothstep(.002,.047,world.y);
 float streak=exp(-abs(ray)*4.);
 float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
 float band=exp(-abs(R.y-.31)*5.5);
 float glint=exp(-abs(R.y-.55)*21.);
 vec3 col=vec3(.004,.012,.027)+vec3(.027,.065,.15)*(fres+.4)*(.32+f);
 col+=vec3(.075,.24,.68)*glint*(.18+fres)*(.4+streak);
 col+=vec3(.15,.34,.98)*streak*(.32+band*1.3);
 col+=vec3(.87,.94,1.)*exp(-abs(ray)*11.)*(band*1.32+.08)*(.6+fres);
 col+=vec3(.23,.41,.83)*band*band*(.12+streak)*(.5+fres);
 col+=vec3(.035,.12,.27)*crest*(.1+fres+streak);
 col*=.24+.76*smoothstep(-.1,.22,R.y);
 col+=vec3(.12,.25,.58)*max(chop,0.)*distant;
 col+=vec3(.24,.48,.96)*exp(-depth*23.)*(.42+2.*exp(-abs(x)*1.7));
 col*=1.-.8*smoothstep(.12,.38,depth)*(1.-smoothstep(.68,.95,depth))*(1.-smoothstep(.85,1.1,aspect));
 col*=1.-.6*smoothstep(.78,1.05,depth);
 gl_FragColor=vec4(col,1.);
}`,-2)


const logo=new T.Group();markScene.add(logo)
const metal=new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`
varying vec3 norm,pos;
void main(){
 norm=normalMatrix*normal;pos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,fragmentShader:common+`
varying vec3 norm,pos;
void main(){
 vec3 N=normalize(norm);
 if(N.z<0.)N=-N;
 vec2 p=pos.xy;
 float t=clock;
 vec3 R=reflect(normalize(vec3(.19*p,-1.)),N);
 // Long softbox reflections and thin rim lights on polished gunmetal.
 float a=R.y+.48*R.x+.055*sin(2.4*p.x+p.y+.35*t);
 float b=R.x-.47*R.y+.085*sin(t*.58);
 float edge=pow(max(0.,1.-abs(N.z)),.58);
 vec3 c=vec3(.015,.031,.065)+vec3(.14,.20,.32)*smoothstep(.0,.44,a);
 c+=vec3(.42,.64,1.)*exp(-abs(a-.26)*13.);
 c+=vec3(.77,.89,1.)*exp(-abs(a-.26)*60.);
 c+=vec3(.13,.31,.81)*exp(-abs(a+.065)*32.)*(.75+hot);
 c+=vec3(.32,.54,.99)*exp(-abs(a+.36)*21.);
 c+=vec3(.40,.54,.8)*exp(-abs(b+.18)*12.);
 c+=vec3(.68,.82,1.)*exp(-abs(b+.18)*58.);
 c+=edge*(vec3(.24,.38,.63)+vec3(.85,.91,1.)*pow(.5+.5*sin(a*10.+R.x*8.),3.));
 c+=vec3(.66,.8,1.)*pow(max(0.,dot(N,normalize(vec3(-.6,.72,.44)))),9.);
 c+=vec3(.29,.48,.96)*exp(-abs(p.y-p.x*.7+2.6*sin(.32*t))*11.)*(.31+hot);
 gl_FragColor=vec4(c,1.);
}`})
for(const data of pieces){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(data.position,3));geo.setIndex(data.index);geo.computeVertexNormals()
 logo.add(new T.Mesh(geo,metal))
}
let w,h,mobile,elapsed=0,prev=0
let quality=1,frames=0,windowStart=0,lastDraw=0
function sizeEnvironment(){
 const ratio=Math.min(devicePixelRatio,1.5,Math.sqrt(1050000/(w*h)))*quality
 backdrop.setSize(Math.round(w*ratio),Math.round(h*ratio))
}
function resize(){
 // The hero's own size: an address bar that slides away while scrolling must not redraw it
 w=canvas.clientWidth;h=canvas.clientHeight;mobile=w<=h
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2600000/(w*h))))
 renderer.setSize(w,h,false);camera.left=-w/h;camera.right=w/h;camera.updateProjectionMatrix()
 u.aspect.value=w/h;sizeEnvironment()
}
resize();window.addEventListener('resize',resize)
if(!reduced.matches){
 gsap.from(state,{zoom:4.2,duration:1.75,ease:'power3.out'})
 gsap.from(state,{assembly:1,duration:1.98,ease:'power3.out'})
 gsap.from('h1,.discord,header,.projects a',{opacity:0,y:18,stagger:.09,duration:.72,delay:.47,ease:'power2.out'})
}
function frame(now){
 const dt=Math.max(0,Math.min(.06,(now-prev)/1000));prev=now
 if(!reduced.matches)elapsed+=dt
 const t=elapsed,asp=w/h,z=state.zoom
 const r=Math.min(mobile?.17:.293,asp*(mobile?.37:.208))
 const x=asp*(mobile?.5:.716-.216*state.fly)
 const y=mobile?.742-.058*state.fly:.646+.044*state.fly
 const dr=u.drift.value
 dr.lerp((reduced.matches||exiting)?{x:0,y:0}:pointer,1-Math.exp(-dt*4))
 u.clock.value=t;u.hot.value=state.hot*(1-state.fly)+.6*state.fly
 u.center.value.set(x+dr.x*.012,y+dr.y*.009)
 u.radius.value=r*Math.min(2,z);u.sea.value=(mobile?.548:.36)-(z-1)*.27-(mobile?.16:.032)*state.fly
 logo.position.set(x*2-asp+dr.x*.044,y*2-1+r*(-.065+.033*Math.sin(t*1.17))+dr.y*.033,0)
 logo.scale.setScalar(r*1.13*z*(1+.11*state.fly))
 logo.rotation.set(.11+.06*Math.sin(t*.72)-dr.y*.2,-.23+.12*Math.sin(.82*t)+.34*dr.x+.28*state.hot*(1-state.fly),.025*Math.sin(t*.53))
 logo.children.forEach((m,i)=>{
  const k=state.assembly
  m.position.set([1.7,1,-1.3][i]*k,[-1.3,.52,1.36][i]*k,0)
  m.rotation.y=(i-1.3)*k*2.8
 })
 renderer.setRenderTarget(backdrop)
 renderer.render(environment,camera)
 const side=Math.min(2.8,1.98*r*z*(1+.11*state.fly)+state.assembly*1.35)
 const size=Math.min(1280,Math.ceil(h*(mobile?.49:.78)*renderer.getPixelRatio()*2))
 if(markTarget.width!==size)markTarget.setSize(size,size)
 const cx=logo.position.x*.5+asp*.5,cy=logo.position.y*.5+.5
 bounds.set((cx-side*.5)/asp,cy-side*.5,side/asp,side)
 quad.material.uniforms.pixel.value.setScalar(.25/size)
 camera.setViewOffset(w,h,(cx-side*.5)*h,(1-cy-side*.5)*h,side*h,side*h)
 renderer.setRenderTarget(markTarget)
 renderer.render(markScene,camera)
 camera.clearViewOffset()
 renderer.setRenderTarget(null)
 renderer.render(scene,camera)
 // Drop only background resolution on sustained slow frames.
 if(!reduced.matches && t>2 && !exiting){
  if(!windowStart)windowStart=now
  if(++frames>=45){
   if((now-windowStart)/44>22 && quality>.6){quality*=.8;sizeEnvironment()}
   frames=0;windowStart=0
  }
 }
}
let draw=true,seen=true
new IntersectionObserver(([e])=>{seen=e.isIntersecting;windowStart=frames=0;draw=true},{rootMargin:'-2px'}).observe(canvas)
document.addEventListener('visibilitychange',()=>{windowStart=frames=0;draw=true})
window.addEventListener('resize',()=>draw=true)
canvas.addEventListener('webglcontextrestored',()=>draw=true)
gsap.ticker.add(()=>{
 const now=performance.now()
 if(document.hidden||!seen||(!draw&&(reduced.matches||now-lastDraw<13)))return
 frame(now);lastDraw=now;draw=false
})


