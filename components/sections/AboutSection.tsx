'use client';

import { brandFonts } from '@/components/conceptos/kit/fonts';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { chapters, founders } from '@/data/story';
import { constellation } from './story/constellation';
import s from './story/story.module.css';

function Circuit() {
  return <svg className={s.circuit} aria-hidden="true" viewBox="0 0 700 250" fill="none">
    <defs>
      <linearGradient id="signal"><stop stopColor="#4f89ff"/><stop offset=".52" stopColor="#d4c4ff"/><stop offset="1" stopColor="#ac54ff"/></linearGradient>
      <radialGradient id="relay" cx=".36" cy=".26" r=".8">
        <stop stopColor="white"/><stop offset=".22" stopColor="#cbbcff"/><stop offset=".48" stopColor="#9867ff"/>
        <stop offset=".84" stopColor="#3924be"/><stop offset="1" stopColor="#dccbff"/>
      </radialGradient>
    </defs>
    {Array.from({length:29},(_,i)=>{
      const d=i-14;
      return <path key={i} stroke="url(#signal)" strokeWidth={d===0?2:.8} opacity={d===0?1:.25}
        d={`M-40 ${210+d*4} Q15 172 60 159 C110 ${143+d*3} 150 ${155-d*3} 207 174 S300 ${205+d*3} 350 144 S450 ${34-d*3} 495 67 S580 ${170+d*3} 637 120 Q685 ${85-d*4} 745 ${16+d*5}`}/>
    })}
    {[[60,159],[207,174],[350,144],[495,67],[637,120]].map(([x,y],i)=>
      <g key={x} transform={`translate(${x} ${y})`}>
        <circle r="18" stroke="#c2acff" opacity=".55"/>
        <circle r="12" fill="url(#relay)" style={{animationDelay:i*.54+'s'}}/>
      </g>)}
  </svg>;
}

export default function AboutSection(){
  const [person,setPerson]=useState(-1);
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const canvas=useRef<HTMLCanvasElement>(null);
  const story=useRef<HTMLDivElement>(null);
  const intro=useRef<HTMLDivElement>(null);
  const scene=useRef<ReturnType<typeof constellation> | null>(null);

  useEffect(()=>{
    const area=story.current!;
    const hero=intro.current!;
    const articles=Array.from(area.querySelectorAll('article'));
    scene.current=constellation(canvas.current!,chapters.map(c=>c.value));
    const update=()=>{
      const focus=innerHeight*(innerWidth<=760?.64:.52);
      let current=0;
      articles.forEach((article,i)=>{
        if(article.getBoundingClientRect().top<=focus) current=i;
      });
      setActive(current);
      scene.current?.show(current);
    };
    const watch=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.target===hero) hero.dataset.visible=String(entry.isIntersecting);
        else if(entry.isIntersecting){
          update();
          window.addEventListener('scroll',update,{passive:true});
          window.addEventListener('resize',update);
        } else {
          window.removeEventListener('scroll',update);
          window.removeEventListener('resize',update);
        }
      }
    });
    watch.observe(area);
    watch.observe(hero);
    return ()=>{
      watch.disconnect();
      window.removeEventListener('scroll',update);
      window.removeEventListener('resize',update);
      scene.current?.destroy();
    };
  },[]);

  const chapter=chapters[active];
  return <section id="about-section" className={brandFonts+' '+s.section} data-paused={paused}>
    <div ref={intro} className={s.intro}>
      <div className={s.copy}>
        <small>03 &nbsp; / &nbsp; Quiénes somos</small>
        <h2>Cinco nodos.<br/>Dos días.<br/><em>Así empezó.</em></h2>
        <p>Somos Samuel y Santiago. Construimos NextFlow mientras estudiábamos Ingeniería de Sistemas y Telecomunicaciones en la Universidad de Manizales.</p>
        <a href="#historia">Cómo empezamos ↓</a>
      </div>
      <div className={s.team} onPointerMove={e=>{
        if(paused || e.pointerType!=='mouse')return;
        const box=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--shift',((e.clientX-box.left)/box.width-.5)*24+'px');
      }} onPointerLeave={e=>e.currentTarget.style.removeProperty('--shift')}>
        <div className={s.pair}>
          {founders.map(({name,photo},i)=>
            <button key={name} type="button" aria-expanded={person===i} aria-controls="perfil"
              onClick={()=>setPerson(person===i?-1:i)}>
              <Image width={600} height={800} sizes="(max-width:760px) 52vw, 380px" alt="" src={photo}/>
              <strong>{name}<b>{person===i?'−':'+'}</b></strong>
              <small>Cofundador</small>
            </button>)}
          <Circuit/>
        </div>
        <p id="perfil" aria-live="polite" hidden={person<0}>{founders[person]?.bio}</p>
      </div>
      <button type="button" className={s.pause} aria-label={paused?'Reanudar animación':'Pausar animación'}
        onClick={()=>{scene.current?.pause(!paused);setPaused(!paused)}}>{paused?'▶':'Ⅱ'}</button>
    </div>
    <div id="historia" ref={story} className={s.story}>
      <aside>
        <small>Nuestra historia &nbsp; / &nbsp; 0{active+1}</small>
        <div className={s.number} aria-hidden="true"><canvas ref={canvas}/><span>{chapter.value}</span></div>
        <em>{chapter.unit}</em>
        <nav aria-label="Capítulos de nuestra historia">
          {chapters.map((item,i)=><button type="button" key={item.id} aria-label={item.label}
            aria-current={i===active?'step':undefined} onClick={()=>{
              document.getElementById('nf-'+item.id)?.scrollIntoView({block:'start',behavior:paused||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
            }}>0{i+1}</button>)}
        </nav>
      </aside>
      <div>{chapters.map(({id,title,label,first,second,value,unit},i)=>
        <article key={id} id={'nf-'+id} data-current={i===active}>
          <small>0{i+1} &nbsp; / &nbsp; {label}</small>
          <h3>{title}</h3>
          <span className="sr-only">{value} {unit}</span>
          <p>{first}</p><p>{second}</p>
          {i===4&&<a href="#services">Explora lo que construimos ↓</a>}
        </article>)}</div>
    </div>
  </section>;
}
