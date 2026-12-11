
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About us", path: "/about" },
  { name: "Features", path: "/features" },
  { name: "Home View", path: "/homeview" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-navy text-white">

      {/* ========================================
          TOP GOLD ACCENT
      ======================================== */}

      <div className="h-[3px] w-full bg-gold" />

      {/* ========================================
          ENQUIRY SECTION
      ======================================== */}

      <div className="site-container">

        <motion.div
          initial={{
            opacity: reduceMotion ? 1 : 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
          className="flex flex-col items-start justify-between
            gap-8 border-b border-white/10 py-12
            md:flex-row md:items-center lg:py-16"
        >
          <div>

            <span className="mb-4 inline-flex items-center
              gap-3 text-[10px] font-bold uppercase
              tracking-[0.2em] text-gold">

              <span className="h-px w-7 bg-gold" />

              Your next chapter

            </span>

            <h2 className="font-display text-[34px]
              font-medium leading-[1.15] tracking-tight
              sm:text-5xl lg:text-[58px]">

              A better way
              <br className="hidden sm:block" />

              <span className="text-gold italic">
                {" "}to live.
              </span>

            </h2>

          </div>

          <Link
            to="/contact"
            className="group flex w-full items-center
              justify-between gap-8 rounded-full bg-gold
              px-7 py-4 text-sm font-bold text-navy
              transition-all duration-300
              hover:bg-gold-light active:scale-[0.98]
              sm:w-auto sm:px-8"
          >
            Enquire now

            <ArrowUpRight
              size={20}
              strokeWidth={1.7}
              className="transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1"
            />

          </Link>

        </motion.div>

        {/* ========================================
            MAIN FOOTER CONTENT
        ======================================== */}

        <div className="grid gap-10 py-12
          sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]
          lg:gap-16 lg:py-16">

          {/* BRAND */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 18,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="sm:col-span-2 lg:col-span-1"
          >

            <Link
              to="/"
              aria-label="Aakruthi Group homepage"
              className="inline-block"
            >
              <img
                src="/aakruthi-logo.jpg"
                alt="Aakruthi Group"
                loading="lazy"
                className="h-[72px] w-auto max-w-[220px]
                  object-contain object-left"
              />
            </Link>

            <p className="mt-6 max-w-[300px]
              text-sm leading-[1.9] text-white/60">

              Thoughtfully crafted homes.
              Meaningful spaces.
              A better way to live.

            </p>

            <div className="mt-6 flex items-center gap-3">

              <span className="h-px w-8 bg-gold/60" />

              <span className="text-[10px] font-semibold
                uppercase tracking-[0.18em] text-gold">

                Builders & Developers

              </span>

            </div>

          </motion.div>

          {/* NAVIGATION */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 18,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.1,
            }}
          >

            <h3 className="mb-6 text-[11px] font-bold
              uppercase tracking-[0.2em] text-gold">

              Explore

            </h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-4"
            >

              {navigation.map((item) => (

                <Link
                  key={item.path}
                  to={item.path}
                  className="group inline-flex items-center
                    gap-3 text-sm text-white/65
                    transition-colors duration-300
                    hover:text-gold"
                >

                  <span className="h-px w-0 bg-gold
                    transition-all duration-300
                    group-hover:w-4" />

                  {item.name}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity
                      duration-300 group-hover:opacity-100
                      group-focus-visible:opacity-100"
                  />

                </Link>

              ))}

            </nav>

          </motion.div>

          {/* LOCATION */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 18,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.2,
            }}
          >

            <h3 className="mb-6 text-[11px] font-bold
              uppercase tracking-[0.2em] text-gold">

              Visit us

            </h3>

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0
                items-center justify-center rounded-full
                border border-gold/25 text-gold">

                <MapPin size={19} strokeWidth={1.6} />

              </div>

              <div>

                <p className="text-sm font-semibold text-white">
                  Electronic City
                </p>

                <p className="mt-2 text-sm leading-7
                  text-white/60">

                  South Bengaluru,
                  <br />
                  Karnataka, India

                </p>

              </div>

            </div>

            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center
                gap-4 border-b border-gold/40 pb-2
                text-sm font-medium text-gold
                transition-colors hover:border-gold
                hover:text-gold-light"
            >

              Get in touch

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5"
              />

            </Link>

          </motion.div>

        </div>

        {/* ========================================
            LARGE BRAND WORDMARK
        ======================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none select-none
            overflow-hidden border-t border-white/5 pt-6"
        >

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 20,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
            className="whitespace-nowrap text-center
              font-display text-[10.5vw] font-semibold
              leading-[1.05] tracking-[-0.04em]
              text-white/[0.055] xl:text-[140px]"
          >

            AAKRUTHI GROUP

          </motion.div>

        </div>

      </div>

      {/* ========================================
          BOTTOM FOOTER
      ======================================== */}

      <div className="border-t border-white/10 bg-black/10">

        <div className="site-container flex flex-col
          items-start justify-between gap-5 py-6
          sm:flex-row sm:items-center">

          <p className="text-[11px] leading-6 text-white/45">

            © {new Date().getFullYear()} Aakruthi Group.
            All rights reserved.

          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group flex items-center gap-3
              text-[10px] font-bold uppercase
              tracking-[0.14em] text-white/60
              transition-colors hover:text-gold"
          >

            Back to top

            <span className="flex h-9 w-9 items-center
              justify-center rounded-full
              border border-white/20 text-gold
              transition-all duration-300
              group-hover:border-gold
              group-hover:bg-gold
              group-hover:text-navy">

              <ArrowUp
                size={16}
                strokeWidth={1.7}
                className="transition-transform duration-300
                  group-hover:-translate-y-0.5"
              />

            </span>

          </button>

        </div>

      </div>

    </footer>
  );
}
