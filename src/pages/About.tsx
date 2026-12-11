import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const principles = [
  { tab: "Courtyards", title: "Courtyard-first planning", image: "courtyard-aerial-day-BxjFpf88.jpg", description: "Landscaped central courtyards create space for outdoor activity, fresh air and everyday encounters with neighbours." },
  { tab: "Vastu and light", title: "Vastu, daylight and ventilation", image: "exterior-corner-night-kRldMfgf.jpg", description: "Vastu-aligned floor plans pair fewer shared walls with open-to-sky shafts so natural light and breeze flow effortlessly through every room." },
  { tab: "All ages", title: "Spaces for every generation", image: "pool-day-CuXoI6L0.jpg", description: "Dedicated children’s play zones, shaded seating pavilions, an open-air pool, and landscaped walking tracks offer restorative outdoor living for all ages." },
  { tab: "Documentation", title: "Transparent project documentation", image: "entry-dusk-CI6lxvjE.jpg", description: "Complete project documentation and streamlined home-loan assistance across leading national and international banking partners." },
];

const portfolio = [
  { name: "Aristo Nova", description: "Contemporary residences designed around practical layouts and natural light." },
  { name: "Aristo Palms", description: "Green-lined residences with connections to Bengaluru’s IT corridors." },
  { name: "Aristo Pearl", description: "Urban residences with layouts informed by Vastu principles." },
];

const leaders = [
  { role: "Managing Director", name: "Tarun Kumar Choudhary", description: "Leads company strategy, land acquisition and architectural quality across Aakruthi’s Bengaluru developments." },
  { role: "Director", name: "Mahaboob Sharif", description: "Oversees engineering, project delivery and the customer experience across the Aristo communities." },
];

const advisors = [
  ["Development", "Aakruthi Group of Companies"],
  ["Architecture", "ThinkTanqq Design Studio (TDS)"],
  ["RCC consulting", "Structural Solutions, Bengaluru"],
  ["Legal advisory", "D. O. Kotresh & N. Rajkumar"],
  ["Vastu consulting", "Vedic Voice (T. Balraj Naidu)"],
];

const facts = [
  ["Location", "Electronic City, Bengaluru"],
  ["Flagship", "Aristo Marvel"],
  ["Layout", "Courtyard with A and B wings"],
  ["Amenities", "Open-air pool, clubhouse"],
];

