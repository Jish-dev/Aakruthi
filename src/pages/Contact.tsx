import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, MapPin, Clock, Copy, CheckCircle, ShieldCheck } from 'lucide-react';

const address = '10th Cross Road, Neeladri Layout, Electronic City Phase 1, Bengaluru – 560100';
const directions = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address);
const projects = ['Aristo Marvel (2 & 3 BHK)','Aristo Nova','Aristo Palms','Aristo Pearl','General Corporate Enquiry'];
const types = ['Schedule a site visit','Request floor plans & pricing','Home finance assistance','Vendor or JV partnership'];
const slots = ['10:30 AM – 12:00 PM','02:30 PM – 04:00 PM','04:30 PM – 06:00 PM'];
const nearby = [
 {label:'IT & Tech Corridors', places:[['Infosys & Wipro Gate, E-City Phase 1','8 mins'],['Tech Mahindra & TCS Campus','10 mins'],['HSR Layout & Silk Board Junction','22 mins'],['Koramangala & Outer Ring Road','28 mins']]},
 {label:'Metro & Expressways',places:[['Electronic City Phase 1 Metro Station','6 mins'],['NICE Ring Road Connectivity','7 mins'],['Hosur Road Elevated Expressway','5 mins'],['KSR Bengaluru City Junction','42 mins']]},
 {label:'Schools & Healthcare',places:[['Treamis World School & Ebenezer Intl.','12 mins'],['Narayana Health City (Bommasandra)','14 mins'],['Kauvery Hospital, Electronic City','9 mins'],['Neeladri High-Street Cafes & Retail','3 mins']]}
];
const wrap='mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12';
const eyebrow='text-xs font-semibold uppercase tracking-[0.16em] text-[#94702C]';
const heading='font-display text-4xl tracking-tight text-[#081827] md:text-5xl';
const gold='inline-flex items-center justify-center gap-3 rounded-full bg-[#D4A74F] px-6 py-3.5 text-sm font-semibold text-[#081827] hover:bg-[#F4D98B] transition';
const field='mt-2 w-full rounded-xl border border-[#081827]/15 bg-[#FAF8F4] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#D4A74F]';
function pill(active:boolean){return `rounded-full border px-4 py-2.5 text-xs font-semibold transition ${active?'border-[#081827] bg-[#081827] text-white':'border-[#081827]/15 bg-white text-[#081827] hover:border-[#D4A74F]'}`;}
export default function Contact(){
 const reduce = useReducedMotion();
 const reveal = { initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: reduce ? 0 : 0.55 } };
 const [now,setNow]=useState(new Date());
 useEffect(()=>{const timer=window.setInterval(()=>setNow(new Date()),30000);return ()=>window.clearInterval(timer);},[]);
 const [params]=useSearchParams();
 const requested=params.get('project');
 const initial=projects.find(p=>requested && p.toLowerCase().includes(requested.toLowerCase()))||projects[0];
 const [type,setType]=useState(types[0]); const [bhk,setBhk]=useState('3 BHK'); const [slot,setSlot]=useState(slots[0]);
 const [tab,setTab]=useState(0); const [copy,setCopy]=useState('Copy address');
 const [result,setResult]=useState<{name:string;project:string;ref:string}|null>(null);
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now).split(':').map(Number);
 const open=parts[0]*60+parts[1]>=600 && parts[0]*60+parts[1]<1110;
 async function copyAddress(){try{await navigator.clipboard.writeText(address);setCopy('Address copied');}catch{setCopy('Copy unavailable');}}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const data=new FormData(e.currentTarget);setResult({name:String(data.get('fullName')),project:String(data.get('project')),ref:'AKR-'+Date.now().toString().slice(-8)});}
 return <div className="bg-[#FAF8F4] text-[#081827]">
 <section className={wrap+' py-6 lg:py-10'}>
  <div className="relative isolate flex min-h-[480px] items-end overflow-hidden rounded-[24px] bg-[#081827] sm:min-h-[520px] lg:min-h-[570px] lg:items-center">
   <motion.img src="/entry-dusk-CI6lxvjE.jpg" alt="Aristo Marvel entrance at dusk" fetchPriority="high" initial={{scale:reduce?1:1.06}} animate={{scale:1}} transition={{duration:reduce?0:1.2}} className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
   <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081827] via-[#081827]/80 to-[#081827]/20 lg:bg-gradient-to-r lg:from-[#081827]/95 lg:via-[#081827]/75 lg:to-[#081827]/10" />
   <motion.div initial={{opacity:reduce?1:0,y:reduce?0:20}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:0.7}} className="w-full max-w-3xl px-6 pb-24 pt-16 sm:px-12 lg:px-16 lg:py-20">
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D98B]"><span className="h-px w-8 bg-[#D4A74F]"/>Contact &amp; site visits</p>
    <h1 className="mt-6 font-display text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.06] tracking-tight text-white">Begin a conversation with <em className="text-[#F4D98B]">Aakruthi.</em></h1>
    <p className="mt-6 max-w-lg text-sm leading-7 text-white/90 sm:text-base">Request floor plans, arrange a private walkthrough at Aristo Marvel, or connect with our Electronic City advisory desk.</p>
    <a href="#enquiry" className={gold+' mt-8'}>Plan your visit <ArrowRight size={17}/></a>
   </motion.div>
   <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-xl border border-white/20 bg-[#081827]/85 px-4 py-3 text-xs font-semibold text-white backdrop-blur-sm sm:bottom-7 sm:right-7"><MapPin size={17} className="text-[#F4D98B]"/>Aristo Marvel · Electronic City</div>
  </div>
 </section>
 <div className={wrap+' relative grid gap-4 sm:grid-cols-2'}>{[{Icon:Clock,title:open?'Advisory Desk Open Now':'After-Hours Concierge',desc:'Mon – Sun • 10:00 AM – 6:30 PM IST'},{Icon:ShieldCheck,title:'Zero-Brokerage Direct Desk',desc:'Official Builder Sales & Home Loan Support'}].map(({Icon,title,desc})=><div key={title} className="flex items-center gap-4 rounded-2xl bg-[#EDE5D8] p-6"><div className="rounded-full bg-[#FAF8F4] p-3 text-[#94702C]"><Icon size={22}/></div><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-[#59636B]">{desc}</p></div></div>)}</div>
 <section id="enquiry" className={wrap+' scroll-mt-28 py-16 lg:py-20'}>
 <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr]">
 <motion.div {...reveal} className="rounded-[28px] border border-[#EDE5D8] bg-white p-5 shadow-sm sm:p-9"><p className={eyebrow}>Direct enquiry</p><h2 className={heading+' mt-3'}>Project enquiry</h2><p className="mt-3 text-sm text-[#59636B]">Select an enquiry category and share your preferences below.</p>
 {result?<div role="status" className="mt-8 rounded-2xl bg-[#FAF8F4] p-6"><CheckCircle className="text-[#081827]"/><h3 className="mt-3 font-display text-3xl">Thank you, {result.name}.</h3><p className="mt-3 text-sm">Your {type.toLowerCase()} for {result.project} ({bhk}) has been prepared.</p><p className="mt-2 text-sm">Preview reference: {result.ref}. {type===types[0]&&`Preferred window: ${slot}.`}</p><p className="mt-3 text-sm font-medium">Demo only — this enquiry has not been sent to the builder.</p><button className={gold+' mt-5'} onClick={()=>setResult(null)}>Send another enquiry</button></div>:<form onSubmit={submit} className="mt-8 space-y-6">
 <fieldset><legend className={eyebrow+' mb-3'}>Enquiry type</legend><div className="flex flex-wrap gap-2">{types.map(t=><button type="button" key={t} aria-pressed={type===t} onClick={()=>setType(t)} className={pill(type===t)}>{t}</button>)}</div></fieldset>
 <div className="grid gap-5 rounded-2xl bg-[#EDE5D8]/60 p-5 sm:grid-cols-2"><fieldset><legend className={eyebrow+' mb-3'}>Home preference</legend><div className="flex flex-wrap gap-2">{['2 BHK','3 BHK','2 & 3 BHK'].map(b=><button type="button" key={b} className={pill(bhk===b)} aria-pressed={bhk===b} onClick={()=>setBhk(b)}>{b}</button>)}</div></fieldset>{type===types[0]&&<fieldset><legend className={eyebrow+' mb-3'}>Preferred visit window</legend><div className="flex flex-wrap gap-2">{slots.map(s=><button type="button" key={s} className={pill(slot===s)} aria-pressed={slot===s} onClick={()=>setSlot(s)}>{s}</button>)}</div></fieldset>}</div>
 <div className="grid gap-5 sm:grid-cols-2 text-sm font-medium"><label>Full name *<input className={field} name="fullName" required autoComplete="name" placeholder="Enter your full name"/></label><label>Phone number *<input className={field} name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210"/></label><label>Email address *<input className={field} name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label><label>Preferred visit date (optional)<input className={field} name="visitDate" type="date"/></label><label className="sm:col-span-2">Select Development<select className={field} name="project" defaultValue={initial}>{projects.map(p=><option key={p}>{p}</option>)}</select></label><label className="sm:col-span-2">Message or configuration preference (optional)<textarea className={field} name="message" rows={4} placeholder="Let us know if you prefer a 2 BHK or 3 BHK home, or any specific questions..."/></label></div>
 <div className="flex flex-wrap items-center justify-between gap-3"><button type="submit" className={gold}>Submit enquiry <ArrowRight size={16}/></button><span className="text-xs text-[#59636B]">100% confidential advisory response.</span></div></form>}
 </motion.div>
 <motion.aside {...reveal} className="overflow-hidden rounded-[28px] bg-[#081827] text-white lg:sticky lg:top-28"><div className="p-7 sm:p-9"><p className="text-xs uppercase tracking-widest text-[#D4A74F]">Corporate & site office</p><h2 className="mt-3 font-display text-4xl">Visit Aristo Marvel</h2><p className="mt-4 text-sm leading-6 text-white/75">Experience the central courtyard and model apartments in person at our Electronic City Phase 1 office.</p><div className="mt-7 space-y-5"><div className="flex gap-4 border-b border-white/15 pb-5"><MapPin className="shrink-0 text-[#D4A74F]"/><div><p className="text-xs uppercase tracking-wider text-[#D4A74F]">Site & office address</p><p className="mt-2 text-sm leading-6">{address}</p><button onClick={copyAddress} className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#D4A74F]"><Copy size={14}/>{copy}</button></div></div><div className="flex gap-4"><Clock className="shrink-0 text-[#D4A74F]"/><div><p className="text-xs uppercase tracking-wider text-[#D4A74F]">Visiting hours</p><p className="mt-2 text-sm">Monday – Sunday, 10:00 AM – 6:30 PM</p></div></div></div></div><img src="/courtyard-aerial-day-BxjFpf88.jpg" alt="Aristo Marvel central courtyard" loading="lazy" className="h-56 w-full object-cover"/><iframe className="h-64 w-full border-0" title="Aakruthi Group Electronic City Phase 1 Location Map" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=77.643%2C12.838%2C77.663%2C12.852&layer=mapnik&marker=12.8452%2C77.6531"/><div className="p-5"><a href={directions} target="_blank" rel="noreferrer" className={gold+' w-full'}>Open directions in Google Maps <ArrowUpRight size={16}/></a></div></motion.aside>
 </div></section>
 <section className="bg-[#FAF8F4] py-16 lg:py-24"><div className={wrap}><p className={eyebrow}>Strategic location</p><h2 className={heading+' mt-3'}>Connected to Electronic City Phase 1</h2><div className="mt-6 flex flex-wrap gap-2">{nearby.map((n,i)=><button key={n.label} type="button" className={pill(tab===i)} aria-pressed={tab===i} onClick={()=>setTab(i)}>{n.label}</button>)}</div><AnimatePresence mode="wait"><motion.div key={tab} {...reveal} animate={{opacity:1,y:0}} exit={{opacity:reduce?1:0}} aria-live="polite" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{nearby[tab].places.map(([name,time])=><article key={name} className="rounded-2xl border border-[#EDE5D8] bg-white p-6 transition-colors hover:bg-[#EDE5D8]"><MapPin size={20} className="text-[#94702C]"/><p className="mt-4 font-display text-3xl text-[#081827]">{time}</p><h3 className="mt-3 text-sm font-semibold">{name}</h3><p className="mt-3 text-xs text-[#59636B]">From Neeladri Layout, E-City Phase 1</p></article>)}</motion.div></AnimatePresence><p className="mt-4 text-xs text-[#59636B]">Indicative travel times from the original project information; actual times may vary.</p></div></section>
 <section className="mx-auto my-8 w-[94%] max-w-[1320px] rounded-[28px] bg-[#EDE5D8] py-10 text-[#081827]"><motion.div {...reveal} className={wrap+' flex flex-wrap items-center justify-between gap-6'}><div><p className="text-xs uppercase tracking-widest text-[#D4A74F]">Visit us in Bengaluru</p><h2 className="mt-3 font-display text-4xl">Come see it <em className="text-[#D4A74F]">for yourself.</em></h2><p className="mt-3 max-w-md text-sm text-[#59636B]">Request model floor plans, brochures, or a guided walkthrough at Electronic City Phase 1.</p></div><div className="flex flex-wrap gap-3"><a href="#enquiry" className={gold}>Enquire now <ArrowRight size={16}/></a><Link to="/homeview" className="inline-flex items-center gap-2 rounded-full border border-[#081827]/30 px-6 py-3 text-sm">Home views <ArrowUpRight size={16}/></Link></div></motion.div></section>
 </div>;
}
