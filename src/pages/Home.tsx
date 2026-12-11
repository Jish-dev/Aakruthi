import { useState } from "react";
import { ArrowRight, ArrowUpRight, Building2, Compass, MapPin, Landmark, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
    { name: "Aristo Nova", description: "Contemporary Vastu-led apartments engineered for generous natural daylight, cross-ventilation, and zero-dead-space everyday living." },
    { name: "Aristo Palms", description: "Green-lined residential enclaves offering quiet canopy living with rapid connectivity to Bengaluru’s premier IT corridors." },
    { name: "Aristo Pearl", description: "Enduring urban homes shaped by classical Vastu principles, fewer shared walls, and transparent craftsmanship." },
];
const highlights = [
    { icon: Building2, label: "Residential portfolio", value: "4+", detail: "Aristo Enclaves" },
    { icon: Compass, label: "Architectural ethos", value: "100%", detail: "Vastu-Compliant" },
    { icon: MapPin, label: "Prime corridor", value: "Electronic City", detail: "Phase 1" },
    { icon: Landmark, label: "Approved lenders", value: "6+", detail: "Banking Partners" },
];
const advantages = [
    { title: "Courtyard-First Master Planning", label: "Vehicle-free greens", description: "Vehicle-free landscaped courtyards anchor the heart of the community—bringing native greenery, fresh air, and quiet gathering spaces to every doorstep.", image: "courtyard-aerial-day.webp", caption: "Central Landscaped Courtyard", detail: "100% pedestrian green core" },
    { title: "Vastu, Daylight & Cross-Ventilation", label: "Biophilic design", description: "Vastu-aligned floor plans pair fewer shared walls with open-to-sky shafts so natural light and breeze flow effortlessly through every room.", image: "exterior-day.webp", caption: "Vastu-aligned architecture", detail: "Natural light and ventilation" },
    { title: "Thoughtful Spaces for Every Generation", label: "Community amenities", description: "Dedicated children’s play zones, shaded seating pavilions, an open-air pool, and landscaped walking tracks offer restorative outdoor living for all ages.", image: "marvel-pool.webp", caption: "Community amenities", detail: "Spaces for every generation" },
    { title: "Transparent Legal & Finance Support", label: "Clear documentation", description: "Complete project documentation and streamlined home-loan assistance across leading national and international banking partners.", image: "entry-dusk-CI6lxvjE.jpg", caption: "Legal & finance support", detail: "Clear documentation" },
];
const banks = [
  { name: "State Bank of India", logo: "/public/sbi.png" },
  { name: "LIC Housing Finance", logo: "/public/LIC_Housing_Finance_logo.png" },
  { name: "Axis Bank", logo: "/public/axis-bank.png" },
  { name: "ICICI Bank", logo: "/public/icici.webp" },
  { name: "ING Vysya Bank", logo: "/public/ing-vysya.png" },
  { name: "Deutsche Bank", logo: "/public/deutsche.webp" },
];
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export default function Home() {
  const [night, setNight] = useState(false);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const selected = advantages[active];
  const reveal = { initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: reduced ? 0 : 0.65 } };
  return (
    <main className="bg-ivory text-navy">
      <section className="relative isolate overflow-hidden bg-ivory">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[38%] bg-navy lg:block" />
        <div className="site-container grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[.88fr_1.12fr] lg:gap-12 lg:py-16">
          <motion.div initial={{opacity:reduced?1:0,y:reduced?0:24}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:0.7}} className="relative z-10 min-w-0">
            <p className="section-label">Aakruthi Group · South Bengaluru</p>
            <h1 className="mt-6 font-display text-[clamp(2.8rem,5.1vw,5.2rem)] leading-[1.04] tracking-tight text-navy">Courtyard homes<br/> crafted in <em className="block text-gold-dark">Electronic City.</em></h1>
            <div className="my-6 h-px w-20 bg-gold" />
            <p className="max-w-md text-sm leading-7 text-muted sm:text-base">Vastu-compliant residences shaped by abundant natural light, vehicle-free landscaped courtyards, and enduring architectural proportion.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#developments" className="btn-primary">Explore developments <ArrowRight size={17}/></a><Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-navy/25 px-4 py-3 text-xs font-semibold text-navy transition hover:border-gold-dark hover:text-gold-dark">Schedule a private site visit <ArrowUpRight size={16}/></Link></div>
          </motion.div>
          <div className="relative min-w-0 pb-10 lg:pb-8">
            <motion.div initial={{opacity:reduced?1:0,y:reduced?0:20}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:0.8,delay:reduced?0:0.15}} className="relative overflow-hidden rounded-t-[64px] rounded-b-lg bg-navy sm:rounded-t-[100px]">
              <motion.img initial={{scale:reduced?1:1.06}} animate={{scale:1}} transition={{duration:reduced?0:1.2}} src="/images/entry-dusk-CI6lxvjE.jpg" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src='/entry-dusk-CI6lxvjE.jpg';}}} alt="Aristo Marvel residential development" fetchPriority="high" className="h-[320px] w-full object-cover sm:h-[430px] lg:h-[520px]"/>
            </motion.div>
            <motion.div initial={{opacity:reduced?1:0,x:reduced?0:-15}} animate={{opacity:1,x:0}} transition={{duration:reduced?0:0.6,delay:reduced?0:0.35}} className="absolute bottom-0 left-3 right-3 z-10 border-l-4 border-gold bg-navy px-5 py-5 text-white shadow-xl sm:left-0 sm:right-auto lg:-left-8 lg:px-7"><p className="font-display text-xl sm:text-2xl">Aristo Marvel · Flagship Enclave</p><p className="mt-2 flex items-center gap-2 text-xs text-white/80"><MapPin size={15} className="shrink-0 text-gold"/>Neeladri Layout, Electronic City Phase 1</p></motion.div>
          </div>
        </div>
      </section>
      <section className="site-container relative z-10 mt-5"><div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-[#eee9dd] shadow-sm lg:grid-cols-4">
        {highlights.map(({icon:Icon,label,value,detail},i)=><motion.article key={label} {...reveal} transition={{duration:reduced?0:0.5,delay:reduced?0:i*0.08}} className="flex items-start gap-3 border-b border-r border-navy/10 p-4 sm:p-6 lg:border-b-0"><Icon size={25} className="hidden shrink-0 text-gold-dark sm:block" strokeWidth={1.5}/><div><p className="text-[10px] font-bold uppercase tracking-wide">{label}</p><p className={`mt-1 font-bold tracking-tight ${i===2?'text-lg sm:text-xl':'text-3xl'}`}>{value}</p><p className="mt-1 text-xs">{detail}</p></div></motion.article>)}
      </div></section>
      <section id="developments" className="site-container py-8 lg:py-10">
        <motion.div {...reveal} className="mb-5 flex flex-wrap items-end justify-between gap-5"><div><p className="section-label">The Aristo Portfolio</p><h2 className="section-heading mt-3">Signature developments</h2></div><Link to="/about" className="inline-flex items-center gap-2 text-sm font-bold">About the builder <ArrowUpRight size={17}/></Link></motion.div>
        <motion.article {...reveal} className="grid overflow-hidden rounded-xl bg-navy text-white lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative h-56 overflow-hidden sm:h-64 lg:h-full"><img src="/images/marvel-pool.webp" alt="Aristo Marvel open-air pool and landscaped gardens" loading="lazy" className="h-full w-full object-cover"/></div>
          <div className="flex flex-col justify-center p-6 sm:p-8"><p className="section-label section-label-light">Neeladri Layout · Electronic City Phase 1</p><h3 className="mt-4 font-display text-4xl sm:text-5xl">Aristo Marvel</h3><p className="mt-3 text-sm font-bold">2 &amp; 3 BHK · Six storeys and rooftop deck</p><p className="mt-3 text-sm leading-6 text-white/80">Thoughtfully proportioned 2 and 3 BHK courtyard residences framed by landscaped gardens, sunlit open-to-sky shafts, an open-air pool, and a private clubhouse.</p><Link to="/homeview" className="btn-primary mt-5 w-fit">View Aristo Marvel renders <ArrowRight size={17}/></Link></div>
        </motion.article>
        <div className="mt-4 grid gap-4 md:grid-cols-3">{projects.map((project)=><motion.article key={project.name} {...reveal} className="group flex flex-col rounded-xl border border-line bg-gradient-to-br from-white to-[#eee9dd] p-5"><p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">Electronic City Vicinity</p><h3 className="mt-3 font-display text-3xl">{project.name}</h3><p className="mb-3 mt-2 text-sm leading-6 text-muted">{project.description}</p><Link to={`/contact?project=${encodeURIComponent(project.name)}`} className="mt-auto flex items-center gap-2 pt-2 text-sm font-bold hover:text-gold-dark">Enquire about {project.name}<ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1"/></Link></motion.article>)}</div>
      </section>
      <section className="bg-navy py-8 text-white lg:py-10"><div className="site-container">
        <motion.div {...reveal} className="mb-8 flex flex-wrap items-end justify-between gap-6"><div><p className="section-label section-label-light">A closer look at Aristo Marvel</p><h2 className="font-display text-[clamp(2rem,3.5vw,3.2rem)] text-white mt-3">From daylight to dusk</h2></div><div role="group" aria-label="Property lighting view" className="flex rounded-full border border-white/20 p-1">{[{value:false,label:'Day View',icon:Sun},{value:true,label:'Night View',icon:Moon}].map(({value,label,icon:Icon})=><button key={label} type="button" aria-pressed={night===value} onClick={()=>setNight(value)} className={`flex items-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition-colors ${night===value?'bg-gold text-navy':'text-white hover:bg-white/10'}`}><Icon size={17}/>{label}</button>)}</div></motion.div>
        <div className="grid gap-5 lg:grid-cols-2">{[{name:'Courtyard architecture',file:'exterior'},{name:'Vehicle-free central courtyard',file:'courtyard'}].map(item=><figure key={item.file} className="relative overflow-hidden rounded-xl border border-white/20 bg-navy-light"><div className="relative h-48 overflow-hidden sm:h-64"><AnimatePresence initial={false}><motion.img key={`${item.file}-${night}`} initial={{opacity:reduced?1:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:0.5}} src={`/images/${item.file}-${night?'night':'day'}.webp`} alt={`${item.name} ${night?'Night view':'Daylight'}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover"/></AnimatePresence></div><figcaption className="flex flex-wrap justify-between gap-2 border-t border-white/10 px-4 py-2 text-sm"><span>{item.name}</span><span className="text-gold">{night?'Night view':'Daylight'}</span></figcaption></figure>)}</div>
        <Link to="/homeview" className="btn-outline mt-7">Open the full gallery <ArrowRight size={17}/></Link>
      </div></section>
      <section className="site-container grid gap-7 py-8 lg:grid-cols-[.75fr_1.25fr] lg:py-10">
        <motion.div {...reveal}><p className="section-label">The Aakruthi Advantage</p><h2 className="section-heading mt-2">Designed for life around the courtyard.</h2><p className="mt-3 max-w-md text-sm leading-6 text-muted">From quiet morning walks to weekends by the open-air pool, shared green spaces are woven into the way every Aristo community is planned.</p><Link to="/about" className="btn-primary mt-4">Explore our philosophy <ArrowRight size={17}/></Link><figure className="mt-4 overflow-hidden rounded-lg bg-navy text-white"><AnimatePresence mode="wait" initial={false}><motion.div key={active} initial={{opacity:reduced?1:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:0.2}}><img src={`/images/${selected.image}`} alt={selected.caption} loading="lazy" className="h-28 w-full object-cover"/><figcaption className="px-3 py-2 text-xs"><span className="text-gold">{selected.caption}</span> · {selected.detail}</figcaption></motion.div></AnimatePresence></figure></motion.div>
        <div className="lg:border-l lg:border-line lg:pl-5">{advantages.map((item,i)=><motion.div key={item.title} {...reveal}><button type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={`grid w-full grid-cols-[36px_1fr] gap-3 border-b border-line px-2 py-4 text-left sm:grid-cols-[36px_1fr_1.35fr] ${active===i?'bg-[#eee9dd]':'hover:bg-white'}`}><span className="grid h-9 w-9 place-items-center rounded-md border border-gold/40 bg-white text-xs font-bold text-gold-dark">0{i+1}</span><span><span className="block text-sm font-bold">{item.title}</span><span className="mt-1 block text-[10px] font-bold uppercase text-gold-dark">{item.label}</span></span><span className="col-start-2 text-xs leading-5 text-muted sm:col-start-3">{item.description}</span></button></motion.div>)}</div>
      </section>
      <section className="border-y border-line bg-[#eee9dd] py-7"><div className="site-container grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]"><motion.div {...reveal} className="max-w-xl"><p className="section-label">Seamless financing</p><h2 className="section-heading mt-3">Approved home finance partners</h2><p className="mt-4 text-sm leading-7 text-muted">Pre-vetted project documentation for smooth loan processing with leading financial institutions.</p></motion.div><div className="grid grid-cols-2 gap-2 md:grid-cols-3">{banks.map((bank,i)=><motion.div key={bank.name} {...reveal} transition={{duration:reduced?0:0.4,delay:reduced?0:i*0.06}} className="flex min-h-14 items-center justify-center gap-2 rounded-lg border border-line bg-white p-3 text-center text-xs font-bold"><img src={bank.logo} alt="" loading="lazy" width={28} height={28} className="h-8 w-9 shrink-0 object-contain" onError={e => { e.currentTarget.style.display = "none"; }} /><span>{bank.name}</span></motion.div>)}</div></div></section>
      <section className="bg-navy text-white"><motion.div {...reveal} className="site-container relative isolate overflow-hidden py-8 lg:py-10"><div aria-hidden="true" className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-gold/20"/><div aria-hidden="true" className="absolute -right-8 -top-20 -z-10 h-72 w-72 rounded-full border border-gold/20"/><p className="section-label section-label-light">Visit us in Bengaluru</p><h2 className="font-display text-[clamp(2rem,3.5vw,3.2rem)] text-white mt-4">Come see it <em className="text-gold">for yourself.</em></h2><p className="mt-5 max-w-lg text-sm leading-7 text-white/75">Request model floor plans, brochures, or a guided walkthrough at Electronic City Phase 1.</p><div className="mt-5 flex flex-wrap gap-3 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2"><Link to="/contact" className="btn-primary">Enquire now <ArrowRight size={17}/></Link><Link to="/homeview" className="btn-outline">Home views <ArrowUpRight size={17}/></Link></div></motion.div></section>
    </main>
  );
}