export default function About() {
 const [active,setActive]=useState(0);
 const reduced=useReducedMotion();
 const selected=principles[active];
 const reveal={initial:{opacity:reduced?1:0,y:reduced?0:22},whileInView:{opacity:1,y:0},viewport:{once:true,amount:0.1},transition:{duration:reduced?0:0.6}};
 return <main className="about-brand bg-[#FAF8F4] text-[#081827] overflow-hidden">
 <style>{` .about-brand .section-heading{color:#081827;letter-spacing:-.035em} .about-brand .section-label{color:#94702C} .about-brand .section-label::before{background:#D4A74F} .about-brand .section-label-light{color:#F4D98B} .about-brand .text-muted{color:#555B60} .about-brand .btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#D4A74F;color:#081827;border:1px solid #D4A74F;border-radius:999px;padding:12px 20px;font-size:13px;font-weight:600} .about-brand .btn-primary:hover{background:#F4D98B} .about-brand .btn-outline{border-radius:999px;color:#081827;border-color:#081827} `}</style>
 <section className="site-container py-12 lg:py-16">
 <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
<motion.figure {...reveal} className="overflow-hidden rounded-[24px]"><motion.img initial={{scale:reduced?1:1.05}} animate={{scale:1}} transition={{duration:reduced?0:1.1}} src="/exterior-corner-night-kRldMfgf.jpg" alt="Aristo Marvel exterior" fetchPriority="high" className="h-[300px] w-full object-cover sm:h-[430px] lg:h-[520px]"/></motion.figure>
<motion.div {...reveal}><div><p className="section-label">Aakruthi Group of Companies</p><h1 className="mt-5 font-display text-[clamp(2.8rem,5.1vw,5.2rem)] leading-[.98] tracking-tight">Homes with room <em className="text-[#94702C]">for life.</em></h1></div><div><p className="text-base leading-7 text-muted">We build homes in Bengaluru around three everyday needs: natural light, fresh air and space to gather.</p><div className="mt-5 flex flex-wrap gap-3"><a href="#vision" className="btn-primary">Read our vision <ArrowRight size={16}/></a><Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-sm">Contact us <ArrowUpRight size={16}/></Link></div></div></motion.div>
</div>
<dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl bg-[#081827] text-white p-5 lg:grid-cols-4">{facts.map(([k,v])=><div key={k} className="border-r border-white/15 p-4 last:border-0"><dt className="text-xs uppercase tracking-wider text-[#F4D98B]">{k}</dt><dd className="mt-2 text-sm font-semibold">{v}</dd></div>)}</dl>
 </section>
 <section id="vision" className="scroll-mt-28 bg-white py-14 lg:py-20"><div className="site-container grid items-center gap-10 lg:grid-cols-2"><motion.figure {...reveal} className="relative overflow-hidden rounded-[24px] lg:order-2"><img src="/courtyard-aerial-day-BxjFpf88.jpg" alt="Inside the Aristo Marvel courtyard" loading="lazy" className="aspect-[5/4] w-full object-cover"/><figcaption className="bg-[#081827] p-5 text-sm text-white">Inside the Aristo Marvel courtyard</figcaption></motion.figure>
<motion.div {...reveal}><p className="section-label">Vision and ethos</p><h2 className="section-heading mt-4">Homes that make room for everyday life</h2><p className="mt-6 leading-8 text-muted">Across Electronic City and Bengaluru’s growth corridors, our Aristo portfolio includes Nova, Palms, Pearl and our flagship, Aristo Marvel.</p><p className="mt-4 leading-8 text-muted">Landscaped greenery, cross-ventilation and shared outdoor areas help families make the most of the spaces between their homes.</p><Link to="/features" className="btn-primary mt-7">See builder features <ArrowRight size={16}/></Link></motion.div></div></section>
 <section className="mx-auto w-[90%] max-w-[1320px] rounded-[22px] bg-[#081827] py-10 text-white lg:py-12"><div className="site-container"><motion.div {...reveal}><p className="section-label section-label-light">The Aakruthi Standard</p><h2 className="mt-3 font-display text-4xl lg:text-5xl">Four decisions that shape a home</h2></motion.div><div className="mt-9 grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><div className="divide-y divide-white/15 border-y border-white/15">{principles.map((p,i)=><button key={p.tab} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={`flex w-full items-center gap-4 rounded-xl p-5 text-left transition ${active===i?'bg-[#D4A74F] text-[#081827]':'hover:bg-white/10'}`}><span className="font-display text-2xl">0{i+1}</span><span className="flex-1 font-semibold">{p.title}</span><ArrowUpRight size={18}/></button>)}</div><div className="min-w-0 overflow-hidden rounded-2xl bg-[#142640]"><AnimatePresence mode="wait" initial={false}><motion.div key={active} initial={{opacity:reduced?1:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.25}}><img src={`/${selected.image}`} alt={selected.title} loading="lazy" className="h-64 w-full object-cover sm:h-80"/><div className="p-6"><h3 className="font-display text-2xl">{selected.title}</h3><p className="mt-3 text-sm leading-7 text-white/80">{selected.description}</p></div></motion.div></AnimatePresence><div className="flex items-center justify-between border-t border-white/15 px-6 py-3"><span className="text-sm text-[#F4D98B]">0{active+1} / 04</span><div className="flex gap-2"><button aria-label="Previous principle" onClick={()=>setActive((active+3)%4)} className="border border-white/30 p-2 hover:bg-white/10"><ChevronLeft size={20}/></button><button aria-label="Next principle" onClick={()=>setActive((active+1)%4)} className="border border-white/30 p-2 hover:bg-white/10"><ChevronRight size={20}/></button></div></div></div></div></div></section>
 <section className="site-container py-14 lg:py-20"><motion.div {...reveal} className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-label">Track record</p><h2 className="section-heading mt-3">The Aristo portfolio</h2></div><a href="/#developments" className="inline-flex items-center gap-2 text-sm font-bold">Explore the developments <ArrowRight size={16}/></a></motion.div><div className="mt-8 grid gap-6 lg:grid-cols-2"><motion.article {...reveal} className="overflow-hidden rounded-2xl bg-white border border-line"><img src="/pool-day-CuXoI6L0.jpg" alt="Aristo Marvel" loading="lazy" className="h-64 w-full object-cover"/><div className="p-7"><p className="section-label">Flagship development</p><h3 className="mt-3 font-display text-4xl">Aristo Marvel</h3><p className="mt-4 leading-7 text-muted">A courtyard community with A and B wings, an open-air pool and an independent clubhouse.</p></div></motion.article><div className="grid gap-3">{portfolio.map((p,i)=><motion.article {...reveal} key={p.name} className="grid grid-cols-[48px_1fr] gap-4 rounded-2xl border border-line bg-[#EDE5D8] p-5"><span className="font-display text-3xl text-[#94702C]">0{i+1}</span><div><p className="text-xs font-semibold uppercase tracking-wider text-[#94702C]">Delivered development</p><h3 className="mt-2 font-display text-3xl">{p.name}</h3><p className="mt-2 text-sm leading-7 text-muted">{p.description}</p></div></motion.article>)}</div></div></section>
 <section className="bg-white py-14 lg:py-20"><div className="site-container"><motion.h2 {...reveal} className="section-heading">Leadership</motion.h2><div className="mt-8 grid gap-5 md:grid-cols-2">{leaders.map(p=><motion.article {...reveal} key={p.name} className="relative overflow-hidden rounded-2xl border border-line bg-[#EDE5D8] p-7 sm:p-10"><div aria-hidden="true" className="mb-6 font-display text-5xl text-[#94702C]">{p.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div><div className="h-px bg-[#D4A74F] mb-5"/><p className="text-xs uppercase tracking-widest text-[#94702C] font-bold">{p.role}</p><h3 className="mt-3 font-display text-3xl">{p.name}</h3><p className="mt-4 text-sm leading-7 text-muted">{p.description}</p></motion.article>)}</div></div></section>
 <section className="site-container py-14 lg:py-20"><motion.h2 {...reveal} className="section-heading max-w-2xl">Architects, engineers and advisors</motion.h2><dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{advisors.map(([role,name])=><motion.div {...reveal} key={role} className="rounded-2xl border border-line bg-white p-6"><dt className="text-xs uppercase tracking-wider font-bold text-[#94702C]">{role}</dt><dd className="mt-3 font-display text-xl">{name}</dd></motion.div>)}</dl></section>
 <section className="mx-auto my-8 w-[90%] max-w-[1320px] rounded-2xl bg-[#EDE5D8] text-[#081827] py-10"><motion.div {...reveal} className="site-container flex flex-wrap items-center justify-between gap-7"><div><p className="section-label">Visit us in Bengaluru</p><h2 className="mt-3 font-display text-4xl">Come see it <em className="text-[#94702C]">for yourself.</em></h2><p className="mt-4 max-w-md text-sm leading-7 text-muted">Request model floor plans, brochures, or a guided walkthrough at Electronic City Phase 1.</p></div><div className="flex flex-wrap gap-3"><Link to="/contact" className="btn-primary">Enquire now <ArrowRight size={16}/></Link><Link to="/homeview" className="btn-outline">View homes <ArrowUpRight size={16}/></Link></div></motion.div></section>
 </main>;
}
