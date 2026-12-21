// Sample the five silhouettes once. Each point keeps its depth and orbit across chapters.
export function constellation(canvas: HTMLCanvasElement, labels: string[]) {
  const ctx=canvas.getContext('2d');
  const mask=document.createElement('canvas');
  mask.width=320;
  mask.height=200;
  const pen=mask.getContext('2d',{willReadFrequently:true});
  if(!ctx||!pen) return null;
  const shapes=labels.map(label=>{
    pen.clearRect(0,0,320,200);
    pen.font='bold 230px Arial';
    pen.textAlign='center';
    pen.fillText(label,160,182);
    const pixels=pen.getImageData(0,0,320,200).data;
    const points:number[]=[];
    for(let i=0;i<64000;i++) if(pixels[i*4+3]>120) points.push(i);
    return points;
  });
  const count=4400;
  const points=Array.from({length:count},(_,i)=>({
    index:Math.random(),depth:Math.random()-.5,angle:i*2.4,x:0,y:0,fromX:0,fromY:0,
    color:['#657bff','#966aff','#c792ff','#eae5ff'][i%4],
  }));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, paused=false, frame=0, last=0, active=-1, start=0;
  const draw=(now:number)=>{
    frame=0;
    const still=motion.matches||paused;
    if(!still&&visible) frame=requestAnimationFrame(draw);
    if(now-last<31 && !still) return;
    last=now;
    const progress=still?1:Math.min(1,Math.max(0,(now-start)/980));
    const blend=progress*progress*(3-2*progress);
    const burst=Math.sin(Math.PI*blend);
    const time=still?0:now/1000;
    const yaw=Math.sin(time*.79)*.21+burst*.6;
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    const scale=canvas.width/400;
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
    ctx.clearRect(-201,-126,402,252);
    ctx.globalCompositeOperation='lighter';
    const shape=shapes[active];
    for(const point of points){
      const {index,angle,depth}=point;
      const dest=shape[Math.floor(index*shape.length)];
      point.x=point.fromX*(1-blend)+(dest%320-160)*blend;
      point.y=point.fromY*(1-blend)+(Math.floor(dest/320)-102)*blend;
      const orbit=angle+time*.55;
      const z=depth*(35+burst*230);
      const x=point.x*cos+z*sin+Math.cos(orbit)*(burst*85+1.8);
      const y=point.y+Math.sin(orbit)*(burst*88+1.8);
      const lens=510/(510-z+point.x*sin);
      const radius=lens*(1.9+depth);
      ctx.fillStyle=point.color;
      ctx.globalAlpha=.72+.25*Math.sin(angle+time*2.3);
      ctx.fillRect(x*lens,y*lens,radius,radius);
    }
    // A fine ring of drifting particles continues the signal from the portraits.
    for(let i=0;i<480;i++){
      const a=i*2.4+time*.24;
      const x=Math.cos(a)*(172+8*Math.sin(i));
      const y=Math.sin(a)*(47+10*Math.cos(i*2.2))-x*.27;
      ctx.globalAlpha=.31+.3*Math.sin(a*3+time);
      ctx.fillStyle='#a98aff';
      ctx.fillRect(x,y,1.5,1.5);
    }
    canvas.dataset.ready='true';
  };
  const refresh=()=>{
    cancelAnimationFrame(frame);
    last=-100;
    if(visible) draw(performance.now());
  };
  function show(i:number){
    if(i===active)return;
    start=active<0? -1000:performance.now();
    active=i;
    for(const p of points){p.fromX=p.x;p.fromY=p.y;}
    refresh();
  }
  show(0);
  const resize=new ResizeObserver(()=>{
    const width=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));
    canvas.width=width;
    canvas.height=Math.round(width*.625);
    refresh();
  });
  resize.observe(canvas);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();});
  observer.observe(canvas);
  motion.addEventListener('change',refresh);
  return {show,pause(value:boolean){paused=value;refresh();},destroy(){
    observer.disconnect();
    resize.disconnect();
    motion.removeEventListener('change',refresh);
    cancelAnimationFrame(frame);
  }};
}
