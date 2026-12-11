import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, ArrowUpRight, Maximize2, X, Play, Pause, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
const views = [
  {
    "title": "Corner façade",
    "group": "Exterior",
    "lighting": "Daylight",
    "pairTitle": "Façade after dark",
    "description": "Daylight view of the residential façade and rooftop edge.",
    "src": "/images/exterior-corner-day-C-Ct9L21.jpg",
    "highlights": [
      [
        "Elevation",
        "G + 5 Storeys + Rooftop Deck"
      ],
      [
        "Planning",
        "100% Vastu-Aligned Layout"
      ],
      [
        "Daylight",
        "Open-to-Sky Ventilation Shafts"
      ]
    ]
  },
  {
    "title": "Façade after dark",
    "group": "Exterior",
    "lighting": "After Dark",
    "pairTitle": "Corner façade",
    "description": "The same exterior with evening illumination.",
    "src": "/images/exterior-corner-night-kRldMfgf.jpg",
    "highlights": [
      [
        "Lighting",
        "Warm Architectural Uplights"
      ],
      [
        "Perimeter",
        "Palm-Lined Green Buffer"
      ],
      [
        "Security",
        "24/7 Monitored Gated Entry"
      ]
    ]
  },
  {
    "title": "Entrance at dusk",
    "group": "Exterior",
    "lighting": "After Dark",
    "description": "The arrival drive and main entrance at Aristo Marvel.",
    "src": "/images/entry-dusk-CI6lxvjE.jpg",
    "highlights": [
      [
        "Arrival",
        "Landscaped Porte-Cochère"
      ],
      [
        "Traffic",
        "Basement Ramp at Perimeter"
      ],
      [
        "Address",
        "Neeladri Layout, E-City Phase 1"
      ]
    ]
  },
  {
    "title": "Central courtyard",
    "group": "Amenities",
    "lighting": "Daylight",
    "pairTitle": "Courtyard after dark",
    "description": "The central garden and children’s play area viewed from above.",
    "src": "/images/courtyard-aerial-day-BxjFpf88.jpg",
    "highlights": [
      [
        "Green Core",
        "100% Vehicle-Free Courtyard"
      ],
      [
        "Play Zones",
        "Dedicated Kids’ Activity Lawns"
      ],
      [
        "Airflow",
        "Cross-Ventilated Central Spine"
      ]
    ]
  },
  {
    "title": "Courtyard after dark",
    "group": "Amenities",
    "lighting": "After Dark",
    "pairTitle": "Central courtyard",
    "description": "Evening lighting around the courtyard and its walking paths.",
    "src": "/images/courtyard-aerial-night-C2GYh41q.jpg",
    "highlights": [
      [
        "Promenade",
        "Illuminated Walking & Jogging Loop"
      ],
      [
        "Gathering",
        "Shaded Pergola Seating Pavilions"
      ],
      [
        "Ambience",
        "Low-Glare Bollard Landscape Lighting"
      ]
    ]
  },
  {
    "title": "Open-air leisure pool",
    "group": "Amenities",
    "lighting": "Daylight",
    "description": "A pool set within the landscaped residential courtyard.",
    "src": "/images/pool-day-CuXoI6L0.jpg",
    "highlights": [
      [
        "Pool Deck",
        "Main Leisure Pool & Toddlers’ Bay"
      ],
      [
        "Setting",
        "Surrounded by Tropical Palms"
      ],
      [
        "Access",
        "Direct Connectivity to Clubhouse"
      ]
    ]
  },
  {
    "title": "Clubhouse lounge",
    "group": "Amenities",
    "lighting": "Interior",
    "description": "An architectural rendering of a shared clubhouse space.",
    "src": "https://aakruthi-group.vercel.app/assets/clubhouse-lounge-ClorRkS8.jpg",
    "highlights": [
      [
        "Community",
        "Indoor Lounge & Multipurpose Hall"
      ],
      [
        "Wellness",
        "Equipped Fitness & Recreation Deck"
      ],
      [
        "Comfort",
        "Double-Height Glazed Views"
      ]
    ]
  },
  {
    "title": "Living room",
    "group": "Interiors",
    "lighting": "Interior",
    "description": "An interior rendering of an Aristo Marvel living space.",
    "src": "https://aakruthi-group.vercel.app/assets/interior-living-By56TjDd.jpg",
    "highlights": [
      [
        "Proportions",
        "Zero-Dead-Space Living & Dining"
      ],
      [
        "Finishes",
        "Large-Format Vitrified Flooring"
      ],
      [
        "Natural Light",
        "Full-Height Sliding Balcony Doors"
      ]
    ]
  },
  {
    "title": "Bedroom",
    "group": "Interiors",
    "lighting": "Interior",
    "description": "An interior rendering of a bedroom.",
    "src": "https://aakruthi-group.vercel.app/assets/interior-bedroom-C84bF30w.jpg",
    "highlights": [
      [
        "Privacy",
        "Fewer Shared Structural Walls"
      ],
      [
        "Storage",
        "Dedicated Wardrobe Niche"
      ],
      [
        "Ventilation",
        "Wide Acoustic-Insulated Windows"
      ]
    ]
  },
  {
    "title": "Kitchen",
    "group": "Interiors",
    "lighting": "Interior",
    "description": "An interior rendering of the kitchen and work surfaces.",
    "src": "https://aakruthi-group.vercel.app/assets/interior-kitchen-CvKweCTf.jpg",
    "highlights": [
      [
        "Ergonomics",
        "Parallel / L-Shaped Granite Counter"
      ],
      [
        "Utility",
        "Attached Ventilated Utility Deck"
      ],
      [
        "Fittings",
        "Provision for Chimney & Water Purifier"
      ]
    ]
  },
  {
    "title": "Private balcony",
    "group": "Interiors",
    "lighting": "Interior",
    "description": "A residential balcony with an outlook over the development.",
    "src": "https://aakruthi-group.vercel.app/assets/interior-balcony-BhSLRxfr.jpg",
    "highlights": [
      [
        "Outlook",
        "Courtyard & Landscaped Setback Views"
      ],
      [
        "Safety",
        "Toughened Glass & MS Railing"
      ],
      [
        "Space",
        "Sit-Out Deck for Morning Coffee"
      ]
    ]
  }
];
function Photo({src,alt,className}:{src:string;alt:string;className:string}) {
 return <img src={src} alt={alt} className={className} onError={e=>{if(e.currentTarget.getAttribute('src')?.startsWith('/images/'))e.currentTarget.src='https://aakruthi-group.vercel.app/assets/'+src.split('/').pop();}}/>;
}
export default function HomeView(){
 const reduce = useReducedMotion();
 const [filter,setFilter]=useState('All views');
 const [active,setActive]=useState(0);
 const [auto,setAuto]=useState(false);
 const [zoom,setZoom]=useState(false);
 const filtered=views.map((v,i)=>({...v,id:i})).filter(v=>filter==='All views'||v.group===filter);
 const current=views[active];
 const position=filtered.findIndex(v=>v.id===active);
 const pair=views.findIndex(v=>v.title===current.pairTitle);
 function move(step:number){setActive(filtered[(position+step+filtered.length)%filtered.length].id);}
 useEffect(()=>{if(!auto||zoom)return;const timer=window.setInterval(()=>{setActive(old=>{const ids=views.map((v,i)=>({v,i})).filter(({v})=>filter==='All views'||v.group===filter).map(({i})=>i);return ids[(ids.indexOf(old)+1)%ids.length];});},4500);return()=>window.clearInterval(timer);},[auto,filter,zoom]);
 useEffect(()=>{if(!zoom)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';const handler=(e:KeyboardEvent)=>{if(e.key==='Escape')setZoom(false);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setActive(old=>{const ids=views.map((v,i)=>({v,i})).filter(({v})=>filter==='All views'||v.group===filter).map(({i})=>i);return ids[(ids.indexOf(old)+(e.key==='ArrowRight'?1:-1)+ids.length)%ids.length];});}};window.addEventListener('keydown',handler);return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',handler);};},[zoom,filter]);
 return <main className="bg-ivory text-navy">
 <section className="site-container py-10 lg:py-16">
 <motion.div initial={{opacity:0,y:reduce?0:20}} animate={{opacity:1,y:0}} className="grid items-end gap-6 lg:grid-cols-2">
 <div><p className="section-label">Aristo Marvel · Home View</p><h1 className="mt-5 font-display text-[clamp(3rem,7vw,6rem)] leading-none">Inside <br/><i className="text-gold-dark">Aristo Marvel.</i></h1></div>
 <div><p className="max-w-md text-base leading-8 text-muted">Start at the façade, look down into the courtyard, then step inside the residences.</p><a href="#gallery" className="btn-primary mt-6">Explore the gallery <ArrowRight size={18}/></a></div>
 </motion.div>
 <motion.figure initial={{opacity:0,scale:reduce?1:.98}} animate={{opacity:1,scale:1}} transition={{duration:reduce?0:.7}} className="relative mt-8 overflow-hidden bg-navy"><Photo src={views[2].src} alt="Aristo Marvel entrance at dusk" className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[530px]"/><figcaption className="absolute bottom-0 right-0 bg-navy px-5 py-4 text-xs text-gold">Aristo Marvel · Electronic City Phase 1</figcaption></motion.figure>
 </section>
 <section id="gallery" className="scroll-mt-28 bg-navy py-14 text-white lg:py-24"><div className="site-container">
 <motion.div initial={{opacity:0,y:reduce?0:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-label section-label-light">Visual walkthrough · 11 views</p><h2 className="mt-4 font-display text-4xl lg:text-6xl">Explore the property</h2></div><button onClick={()=>setAuto(v=>!v)} aria-pressed={auto} className="flex items-center gap-2 rounded-full border border-gold px-5 py-3 text-sm text-gold">{auto?<Pause size={16}/>:<Play size={16}/>} {auto?'Pause auto-tour':'Auto-tour'}</button></motion.div>
 <div className="my-7 flex flex-wrap gap-2">{['All views','Exterior','Amenities','Interiors'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setActive(views.findIndex(v=>f==='All views'||v.group===f));}} className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${filter===f?'border-gold bg-gold text-navy':'border-white/25 hover:bg-white/10'}`}>{f}</button>)}</div>
 <div className="grid gap-0 border border-white/15 lg:grid-cols-[1.65fr_1fr]">
 <div className="relative min-w-0 overflow-hidden bg-black"><AnimatePresence initial={false} mode="wait"><motion.div key={active} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduce?0:.22}} className="aspect-[4/3] h-full min-h-[260px] sm:aspect-video lg:aspect-auto"><Photo src={current.src} alt={current.title} className="h-full w-full object-contain"/></motion.div></AnimatePresence><div className="absolute left-3 top-3 flex gap-2 text-xs"><span className="bg-navy/90 px-3 py-2">{current.group}</span><span className="bg-gold px-3 py-2 text-navy">{current.lighting}</span></div><button onClick={()=>setZoom(true)} className="absolute bottom-3 right-3 flex items-center gap-2 bg-navy/90 px-3 py-3 text-xs">Enlarge image <Maximize2 size={16}/></button></div>
 <div className="flex flex-col justify-center bg-navy-light p-6 lg:p-9"><div className="flex items-center justify-between"><span className="font-display text-4xl text-gold">{String(position+1).padStart(2,'0')}</span><span className="text-xs text-white/60">/ {filtered.length}</span></div><AnimatePresence mode="wait" initial={false}><motion.div key={active} initial={{opacity:0,y:reduce?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduce?0:.2}} aria-live="polite"><h3 className="mt-4 font-display text-3xl">{current.title}</h3><p className="mt-3 text-sm leading-7 text-white/75">{current.description}</p><dl className="mt-5">{current.highlights.map(([k,v])=><div key={k} className="border-t border-white/15 py-3"><dt className="text-xs text-gold">{k}</dt><dd className="mt-1 text-sm">{v}</dd></div>)}</dl></motion.div></AnimatePresence>
 {pair>=0&&<button onClick={()=>setActive(pair)} className="mt-3 flex items-center gap-2 text-sm text-gold">{current.lighting==='Daylight'?<Moon size={16}/>:<Sun size={16}/>} Switch to {current.lighting==='Daylight'?'after dark':'daylight'}</button>}
 <div className="mt-6 flex gap-3"><button aria-label="Previous view" onClick={()=>move(-1)} className="rounded-full border border-white/30 p-3 hover:bg-white/10"><ArrowLeft size={19}/></button><button aria-label="Next view" onClick={()=>move(1)} className="rounded-full bg-gold p-3 text-navy"><ArrowRight size={19}/></button></div></div></div>
 <div className="mt-5 flex snap-x gap-3 overflow-x-auto pb-4" aria-label="Property thumbnails">{filtered.map(v=><button key={v.id} aria-pressed={active===v.id} onClick={()=>setActive(v.id)} className={`w-36 shrink-0 snap-start overflow-hidden border text-left transition-colors sm:w-44 ${active===v.id?'border-gold bg-gold text-navy':'border-white/20 bg-navy-light'}`}><Photo src={v.src} alt={v.title} className="h-24 w-full object-cover"/><span className="block p-3 text-xs font-semibold">{v.title}<span className="mt-1 block font-normal opacity-75">{v.group}</span></span></button>)}</div></div></section>
 <section className="site-container py-14 lg:py-24"><motion.div initial={{opacity:0,y:reduce?0:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"><figure><Photo src={views[3].src} alt="Aristo Marvel central courtyard" className="aspect-[5/4] w-full object-cover"/><figcaption className="mt-3 text-xs text-muted">Aristo Marvel · Central courtyard</figcaption></figure><div><p className="section-label">Aristo Marvel floor plans</p><h2 className="mt-4 font-display text-5xl">Find your layout.</h2><p className="mt-5 text-sm leading-8 text-muted">Explore the 2 &amp; 3 BHK residences across A Wing and B Wing, and see how both wings are arranged around the courtyard.</p><Link to="/features#floor-plans" onClick={()=>window.setTimeout(()=>document.getElementById('floor-plans')?.scrollIntoView(),150)} className="btn-primary mt-6">Explore floor plans <ArrowRight size={18}/></Link></div></motion.div></section>
 <section className="border-t border-line bg-white py-14"><div className="site-container flex flex-wrap items-center justify-between gap-7"><div><p className="section-label">Visit us in Bengaluru</p><h2 className="mt-3 font-display text-4xl lg:text-5xl">Come see it <i className="text-gold-dark">for yourself.</i></h2><p className="mt-4 max-w-md text-sm leading-7 text-muted">Request model floor plans, brochures, or a guided walkthrough at Electronic City Phase 1.</p></div><div className="flex flex-wrap gap-3"><Link to="/contact" className="btn-primary">Enquire now <ArrowRight size={17}/></Link><a href="#gallery" className="btn-secondary">Home views <ArrowUpRight size={17}/></a></div></div></section>
 <AnimatePresence>{zoom&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4 text-white" onClick={()=>setZoom(false)}><button autoFocus aria-label="Close image" onClick={()=>setZoom(false)} className="absolute right-4 top-4 rounded-full bg-white/15 p-3"><X size={24}/></button><div onClick={e=>e.stopPropagation()} className="flex max-h-[90vh] w-full max-w-6xl flex-col items-center"><Photo src={current.src} alt={current.title} className="max-h-[72vh] max-w-full object-contain"/><div className="mt-4 flex items-center gap-6"><button aria-label="Previous image" onClick={()=>move(-1)} className="p-3"><ArrowLeft/></button><p>{current.title} · {position+1}/{filtered.length}</p><button aria-label="Next image" onClick={()=>move(1)} className="p-3"><ArrowRight/></button></div></div></motion.div>}</AnimatePresence>
 </main>;
}
