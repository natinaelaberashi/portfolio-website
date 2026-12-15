import React, { useEffect, useRef, useState } from 'react';
import './journey.scss';

const categories = ['All', 'Academic milestones', 'Global teamwork', 'Life in Poland', 'European experiences'] as const;
type Category = typeof categories[number];
type Photo = { image: string; alt: string };
type Moment = { image: string; photos?: Photo[]; category: Exclude<Category, 'All'>; title: string; caption: string; place: string; credit?: string; };
const moments: Moment[] = [
  {image:'masters-graduation',category:'Academic milestones',title:'A master’s milestone',place:'Gliwice, Poland · 2023',caption:'Celebrating my completed master’s degree in Management at the Silesian University of Technology alongside an international community of graduates.',credit:'Photo: Pina Studio (original watermark preserved)'},
  {image:'international-team',category:'Global teamwork',title:'Celebrating shared success',place:'Poland',caption:'Celebrating team achievements and the professional discipline, dedication and collaboration behind collective success.'},
  {image:'global-team-dinner',category:'Global teamwork',title:'Global leadership & collaboration',place:'Poland',caption:'Welcoming international colleagues and senior teams from the USA, UK, Australia and Spain to Poland, with conversations on team development and collaboration followed by a team dinner.'},
  {image:'polish-wedding',category:'Life in Poland',title:'Bridging cultures through friendship',place:'Poland',caption:'Celebrating a dear friend’s wedding — a joyful celebration of Polish and Ethiopian traditions, friendship and shared memories.',photos:[
    {image:'wedding-dance',alt:'Friends and wedding guests celebrating on the dance floor'},
    {image:'wedding-reception',alt:'The newlyweds and guests at the wedding reception'},
    {image:'wedding-celebration',alt:'The newlyweds arriving at their celebration'},
    {image:'wedding-couple',alt:'A joyful moment shared by the bride and groom'}
  ]},
  {image:'friends-outdoors',category:'Life in Poland',title:'Friendship beyond borders',place:'Poland',caption:'From relaxed gatherings and shared meals to football and time outdoors, meaningful friendships make new cultures feel like home.',photos:[
    {image:'friends-cafe',alt:'Relaxing with friends at an outdoor café'},
    {image:'friends-football',alt:'Friends spending time together on the football field'},
    {image:'friends-dinner',alt:'An evening gathering with friends'},
    {image:'friends-outside',alt:'Enjoying time with a friend at a café'},
    {image:'friends-relaxing',alt:'A relaxed moment catching up with a friend'},
    {image:'friends-presentation',alt:'Natinael speaking at a presentation (digitally enhanced)'},
    {image:'friends-krakow-portrait',alt:'Natinael near historic architecture in Kraków (digitally enhanced)'},
    {image:'friends-city-portrait',alt:'Natinael in a city centre (digitally enhanced)'},
    {image:'friends-evening-portrait',alt:'Natinael enjoying an evening in Poland (digitally enhanced)'},
    {image:'friends-warsaw-heritage',alt:'Natinael outside a historic church in Warsaw'}
  ]},
  {image:'engineering-milestone',category:'Academic milestones',title:'From engineering to Europe',place:'Ethiopia',caption:'Celebrating my engineering graduation journey at Addis College and the academic foundations that opened the door to postgraduate studies in Poland.'},
  {image:'team-celebration',category:'Global teamwork',title:'Professional connections beyond work',place:'Poland',caption:'Building a welcoming, inclusive team culture through meaningful connections and shared moments outside the workplace.'},
  {image:'warsaw-connections',category:'Life in Poland',title:'Poland, my second home',place:'Warsaw, Poland',caption:'Since moving to Poland in 2021, I have embraced new traditions, developed my career and built friendships across cultures.'},
  {image:'louvre',category:'European experiences',title:'Exploring European heritage',place:'Paris, France',caption:'Visiting the Louvre and discovering the art, architecture and history that enrich a global perspective.'},
  {image:'team-connections',category:'Global teamwork',title:'Strengthening team relationships',place:'Poland',caption:'Taking time to connect, exchange perspectives and build trust in a multicultural environment.'},
  {image:'arc-de-triomphe',category:'European experiences',title:'A wider world of perspectives',place:'Paris, France',caption:'Experiencing European culture firsthand and appreciating the value of curiosity and open-mindedness.'},
  {image:'networking-lunch',category:'Global teamwork',title:'Meaningful conversations',place:'Poland',caption:'Sharing experiences and perspectives with colleagues in a relaxed setting, supporting a positive team environment.'},
  {image:'paris-eiffel-street',category:'European experiences',title:'Discovering Paris',place:'Paris, France',caption:'From the Eiffel Tower to the banks of the Seine, exploring Paris through travel, cultural curiosity and new perspectives.',photos:[
    {image:'paris-eiffel-riverside',alt:'A visit to the Eiffel Tower in Paris'},
    {image:'paris-seine',alt:'Enjoying a sunny afternoon beside the Seine'},
    {image:'paris-eiffel-evening',alt:'The illuminated Eiffel Tower in the evening'}
  ]},
  {image:'team-dinner',category:'Global teamwork',title:'Team spirit in action',place:'Poland',caption:'Enjoying time together beyond the office and strengthening the relationships that support effective collaboration.'},
  {image:'warsaw-skyline',category:'Life in Poland',title:'A city that shaped my journey',place:'Warsaw, Poland',caption:'A view of the city where I have developed my professional experience and made lasting connections.'},
  {image:'paris-architecture',category:'European experiences',title:'Culture through architecture',place:'Paris, France',caption:'Exploring the architectural heritage of Europe and the stories that connect different communities.'}
];
const gallery = (m:Moment):Photo[] => [{image:m.image,alt:m.title},...(m.photos || [])];
const source = (image:string) => process.env.PUBLIC_URL + '/journey/' + image + '.webp';

