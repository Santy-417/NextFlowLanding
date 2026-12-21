// Two parametric surfaces, generated directly from vertex IDs. No per-frame buffer uploads.
const vertex = `#version 300 es
precision highp float;
uniform vec2 size, pointer;
uniform float time, energy, intensity;
uniform int mode;
out vec3 tint;
const float TAU=6.2831853;
float hash(float i){return fract(sin(i*127.13+42.)*43758.5453);}
mat2 rot(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
void main(){
 float id=float(gl_VertexID);
 float seed=hash(id), u=mod(id,256.)/255., v=floor(id/256.)/96.;
 float t=time, aspect=size.x/size.y;
 vec3 p;
 float brightness, radius;
 if(mode==0){
   // A travelling pulse twists the signal into a ribbon and releases particles at its crest.
   float x=u*2.-1., s=(v-.5)*2.;
   float phase=x*5.5-t*1.65;
   float pulse=exp(-32.*pow(abs(fract(t*.21)*2.-1.-x),2.));
   float warp=sin(phase+1.8*s)+.42*sin(x*9.+s*4.+t);
   float envelope=.27+.68*exp(-x*x*3.)+.24*pulse;
   float twist=cos(phase*.73+t*1.4+x*1.6);
   p=vec3(x*aspect*1.4,(.46*warp+.32*s*twist)*envelope,.59*s+.23*cos(phase));
   p.yz=rot(.38*sin(t*.7+x*3.)+pointer.y*.21)*p.yz;
   p.y+=x*.11*pointer.x;
   p.y*=.86-.18*intensity;
   if(v>.79) {
     p.y+=(seed-.5)*(.48+pulse*.55);
     p.x+=.055*cos(seed*21.+time);
   }
   float edge=pow(1.-abs(s),7.);
   brightness=(.28+.38*seed+.65*pulse+edge*.6)*(v>.79?.35:1.);
   tint=mix(vec3(.14,.37,1.),vec3(.67,.19,1.),smoothstep(-.85,.48,x));
   tint=mix(tint,vec3(.91,.91,1.),min(.8,pulse*.63+.23*edge));
   radius=1.35+.55*seed+pulse*.85;
 }else{
   // A polar lattice breathing in three dimensions with luminous orbital filaments.
   float a=u*TAU, b=(v-.5)*3.14159;
   vec3 n=vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b));
   float ripple=sin(5.*a+t*1.6)*cos(4.*b+t*.9)*cos(b);
   float r=.68+.106*ripple+.055*sin(8.*b-2.*t)+.024*cos(11.*a+9.*b-t);
   p=n*r;
   p.xz=rot(t*.38+pointer.x*.45)*p.xz;
   p.xy=rot(.52+t*.15)*p.xy;
   p.yz=rot(.25+pointer.y*.35)*p.yz;
   float Fresnel=pow(1.-abs(p.z/r),2.);
   float band=pow(max(0.,cos(b*11.-t*2.)),10.);
   brightness=(.22+Fresnel*.84+band*.7)*smoothstep(-.75,.16,p.z)*(.42+seed);
   tint=mix(vec3(.15,.41,1.),vec3(.78,.23,1.),smoothstep(-.6,.6,p.x+p.y));
   tint+=vec3(.44,.36,.26)*band;
   radius=1.6+.65*seed;
   if(v>=.88){
     float k=floor(id/256.)-85.;
     float orbit=a+t*(.47+.03*k);
     p=vec3(1.29*cos(orbit),.21*sin(orbit)+k*.016,.83*sin(orbit));
     p.xy=rot(.24+.32*sin(t*.56)+pointer.x*.24)*p.xy;
     brightness=.28+1.3*pow(u,24.);
     radius=1.35+pow(u,18.)*2.;
     tint=vec3(.53,.49,1.);
   }
   p*=min(.96,aspect*.69);
 }
 float proj=3.5/(3.5-p.z);
 p.xy*=proj*(1.+.075*energy+.1*intensity);
 gl_Position=vec4(p.x/aspect,p.y,0.,1.);
 float px=clamp(size.y/265.,.8,2.);
 gl_PointSize=max(1.,radius*px*proj);
 tint*=brightness*(.85+energy*.23+intensity*.6);
}`
const fragment = `#version 300 es
precision highp float;
in vec3 tint;
out vec4 color;
void main(){
 vec2 xy=gl_PointCoord*2.-1.;
 float f=max(0.,1.-dot(xy,xy));
 color=vec4(tint*f,max(max(tint.r,tint.g),tint.b)*f);
}`

export function particles(canvas: HTMLCanvasElement, isAI:boolean) {
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true,preserveDrawingBuffer:true})
 if(!gl)return null
 const program=gl.createProgram()
 if(!program)return null
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
   const shader=gl.createShader(type)
   if(!shader)return null
   gl.shaderSource(shader,src)
   gl.compileShader(shader)
   gl.attachShader(program,shader)
   gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
   console.warn(gl.getProgramInfoLog(program))
   gl.deleteProgram(program)
   return null
 }
 gl.useProgram(program)
 const loc=(name:string)=>gl.getUniformLocation(program,name)
 const size=loc('size'),time=loc('time'),pointer=loc('pointer'),energy=loc('energy'),intensity=loc('intensity')
 gl.uniform1i(loc('mode'),isAI?1:0)
 gl.enable(gl.BLEND)
 gl.blendFunc(gl.ONE,gl.ONE)
 return {
   render(t:number,x:number,y:number,focus:number,burst:number){
     gl.viewport(0,0,canvas.width,canvas.height)
     gl.clear(gl.COLOR_BUFFER_BIT)
     gl.uniform2f(size,canvas.width,canvas.height)
     gl.uniform2f(pointer,x,y)
     gl.uniform1f(time,t)
     gl.uniform1f(energy,focus)
     gl.uniform1f(intensity,burst)
     gl.drawArrays(gl.POINTS,0,256*96)
   },
   release(){gl.deleteProgram(program)}
 }
}
