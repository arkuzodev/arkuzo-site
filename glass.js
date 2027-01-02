// The arkuzo mark as a block of glass, drawn in plain WebGL 2. Two worlds: one behind the glass, one inside it.
// The shape is a distance field, so the glass can also melt, grow from nothing and swell until it fills the screen.
export const MARK = [[[1.168,0.347],[1.157,0.348],[1.14,0.323],[1.119,0.282],[1.095,0.243],[1.069,0.205],[1.039,0.168],[1.007,0.131],[0.973,0.096],[0.937,0.061],[0.898,0.027],[0.857,-0.006],[0.815,-0.04],[0.726,-0.106],[0.531,-0.238],[0.378,-0.341],[0.273,-0.413],[0.221,-0.451],[0.117,-0.53],[0.066,-0.571],[0.015,-0.613],[-0.035,-0.657],[-0.084,-0.703],[-0.132,-0.751],[-0.179,-0.8],[-0.225,-0.852],[-0.269,-0.905],[-0.311,-0.961],[-0.352,-1.019],[-0.39,-1.079],[-0.427,-1.142],[-0.461,-1.208],[-0.493,-1.276],[-0.494,-1.293],[-0.484,-1.297],[-0.462,-1.29],[-0.333,-1.239],[-0.269,-1.213],[-0.143,-1.157],[-0.08,-1.128],[0.042,-1.067],[0.102,-1.036],[0.161,-1.003],[0.219,-0.969],[0.277,-0.935],[0.333,-0.899],[0.388,-0.863],[0.441,-0.825],[0.494,-0.787],[0.544,-0.748],[0.594,-0.708],[0.642,-0.666],[0.688,-0.624],[0.733,-0.581],[0.776,-0.536],[0.817,-0.491],[0.857,-0.444],[0.894,-0.397],[0.93,-0.348],[0.963,-0.299],[0.994,-0.248],[1.023,-0.196],[1.05,-0.143],[1.074,-0.089],[1.096,-0.034],[1.116,0.023],[1.132,0.08],[1.147,0.139],[1.158,0.199],[1.167,0.26],[1.173,0.322]],[[1.272,0.688],[1.26,0.691],[1.254,0.678],[1.254,0.65],[1.26,0.578],[1.263,0.508],[1.264,0.439],[1.263,0.371],[1.259,0.304],[1.252,0.239],[1.244,0.176],[1.232,0.113],[1.219,0.052],[1.203,-0.008],[1.185,-0.067],[1.165,-0.125],[1.142,-0.181],[1.117,-0.236],[1.091,-0.29],[1.062,-0.343],[1.03,-0.395],[0.997,-0.446],[0.962,-0.495],[0.925,-0.544],[0.886,-0.592],[0.845,-0.638],[0.801,-0.683],[0.756,-0.728],[0.71,-0.771],[0.661,-0.814],[0.61,-0.856],[0.558,-0.896],[0.504,-0.936],[0.448,-0.975],[0.391,-1.013],[0.332,-1.05],[0.271,-1.087],[0.208,-1.122],[0.144,-1.157],[0.079,-1.191],[0.012,-1.224],[-0.057,-1.257],[-0.127,-1.288],[-0.271,-1.35],[-0.345,-1.38],[-0.498,-1.437],[-0.52,-1.448],[-0.521,-1.457],[-0.5,-1.467],[-0.437,-1.485],[-0.374,-1.501],[-0.311,-1.513],[-0.248,-1.523],[-0.186,-1.529],[-0.123,-1.533],[-0.061,-1.534],[0,-1.533],[0.061,-1.529],[0.122,-1.523],[0.182,-1.514],[0.241,-1.502],[0.3,-1.489],[0.358,-1.472],[0.415,-1.454],[0.471,-1.434],[0.526,-1.411],[0.581,-1.386],[0.634,-1.36],[0.686,-1.331],[0.737,-1.3],[0.787,-1.268],[0.836,-1.233],[0.883,-1.197],[0.929,-1.16],[0.973,-1.12],[1.016,-1.079],[1.058,-1.037],[1.097,-0.993],[1.136,-0.948],[1.172,-0.901],[1.207,-0.853],[1.239,-0.804],[1.27,-0.753],[1.299,-0.702],[1.326,-0.649],[1.351,-0.595],[1.373,-0.541],[1.394,-0.485],[1.412,-0.429],[1.428,-0.372],[1.441,-0.314],[1.452,-0.255],[1.461,-0.196],[1.467,-0.136],[1.47,-0.076],[1.471,-0.015],[1.469,0.046],[1.465,0.107],[1.457,0.169],[1.447,0.231],[1.433,0.293],[1.417,0.356],[1.398,0.418],[1.375,0.48],[1.349,0.543],[1.32,0.605],[1.288,0.667]],[[-0.118,1.497],[-0.129,1.497],[-0.139,1.482],[-0.941,-0.353],[-1.435,-1.451],[-1.44,-1.469],[-1.434,-1.472],[-1.416,-1.458],[-1.359,-1.402],[-1.301,-1.347],[-1.243,-1.294],[-1.185,-1.242],[-1.068,-1.143],[-1.009,-1.095],[-0.89,-1.003],[-0.83,-0.959],[-0.71,-0.873],[-0.649,-0.831],[-0.526,-0.749],[-0.34,-0.631],[-0.086,-0.476],[0.307,-0.244],[0.578,-0.081],[0.589,-0.069],[0.592,-0.056],[0.588,-0.04],[0.36,0.443],[0.102,1.007],[-0.108,1.482]],[[-0.125,0.607],[-0.047,0.438],[0.079,0.173],[0.197,-0.086],[0.121,-0.108],[0.083,-0.12],[0.005,-0.148],[-0.035,-0.164],[-0.115,-0.198],[-0.155,-0.216],[-0.278,-0.276],[-0.36,-0.319],[-0.483,-0.388],[-0.606,-0.461]]]
const SIZE = 192, SPAN = 4      // the field covers 4 x 4 units, the mark itself is about 3 units tall

