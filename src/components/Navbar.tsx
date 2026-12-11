
import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from "motion/react";

const navigation = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Home View", path: "/homeview" },
    { name: "Contact", path: "/contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const { pathname } = useLocation();
    const reduceMotion = useReducedMotion();

    const floating = scrolled && !open;

    // ========================================
    // SCROLL DETECTION
    // ========================================

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // ========================================
    // CLOSE MENU ON ROUTE CHANGE
    // ========================================

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    // ========================================
    // KEYBOARD & RESIZE HANDLING
    // ========================================

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("keydown", handleEscape);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <>
            {/* Prevent page content from overlapping navbar */}

            <div className="h-[76px] lg:h-[88px]" />

            {/* ========================================
          NAVBAR CONTAINER
      ======================================== */}

            <header
                className={`fixed inset-x-0 z-50 transition-all
          duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${floating
                        ? "top-3 px-3 sm:top-4 sm:px-6"
                        : "top-0 px-0"
                    }`}
            >
                <div
                    className={`relative mx-auto bg-navy
            transition-all duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            ${floating
                            ? `max-w-[1240px] rounded-full
                   border border-gold/20
                   bg-navy/95 shadow-[0_8px_32px_rgba(11,22,40,0.22)]
                   backdrop-blur-xl`
                            : `max-w-full rounded-none
                   border-b border-white/10`
                        }`}
                >
                    <div
                        className={`mx-auto flex max-w-[1440px]
              items-center justify-between gap-4
              transition-all duration-500
              ${floating
                                ? "h-[62px] px-5 sm:px-7 lg:h-[70px] lg:px-9"
                                : "h-[76px] px-5 sm:px-8 lg:h-[88px] lg:px-14"
                            }`}
                    >
                        {/* ========================================
    BRAND LOGO
======================================== */}

                        <Link
                            to="/"
                            aria-label="Aakruthi Group homepage"
                            onClick={() => setOpen(false)}
                            className="flex shrink-0 items-center justify-center"
                        >
                            <img
                                src="/aakruthi-logo.jpg"
                                alt="Aakruthi Group"
                                className={`w-auto max-w-[160px] object-contain
      transition-all duration-500
      ease-[cubic-bezier(0.22,1,0.36,1)]
      ${floating
                                        ? "h-[44px] sm:h-[48px] lg:h-[52px]"
                                        : "h-[54px] sm:h-[60px] lg:h-[68px]"
                                    }`}
                            />
                        </Link>

                        {/* ========================================
                DESKTOP NAVIGATION
            ======================================== */}

                        <nav
                            aria-label="Main navigation"
                            className="hidden items-center gap-6
                lg:flex xl:gap-9"
                        >
                            {navigation.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === "/"}
                                    className={({ isActive }) =>
                                        `group relative whitespace-nowrap
                    py-3 text-[13px] font-semibold
                    transition-colors duration-300
                    ${isActive
                                            ? "text-gold"
                                            : "text-white/75 hover:text-gold"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {item.name}

                                            {isActive && (
                                                <motion.span
                                                    layoutId="navbar-active-indicator"
                                                    className="absolute inset-x-0
                            bottom-1 h-[2px] rounded-full
                            bg-gold"
                                                    transition={{
                                                        duration: reduceMotion ? 0 : 0.3,
                                                    }}
                                                />
                                            )}

                                            {!isActive && (
                                                <span
                                                    className="absolute inset-x-0
                            bottom-1 h-px origin-left
                            scale-x-0 bg-gold/70
                            transition-transform duration-300
                            group-hover:scale-x-100"
                                                />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </nav>

                        {/* ========================================
                DESKTOP ENQUIRY BUTTON
            ======================================== */}

                        <Link
                            to="/contact"
                            className={`group hidden shrink-0 items-center
                justify-center gap-3 bg-gold
                text-[12px] font-bold text-navy
                transition-all duration-300
                hover:bg-gold-light active:scale-[0.97]
                lg:flex
                ${floating
                                    ? "rounded-full px-5 py-3"
                                    : "rounded-md px-6 py-3.5"
                                }`}
                        >
                            Enquire now

                            <ArrowUpRight
                                size={17}
                                strokeWidth={1.8}
                                className="transition-transform duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5"
                            />
                        </Link>

                        {/* ========================================
                MOBILE MENU TOGGLE
            ======================================== */}

                        <button
                            type="button"
                            onClick={() => setOpen((previous) => !previous)}
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            className="relative flex h-11 w-11
                shrink-0 items-center justify-center
                rounded-full border border-gold/30
                text-gold transition-colors
                hover:bg-gold/10 lg:hidden"
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={open ? "close" : "menu"}
                                    initial={{
                                        opacity: 0,
                                        rotate: reduceMotion ? 0 : -45,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotate: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotate: reduceMotion ? 0 : 45,
                                    }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.15,
                                    }}
                                >
                                    {open ? (
                                        <X size={23} strokeWidth={1.7} />
                                    ) : (
                                        <Menu size={23} strokeWidth={1.7} />
                                    )}
                                </motion.span>
                            </AnimatePresence>
                        </button>
                    </div>

                    {/* ========================================
              ANIMATED MOBILE NAVIGATION
          ======================================== */}

                    <AnimatePresence initial={false}>
                        {open && (
                            <motion.nav
                                id="mobile-menu"
                                aria-label="Mobile navigation"
                                initial={{
                                    height: 0,
                                    opacity: 0,
                                }}
                                animate={{
                                    height: "auto",
                                    opacity: 1,
                                }}
                                exit={{
                                    height: 0,
                                    opacity: 0,
                                }}
                                transition={{
                                    duration: reduceMotion ? 0 : 0.35,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="overflow-hidden border-t
                  border-white/10 lg:hidden"
                            >
                                <div
                                    className="max-h-[calc(100dvh-76px)]
                    overflow-y-auto px-6 pb-8 pt-6 sm:px-8"
                                >
                                    <p
                                        className="mb-4 text-[10px] font-bold
                      uppercase tracking-[0.2em] text-gold/70"
                                    >
                                        Explore Aakruthi
                                    </p>

                                    {navigation.map((item, index) => (
                                        <motion.div
                                            key={item.path}
                                            initial={{
                                                opacity: 0,
                                                x: reduceMotion ? 0 : -15,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            transition={{
                                                delay: reduceMotion ? 0 : index * 0.045,
                                                duration: reduceMotion ? 0 : 0.3,
                                            }}
                                        >
                                            <NavLink
                                                to={item.path}
                                                end={item.path === "/"}
                                                onClick={() => setOpen(false)}
                                                className={({ isActive }) =>
                                                    `flex items-center justify-between
                          border-b border-white/10 py-4
                          transition-colors
                          ${isActive
                                                        ? "text-gold"
                                                        : "text-white/80 hover:text-gold"
                                                    }`
                                                }
                                            >
                                                <span className="flex items-center gap-4">
                                                    <span
                                                        className="text-[10px]
                              font-medium text-gold/50"
                                                    >
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>

                                                    <span className="text-[16px] font-semibold">
                                                        {item.name}
                                                    </span>
                                                </span>

                                                <ArrowUpRight
                                                    size={17}
                                                    strokeWidth={1.6}
                                                />
                                            </NavLink>
                                        </motion.div>
                                    ))}

                                    {/* Mobile enquiry button */}

                                    <Link
                                        to="/contact"
                                        onClick={() => setOpen(false)}
                                        className="mt-7 flex items-center
                      justify-between rounded-full bg-gold
                      px-6 py-4 text-sm font-bold text-navy
                      transition-colors hover:bg-gold-light"
                                    >
                                        Enquire now
                                        <ArrowUpRight size={18} />
                                    </Link>

                                    {/* Office information */}

                                    <div
                                        className="mt-7 border-t
                      border-white/10 pt-5"
                                    >
                                        <p
                                            className="text-[10px] font-semibold
                        uppercase tracking-[0.16em] text-gold"
                                        >
                                            Visit us in Bengaluru
                                        </p>

                                        <p className="mt-2 text-xs leading-6 text-white/60">
                                            Neeladri Layout, Electronic City Phase 1,
                                            Bengaluru – 560100
                                        </p>
                                    </div>
                                </div>
                            </motion.nav>
                        )}
                    </AnimatePresence>
                </div>
            </header>

            {/* ========================================
          MOBILE BACKDROP
      ======================================== */}

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25,
                        }}
                        onClick={() => setOpen(false)}
                        aria-hidden="true"
                        className="fixed inset-0 z-40
              bg-navy/50 backdrop-blur-sm lg:hidden"
                    />
                )}
            </AnimatePresence>
        </>
    );
}
