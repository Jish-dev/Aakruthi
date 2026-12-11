import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

/*
  Navy + gold, v2 (new layout)
  Palette: navy-950 #060F22, navy-900 #0A1B38, navy-800 #11294F, gold #E6B53A, gold-light #F3CE74,
           paper #F4F5F8, text-muted #B4C0D4 (on navy) / #3A4D6C (on paper), gold-ink #7F5F0C (gold text on paper)
  Type: Playfair Display (display) + Inter (text), loaded in the <style> below.
*/

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
.nv-root{font-family:'Inter',system-ui,sans-serif}
.nv-display{font-family:'Playfair Display',Georgia,serif;font-weight:600;letter-spacing:-0.015em}
.nv-root :focus-visible{outline:3px solid #E6B53A;outline-offset:3px}
@keyframes nvfade{from{opacity:0}to{opacity:1}}
`;

const container = "mx-auto w-[calc(100%-32px)] max-w-[1240px] sm:w-[calc(100%-64px)]";
const h2 = "nv-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.15]";
const goldBtn = "inline-flex items-center justify-center gap-2 rounded-sm bg-[#E6B53A] px-7 py-3.5 text-sm font-semibold text-[#060F22] transition-colors hover:bg-[#F3CE74]";
const outlineBtn = "inline-flex items-center justify-center gap-2 rounded-sm border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#E6B53A] hover:text-[#E6B53A]";

const principles = [
  { tab: "Courtyards", title: "Courtyard-first planning", image: "courtyard-aerial-day.webp", description: "Landscaped central courtyards create space for outdoor activity, fresh air and everyday encounters with neighbours." },
  { tab: "Vastu and light", title: "Vastu, daylight and ventilation", image: "exterior-day.webp", description: "Vastu-aligned floor plans pair fewer shared walls with open-to-sky shafts so natural light and breeze flow effortlessly through every room." },
  { tab: "All ages", title: "Spaces for every generation", image: "marvel-pool.webp", description: "Dedicated children’s play zones, shaded seating pavilions, an open-air pool, and landscaped walking tracks offer restorative outdoor living for all ages." },
  { tab: "Documentation", title: "Transparent project documentation", image: "exterior-day.webp", description: "Complete project documentation and streamlined home-loan assistance across leading national and international banking partners." },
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
  const [active, setActive] = useState(0);
  const selected = principles[active];

  return (
    <div className="nv-root bg-[#F4F5F8] text-[#0A1B38]">
      <style>{css}</style>

      {/* HERO */}
      <section className="bg-[#060F22] pt-28 text-white lg:pt-32">
        <div className={`${container} grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20`}>
          <div>
            <p className="text-sm font-semibold text-[#E6B53A]">Aakruthi Group of Companies</p>
            <h1 className="nv-display mt-5 text-[clamp(3rem,6vw,5.5rem)] leading-[1.02]">Homes with room for life.</h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-[#B4C0D4]">
              We build homes in Bengaluru around three everyday needs: natural light, fresh air and space to gather.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#vision" className={goldBtn}>Read our vision</a>
              <Link to="/contact" className={outlineBtn}>Contact us</Link>
            </div>
          </div>
          <figure className="relative">
            <span className="absolute -left-3 -top-3 h-16 w-16 border-l-2 border-t-2 border-[#E6B53A]" aria-hidden="true" />
            <span className="absolute -bottom-3 -right-3 h-16 w-16 border-b-2 border-r-2 border-[#E6B53A]" aria-hidden="true" />
            <img src="/images/exterior-day.webp" alt="Aristo Marvel exterior" fetchPriority="high" className="aspect-[4/5] w-full object-cover lg:max-h-[600px]" />
          </figure>
        </div>
        <dl className="border-t border-white/10 bg-[#0A1B38]">
          <div className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
            {facts.map(([k, v], i) => (
              <div key={k} className={`py-6 pr-4 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i % 2 === 1 ? "pl-4 max-lg:border-l max-lg:border-white/10" : ""}`}>
                <dt className="text-xs text-[#B4C0D4]">{k}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#F3CE74]">{v}</dd>
              </div>
            ))}
          </div>
        </dl>
      </section>

      {/* VISION */}
      <section id="vision" className="scroll-mt-24 py-20 lg:py-28">
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold text-[#7F5F0C]">Vision and ethos</p>
            <h2 className={`${h2} mt-3`}>Homes that make room for everyday life</h2>
            <span className="mx-auto mt-6 block h-0.5 w-14 bg-[#E6B53A]" aria-hidden="true" />
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-8 leading-8 text-[#3A4D6C] md:grid-cols-2 md:gap-12">
            <p>Across Electronic City and Bengaluru’s growth corridors, our Aristo portfolio includes Nova, Palms, Pearl and our flagship, Aristo Marvel.</p>
            <p>Landscaped greenery, cross-ventilation and shared outdoor areas help families make the most of the spaces between their homes.</p>
          </div>
          <figure className="relative mt-14">
            <img src="/images/courtyard-aerial-day.webp" alt="Inside the Aristo Marvel courtyard" loading="lazy" className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[520px]" />
            <figcaption className="bottom-0 left-0 bg-[#0A1B38] px-6 py-5 text-white lg:absolute lg:max-w-sm">
              <span className="block text-sm text-[#B4C0D4]">Inside the Aristo Marvel courtyard</span>
              <Link to="/features" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#E6B53A] hover:text-[#F3CE74]">
                See builder features <ArrowRight size={16} />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* STANDARD */}
      <section className="bg-[#0A1B38] py-20 text-white lg:py-28">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#E6B53A]">The Aakruthi Standard</p>
              <h2 className={`${h2} mt-3 max-w-xl`}>Four decisions that shape a home</h2>
            </div>
          </div>

          <div role="tablist" aria-label="Design principles" className="mt-10 grid grid-cols-2 border-b border-white/15 lg:grid-cols-4">
            {principles.map((p, i) => (
              <button
                key={p.tab}
                role="tab"
                id={`tab-${i}`}
                aria-selected={active === i}
                aria-controls="principle-panel"
                onClick={() => setActive(i)}
                className={`-mb-px border-b-2 px-2 py-4 text-left text-sm font-semibold transition-colors lg:text-base ${
                  active === i ? "border-[#E6B53A] text-[#F3CE74]" : "border-transparent text-[#B4C0D4] hover:text-white"
                }`}
              >
                {p.tab}
              </button>
            ))}
          </div>

          <div id="principle-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="relative mt-8">
            <img key={active} src={`/images/${selected.image}`} alt={selected.title} loading="lazy" className="h-[320px] w-full object-cover motion-safe:[animation:nvfade_.4s_ease] lg:h-[460px]" />
            <div className="bg-[#F4F5F8] p-7 text-[#0A1B38] lg:absolute lg:bottom-0 lg:right-0 lg:w-[440px] lg:p-9">
              <h3 className="nv-display text-2xl lg:text-3xl">{selected.title}</h3>
              <p className="mt-3 leading-7 text-[#3A4D6C]">{selected.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className={`${container} py-20 lg:py-28`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#7F5F0C]">Track record</p>
            <h2 className={`${h2} mt-3`}>The Aristo portfolio</h2>
          </div>
          <a href="/#developments" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1B38] underline decoration-[#E6B53A] decoration-2 underline-offset-8 hover:text-[#7F5F0C]">
            Explore the developments <ArrowRight size={16} />
          </a>
        </div>

        <article className="mt-12 grid overflow-hidden bg-[#0A1B38] text-white lg:grid-cols-[1.3fr_1fr]">
          <img src="/images/marvel-pool.webp" alt="Aristo Marvel" loading="lazy" className="h-72 w-full object-cover lg:h-full lg:min-h-[400px]" />
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <span className="w-fit rounded-sm bg-[#E6B53A] px-3 py-1 text-xs font-bold text-[#060F22]">Flagship development</span>
            <h3 className="nv-display mt-5 text-4xl lg:text-5xl">Aristo Marvel</h3>
            <p className="mt-4 leading-8 text-[#B4C0D4]">A courtyard community with A and B wings, an open-air pool and an independent clubhouse.</p>
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {portfolio.map((p) => (
            <article key={p.name} className="border-t-4 border-[#E6B53A] bg-white p-7 shadow-sm">
              <p className="text-xs font-semibold text-[#7F5F0C]">Delivered development</p>
              <h3 className="nv-display mt-2 text-2xl">{p.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[#3A4D6C]">{p.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white py-20 lg:py-24">
        <div className={container}>
          <h2 className={h2}>Leadership</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            {leaders.map((p) => (
              <article key={p.name} className="flex gap-6">
                <div aria-hidden="true" className="nv-display flex h-20 w-20 shrink-0 items-center justify-center bg-[#0A1B38] text-3xl text-[#E6B53A]">
                  {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#7F5F0C]">{p.role}</p>
                  <h3 className="nv-display mt-1 text-3xl">{p.name}</h3>
                  <p className="mt-3 max-w-md leading-7 text-[#3A4D6C]">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADVISORS */}
      <section className="bg-[#060F22] py-20 text-white lg:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
          <h2 className={h2}>Architects, engineers and advisors</h2>
          <dl className="divide-y divide-white/12 border-y border-white/12">
            {advisors.map(([role, name]) => (
              <div key={role} className="grid gap-1 py-5 sm:grid-cols-[170px_1fr] sm:items-baseline sm:gap-6">
                <dt className="text-sm font-semibold text-[#E6B53A]">{role}</dt>
                <dd className="nv-display text-2xl">{name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SITE VISIT */}
      <section className="bg-[#E6B53A] py-16 text-[#060F22]">
        <div className={`${container} flex flex-wrap items-center justify-between gap-8`}>
          <div>
            <p className="text-sm font-semibold">Visit us in Bengaluru</p>
            <h2 className={`${h2} mt-2`}>Come see it for yourself.</h2>
            <p className="mt-4 max-w-md leading-7">Request model floor plans, brochures, or a guided walkthrough at Electronic City Phase 1.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-sm bg-[#060F22] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#11294F]">
              Enquire now <ArrowRight size={16} />
            </Link>
            <Link to="/homeview" className="inline-flex items-center gap-2 rounded-sm border border-[#060F22] px-7 py-3.5 text-sm font-semibold hover:bg-[#060F22]/10">
              View homes <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}