// How far every point is from the outline: negative inside, positive outside
function field() {
  const out = new Float32Array(SIZE * SIZE)
  for (let j = 0, k = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++, k++) {
    const x = ((i + .5) / SIZE - .5) * SPAN, y = ((j + .5) / SIZE - .5) * SPAN
    let near = 1e9, inside = false
    for (const loop of MARK) for (let n = 0, m = loop.length - 1; n < loop.length; m = n++) {
      const [ax, ay] = loop[m], [bx, by] = loop[n], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay
      const t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey))), dx = wx - ex * t, dy = wy - ey * t
      near = Math.min(near, dx * dx + dy * dy)
      if (ay > y !== by > y && x < ex * (y - ay) / (by - ay) + ax) inside = !inside
    }
    out[k] = Math.sqrt(near) * (inside ? -1 : 1)
  }
  // Melted edges: without this every crease in the field shows up as a scratch in the glass
  const soft = out.slice()
  for (let j = 1; j < SIZE - 1; j++) for (let i = 1; i < SIZE - 1; i++) {
    const k = j * SIZE + i
    soft[k] = (4 * out[k] + 2 * (out[k - 1] + out[k + 1] + out[k - SIZE] + out[k + SIZE]) + out[k - SIZE - 1] + out[k - SIZE + 1] + out[k + SIZE - 1] + out[k + SIZE + 1]) / 16
  }
  return soft
}

