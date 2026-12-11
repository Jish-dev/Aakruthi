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
   return <main className="bg-[#FAF8F4] text-[#081827]">
  <section className="site-container py-10 lg:py-16">
    <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
      <motion.figure initial={{opacity:0,y:reduce?0:18}} animate={{opacity:1,y:0}} className="relative overflow-hidden rounded-t-[100px] rounded-b-3xl bg-[#EDE5D8] p-2 sm:rounded-t-[160px]">
        <Photo src={views[2].src} alt="Aristo Marvel entrance at dusk" className="h-[320px] w-full rounded-t-[94px] rounded-b-2xl object-cover sm:h-[480px] sm:rounded-t-[154px]"/>
        <figcaption className="absolute bottom-6 left-6 right-6 rounded-xl bg-[#081827]/90 p-4 text-xs text-[#F4D98B]">Aristo Marvel · Electronic City Phase 1</figcaption>
      </motion.figure>
      <motion.div initial={{opacity:0,y:reduce?0:20}} animate={{opacity:1,y:0}} className="lg:pl-10">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#94702C]">Aristo Marvel · Home View</p>
        <h1 className="mt-5 font-display text-[clamp(3rem,6vw,6rem)] leading-[1.05]">Inside <br/><i className="text-[#94702C]">Aristo Marvel.</i></h1>
        <p className="mt-6 max-w-md text-base leading-8 text-[#59636B]">Start at the façade, look down into the courtyard, then step inside the residences.</p>
        <a href="#gallery" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#D4A74F] px-6 py-4 text-sm font-semibold">Explore the gallery <ArrowRight size={18}/></a>
      </motion.div>
    </div>
  </section>
  <section id="gallery" className="site-container scroll-mt-28 py-12 lg:py-20">
    <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-widest text-[#94702C]">Visual walkthrough · 11 views</p><h2 className="mt-3 font-display text-4xl lg:text-6xl">Explore the property</h2></div><button onClick={()=>setAuto(v=>!v)} aria-pressed={auto} className="flex items-center gap-2 rounded-full bg-[#081827] px-5 py-3 text-sm text-[#F4D98B]">{auto?<Pause size={16}/>:<Play size={16}/>} {auto?'Pause auto-tour':'Auto-tour'}</button></div>
    <div className="my-7 flex flex-wrap gap-2">{['All views','Exterior','Amenities','Interiors'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setActive(views.findIndex(v=>f==='All views'||v.group===f));}} className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${filter===f?'border-[#081827] bg-[#081827] text-white':'border-[#D8CDBD] bg-white hover:bg-[#EDE5D8]'}`}>{f}</button>)}</div>
    <div className="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
      <div className="order-2 flex snap-x gap-3 overflow-x-auto pb-3 lg:order-1 lg:max-h-[640px] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden" aria-label="Property thumbnails">{filtered.map(v=><button key={v.id} aria-pressed={active===v.id} onClick={()=>setActive(v.id)} className={`w-36 shrink-0 snap-start overflow-hidden rounded-xl border text-left transition-colors lg:flex lg:w-full lg:items-center ${active===v.id?'border-[#D4A74F] bg-[#EDE5D8]':'border-[#EDE5D8] bg-white'}`}><Photo src={v.src} alt={v.title} className="h-24 w-full object-cover lg:h-20 lg:w-24"/><span className="block p-3 text-xs font-semibold">{v.title}<span className="mt-1 block font-normal opacity-75">{v.group}</span></span></button>)}</div>
      <div className="order-1 min-w-0 lg:order-2">
        <div className="relative overflow-hidden rounded-3xl bg-[#081827]"><AnimatePresence initial={false} mode="wait"><motion.div key={active} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduce?0:.22}} className="aspect-[4/3] sm:aspect-video"><Photo src={current.src} alt={current.title} className="h-full w-full object-contain"/></motion.div></AnimatePresence><div className="absolute left-3 top-3 flex gap-2 text-xs"><span className="rounded-full bg-[#081827]/90 px-3 py-2 text-white">{current.group}</span><span className="rounded-full bg-[#F4D98B] px-3 py-2">{current.lighting}</span></div><button onClick={()=>setZoom(true)} className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-[#081827]/90 px-4 py-3 text-xs text-white">Enlarge image <Maximize2 size={16}/></button></div>
        <div className="mt-4 rounded-3xl bg-[#EDE5D8] p-5 sm:p-7"><div className="flex items-center justify-between gap-4"><span className="text-xs font-bold tracking-widest text-[#94702C]">{String(position+1).padStart(2,'0')} / {filtered.length}</span><div className="flex gap-2"><button aria-label="Previous view" onClick={()=>move(-1)} className="rounded-full border border-[#081827]/30 p-3"><ArrowLeft size={19}/></button><button aria-label="Next view" onClick={()=>move(1)} className="rounded-full bg-[#081827] p-3 text-white"><ArrowRight size={19}/></button></div></div>
        <AnimatePresence mode="wait" initial={false}><motion.div key={active} initial={{opacity:0,y:reduce?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduce?0:.2}} aria-live="polite"><h3 className="font-display text-3xl sm:text-4xl">{current.title}</h3><p className="mt-2 text-sm leading-7 text-[#59636B]">{current.description}</p><dl className="mt-5 grid gap-3 sm:grid-cols-3">{current.highlights.map(([k,v])=><div key={k} className="rounded-xl bg-white p-4"><dt className="text-xs font-bold text-[#94702C]">{k}</dt><dd className="mt-2 text-sm">{v}</dd></div>)}</dl></motion.div></AnimatePresence>
        {pair>=0&&<button onClick={()=>setActive(pair)} className="mt-5 flex items-center gap-2 rounded-full border border-[#94702C]/40 px-4 py-2 text-sm text-[#081827]">{current.lighting==='Daylight'?<Moon size={16}/>:<Sun size={16}/>} Switch to {current.lighting==='Daylight'?'after dark':'daylight'}</button>}</div>
      </div>
    </div>
  </section>
  <section className="site-container py-12 lg:py-20"><motion.div initial={{opacity:0,y:reduce?0:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="grid items-center gap-8 rounded-[32px] bg-[#081827] p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-16"><div><p className="text-xs font-bold uppercase tracking-widest text-[#F4D98B]">Aristo Marvel floor plans</p><h2 className="mt-4 font-display text-5xl">Find your layout.</h2><p className="mt-5 text-sm leading-8 text-white/80">Explore the 2 &amp; 3 BHK residences across A Wing and B Wing, and see how both wings are arranged around the courtyard.</p><Link to="/features#floor-plans" onClick={()=>window.setTimeout(()=>document.getElementById('floor-plans')?.scrollIntoView(),150)} className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#D4A74F] px-5 py-3 text-sm font-semibold text-[#081827]">Explore floor plans <ArrowRight size={18}/></Link></div><figure><Photo src={views[3].src} alt="Aristo Marvel central courtyard" className="aspect-[5/4] w-full rounded-2xl object-cover"/><figcaption className="mt-3 text-xs text-white/70">Aristo Marvel · Central courtyard</figcaption></figure></motion.div></section>
  <section className="site-container pb-14"><div className="flex flex-wrap items-center justify-between gap-7 rounded-[28px] bg-[#EDE5D8] p-7 sm:p-12"><div><p className="text-xs font-bold uppercase tracking-widest text-[#94702C]">Visit us in Bengaluru</p><h2 className="mt-3 font-display text-4xl lg:text-5xl">Come see it <i className="text-[#94702C]">for yourself.</i></h2><p className="mt-4 max-w-md text-sm leading-7 text-[#59636B]">Request model floor plans, brochures, or a guided walkthrough at Electronic City Phase 1.</p></div><div className="flex flex-wrap gap-3"><Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#081827] px-5 py-3 text-sm text-white">Enquire now <ArrowRight size={17}/></Link><a href="#gallery" className="inline-flex items-center gap-2 rounded-full border border-[#081827]/30 px-5 py-3 text-sm">Home views <ArrowUpRight size={17}/></a></div></div></section>
<AnimatePresence>{zoom&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4 text-white" onClick={()=>setZoom(false)}><button autoFocus aria-label="Close image" onClick={()=>setZoom(false)} className="absolute right-4 top-4 rounded-full bg-white/15 p-3"><X size={24}/></button><div onClick={e=>e.stopPropagation()} className="flex max-h-[90vh] w-full max-w-6xl flex-col items-center"><Photo src={current.src} alt={current.title} className="max-h-[72vh] max-w-full object-contain"/><div className="mt-4 flex items-center gap-6"><button aria-label="Previous image" onClick={()=>move(-1)} className="p-3"><ArrowLeft/></button><p>{current.title} · {position+1}/{filtered.length}</p><button aria-label="Next image" onClick={()=>move(1)} className="p-3"><ArrowRight/></button></div></div></motion.div>}</AnimatePresence>
 </main>;
}