export default function Journey(){
  const [category,setCategory] = useState<Category>('All');
  const [expanded,setExpanded] = useState(false);
  const [selected,setSelected] = useState<Moment|null>(null);
  const [photoIndex,setPhotoIndex] = useState(0);
  const selectedPhotos = selected ? gallery(selected) : [];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement|null>(null);
  const matches = category === 'All' ? moments : moments.filter(m=>m.category===category);
  const visible = category !== 'All' || expanded ? matches : matches.slice(0,6);
  useEffect(()=>{
    if(selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  },[selected]);
  const close=()=>{dialog.current?.close();setSelected(null);trigger.current?.focus();};
  return <section className="section journey" id="journey" aria-labelledby="journey-heading"><div className="wrap">
    <div className="section-head journey-heading"><div><p className="kicker">06 — BEYOND THE CV</p><h2 id="journey-heading">My international <em>journey.</em></h2></div><p>From Ethiopia to Poland and beyond — academic milestones, international teamwork and the connections that shape how I work and grow.</p></div>
    <div className="journey-banner"><span>ETHIOPIA <b>→</b> POLAND <b>→</b> EUROPE</span><p>Curiosity. Discipline. Cultural understanding.</p></div>
    <div className="filters journey-filters" role="group" aria-label="Filter international journey photographs">{categories.map(c=><button type="button" className={'filter'+(category===c?' active':'')} aria-pressed={category===c} key={c} onClick={()=>{setCategory(c);setExpanded(false);}}>{c}</button>)}</div>
    <div className="journey-grid">{visible.map(m=><article className="journey-card" key={m.image}>
      <button className="journey-image" type="button" aria-label={(m.photos?'Open photo collection: ':'Enlarge photograph: ')+m.title} onClick={e=>{trigger.current=e.currentTarget;setPhotoIndex(0);setSelected(m);}}>
        {m.photos?<div className={'journey-mosaic'+(m.image==='polish-wedding'?' journey-mosaic-wedding':'')}>
          {gallery(m).slice(0,m.image==='polish-wedding'?3:4).map(p=><div key={p.image}><img src={source(p.image)} loading="lazy" decoding="async" alt={p.alt}/></div>)}
        </div>:<img src={source(m.image)} loading="lazy" decoding="async" alt={m.title} className={m.category==='European experiences'?'journey-travel':''}/>}
        {m.photos&&<strong className="journey-photo-count">{gallery(m).length} photographs</strong>}<span aria-hidden="true">↗</span>
      </button>
      <div className="journey-copy"><p className="journey-meta">{m.category} <span>·</span> {m.place}</p><h3>{m.title}</h3><p>{m.caption}</p>{m.credit&&<small>{m.credit}</small>}</div>
    </article>)}</div>
    {category==='All'&&<button type="button" className="secondary journey-more" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Show fewer photographs':'Explore all '+moments.length+' moments'} <span aria-hidden="true">{expanded?'↑':'↓'}</span></button>}
    <dialog ref={dialog} className="journey-dialog" aria-label={selected?.title || 'Photograph'} onClose={()=>{setSelected(null);trigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>{selected&&<div className="journey-dialog-content"><button type="button" className="journey-close" onClick={close} aria-label="Close photograph">×</button><div className={'journey-viewer'+(selected.photos?' journey-viewer-collection':'')}>
      <img src={source(selectedPhotos[photoIndex].image)} alt={selectedPhotos[photoIndex].alt}/>
      {selected.photos&&<p className="journey-viewer-caption" aria-live="polite">{selectedPhotos[photoIndex].alt} · {photoIndex+1} of {selectedPhotos.length}</p>}
    </div>{selected.photos&&<div className="journey-thumbnails" role="group" aria-label="Select a photograph">{selectedPhotos.map((p,i)=><button type="button" key={p.image} aria-label={p.alt} aria-pressed={i===photoIndex} onClick={()=>setPhotoIndex(i)}><img src={source(p.image)} alt="" /></button>)}</div>}<div><h3>{selected.title}</h3><p>{selected.caption}</p>{selected.credit&&<small>{selected.credit}</small>}</div></div>}</dialog>
  </div></section>;
}