const VERTEX = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0,1);}`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 res;
uniform sampler2D filmA,filmB,nameA,nameB,glowA,glowB,shape;
uniform vec4 fitA,fitB;      // how a film covers the screen: scale, offset
uniform vec3 spot;           // where the glass stands and how large one unit is
uniform vec4 grow;           // swelling of the glass, how plain the view through it is, name A, name B
uniform mat3 turn;
uniform vec4 mood;           // veil under the words, fade of the world behind, dark words on A, dark words on B
out vec4 color;
const float CAM=7.,DEEP=1.1;
float R,H;

vec3 world(sampler2D film,sampler2D name,vec4 fit,float show,float ink,float dim,vec2 q){
  vec2 uv=q/vec2(res.x/res.y,1.)*.5+.5;
  vec3 c=texture(film,uv*fit.xy+fit.zw).rgb;
  // Quiet ground for the words at the lower edge and for the header
  float low=smoothstep(.72,0.,uv.y),top=smoothstep(.8,1.05,uv.y),left=smoothstep(.62,.0,uv.x);
  c=mix(c,vec3(ink),mood.x*min(.78,.5*low*low+.34*top+.6*left*low))*dim;
  return mix(c,mix(vec3(1),vec3(.03,.07,.16),ink),texture(name,uv).r*show);
}
float flatShape(vec2 p){
  vec2 c=clamp(p,-1.97,1.97);
  return texture(shape,c/${SPAN.toFixed(1)}+.5).r+length(p-c)-grow.x;
}
float solid(vec3 p){
  vec2 w=vec2(flatShape(p.xy)+R,abs(p.z)-H+R);
  return min(max(w.x,w.y),0.)+length(max(w,0.))-R;
}
vec3 normal(vec3 p){
  const vec2 e=vec2(.016,-.016);
  return normalize(e.xyy*solid(p+e.xyy)+e.yyx*solid(p+e.yyx)+e.yxy*solid(p+e.yxy)+e.xxx*solid(p+e.xxx));
}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*res)/(.5*res.y),p=(q-spot.xy)/spot.z;
  float px=2./(res.y*spot.z);
  R=.125+.05*clamp(grow.x,0.,2.);H=.17+.09*clamp(grow.x,0.,2.);
  float far=flatShape(p);
  // The glass stands in front of the world: a soft shadow under it
  float under=flatShape(p+vec2(-.1,.16)),dark=.36*(1.-grow.y)*smoothstep(.42,-.15,under)*smoothstep(-.24,0.,grow.x);
  vec3 back=world(filmA,nameA,fitA,grow.z,mood.z,1.-dark,q);
  color=vec4(back,1);
  if(far>.5)return;

  vec3 eye=vec3(0,0,-CAM),ray=normalize(vec3(p,CAM)),ro=eye*turn,rd=ray*turn;
  float side=sign(rd.z),t=(-side*(H+.02)-ro.z)/rd.z,stop=(side*(H+.02)-ro.z)/rd.z,near=1e3,at=t;
  for(int i=0;i<40;i++){
    float d=solid(ro+rd*t);
    if(d<near){near=d;at=t;}
    if(d<.0012||t>stop)break;
    t+=d*.92;
  }
  float cover=clamp(.5-(near-.0012)/px*.5+.5,0.,1.);
  if(near>px)return;
  vec3 a=ro+rd*at,n=normal(a);
  // Through the glass: in, across, out, and on to the world behind it. Each colour leaves at its own angle.
  vec3 inner=refract(rd,n,1./1.38),b=a-n*.03;
  for(int i=0;i<22;i++){
    float d=-solid(b);
    if(d<.0015)break;
    b+=inner*max(d,.006);
  }
  vec3 m=-normal(b),seen;
  for(int k=0;k<3;k++){
    vec3 leave=refract(inner,m,1.34+.045*float(k));
    if(dot(leave,leave)<.1)leave=reflect(inner,m);
    vec3 v=turn*leave,o=turn*b;
    vec2 to=(o.xy+v.xy/max(abs(v.z),.3)*(DEEP-o.z))*CAM/(CAM+DEEP)*spot.z+spot.xy;
    // At rest the glass is a wide lens that holds the whole scene, and it opens up to its real size as it swells
    to=(to-spot.xy)*mix(1.55,1.,grow.y)+spot.xy*grow.y;
    seen[k]=world(filmB,nameB,fitB,grow.w,mood.w,1.,mix(to,q,grow.y))[k];
  }
  float glass=1.-grow.y,facing=clamp(-dot(rd,n),0.,1.),rim=pow(1.-facing,3.);
  vec3 r=turn*reflect(rd,n),w=turn*n;
  vec3 around=mix(texture(glowA,r.xy*.5+.5).rgb,texture(glowB,w.xy*.5+.5).rgb,.3);
  float lamp=smoothstep(.86,.985,dot(r,normalize(vec3(-.55,.62,-.56))))+.55*smoothstep(.93,.995,dot(r,normalize(vec3(.72,-.3,-.62))));
  seen*=1.-.3*glass*rim;
  seen=mix(seen,around*1.25+.1,glass*(.05+.72*rim));
  seen+=glass*(lamp*(.34+.5*around)+.1*pow(max(w.y,0.),2.)*rim);
  color=vec4(mix(back,seen,cover*mood.y),1);
}`

export function makeGlass(canvas) {
  const gl = canvas.getContext('webgl2', {antialias: false, alpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false})
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(shader))
  }
  gl.linkProgram(program)
  gl.useProgram(program)
  const at = Object.fromEntries(['res', 'fitA', 'fitB', 'spot', 'grow', 'turn', 'mood'].map(n => [n, gl.getUniformLocation(program, n)]))
  const SLOTS = ['filmA', 'filmB', 'nameA', 'nameB', 'glowA', 'glowB', 'shape']
  SLOTS.forEach((n, i) => gl.uniform1i(gl.getUniformLocation(program, n), i))
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

  const texture = (wrap = gl.CLAMP_TO_EDGE) => {
    const t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([4, 6, 12, 255]))
    return t
  }
  const shape = texture()
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, SIZE, SIZE, 0, gl.RED, gl.FLOAT, field())
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

  return {
    gl, texture,
    picture: () => texture(gl.MIRRORED_REPEAT),
    fill(t, source, channels = gl.RGBA) {
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, channels === gl.RED ? gl.R8 : gl.RGBA, channels, gl.UNSIGNED_BYTE, source)
    },
    forget: t => gl.deleteTexture(t),
    draw({a, b, x, y, scale, grow, plain, nameA, nameB, yaw, pitch, veil = 1, fade = 1}) {
      const W = canvas.width, H = canvas.height, cover = f => {
        const k = W / H / f.ratio, z = 1 / (f.zoom || 1), sx = Math.min(1, k) * z, sy = Math.min(1, 1 / k) * z
        return [sx, sy, (1 - sx) * (f.focus ?? .5), (1 - sy) * .5]
      }
      gl.viewport(0, 0, W, H)
      ;[a.film, b.film, a.name, b.name, a.glow, b.glow, shape].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t) })
      gl.uniform2f(at.res, W, H)
      gl.uniform4fv(at.fitA, cover(a))
      gl.uniform4fv(at.fitB, cover(b))
      gl.uniform3f(at.spot, x, y, scale)
      gl.uniform4f(at.grow, grow, plain, nameA, nameB)
      gl.uniform4f(at.mood, veil, fade, a.ink, b.ink)
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
      gl.uniformMatrix3fv(at.turn, false, [cy, sy * sp, -sy * cp, 0, cp, sp, sy, -cy * sp, cy * cp])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
  }
}
