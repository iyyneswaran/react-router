import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// === Replace these with your real asset paths ===
// Put the images in /public/assets or /src/assets and update srcs below.
const SPIRAL_SRC = "/assets/spiral.png"; // pink-violet spiral
const RING_SRC = "/assets/ring.png";     // pink/blue donut ring
const PLUS_SRC = "/assets/plus.png";     // cyan plus icon

// === Countdown Target ===
// Set your real event date/time here (local time).
const EVENT_DATE = new Date("2025-10-01T10:00:00");

export default function IEEEDayHero() {
    const spiralRef = useRef(null);
    const bigRingRef = useRef(null);
    const orbit1Ref = useRef(null);
    const orbit2Ref = useRef(null);
    const plusRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
    const navRef = useRef(null);
    const btn1Ref = useRef(null);
    const btn2Ref = useRef(null);

    // ---- Countdown state ----
    const [timeLeft, setTimeLeft] = useState(() => calcTimeLeft());
    function calcTimeLeft() {
        const now = new Date().getTime();
        const diff = Math.max(0, EVENT_DATE.getTime() - now);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        return { days, hours, mins, secs };
    }

    useEffect(() => {
        const id = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
        return () => clearInterval(id);
    }, []);

    // ---- GSAP Animations ----
    useEffect(() => {
        // Navbar slight fade-in + slide
        gsap.from(navRef.current, { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" });

        // Spiral: appear after 1s with compress -> bounce
        const tl = gsap.timeline({ delay: 1 });
        tl.set(spiralRef.current, { transformOrigin: "50% 50%", opacity: 0 })
            .fromTo(
                spiralRef.current,
                { opacity: 0, scaleX: 1.2, scaleY: 0.6, y: -10, filter: "blur(6px)" },
                { opacity: 1, duration: 0.5, scaleX: 0.9, scaleY: 1.1, y: 0, ease: "power2.out", filter: "blur(0px)" }
            )
            .to(spiralRef.current, { duration: 1.1, scaleX: 1, scaleY: 1, ease: "elastic.out(1, 0.38)" }, ">-=0.05");

        // Solar system rings
        gsap.to(bigRingRef.current, { rotation: 360, duration: 28, ease: "none", repeat: -1 });
        gsap.to(orbit1Ref.current, { rotation: 360, transformOrigin: "50% 50%", duration: 12, ease: "none", repeat: -1 });
        gsap.to(orbit2Ref.current, { rotation: -360, transformOrigin: "50% 50%", duration: 18, ease: "none", repeat: -1 });

        // Rotating plus icons
        plusRefs.forEach((r, i) => {
            gsap.to(r.current, { rotation: 360, duration: 16 + i * 4, ease: "none", repeat: -1 });
            gsap.from(r.current, { opacity: 0, scale: 0.8, duration: 0.6, ease: "back.out(1.4)", delay: 0.2 + i * 0.1 });
        });

        // Button hover micro-interactions (GSAP-controlled)
        const makeBtnHover = (btn) => {
            if (!btn) return;
            const arrow = btn.querySelector(".arrow");
            btn.addEventListener("mouseenter", () => {
                gsap.to(btn, { y: -2, boxShadow: "0 10px 30px rgba(0,0,0,0.35)", duration: 0.25, ease: "power2.out" });
                gsap.to(arrow, { x: 8, rotate: 8, duration: 0.25, ease: "power2.out" });
            });
            btn.addEventListener("mouseleave", () => {
                gsap.to(btn, { y: 0, boxShadow: "0 6px 18px rgba(0,0,0,0.25)", duration: 0.25, ease: "power2.inOut" });
                gsap.to(arrow, { x: 0, rotate: 0, duration: 0.25, ease: "power2.inOut" });
            });
        };
        makeBtnHover(btn1Ref.current);
        makeBtnHover(btn2Ref.current);
    }, []);

    const Tile = ({ label, value }) => (
        <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/5 px-6 py-4 shadow-[inset_0_0_20px_rgba(0,255,255,0.06)] backdrop-blur-sm">
            <div className="text-3xl font-semibold tracking-wider text-cyan-200 tabular-nums">{String(value).padStart(2, "0")}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-cyan-300/70">{label}</div>
        </div>
    );

    return (
        <main className="relative min-h-screen text-white">
            {/* Grid background */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[#0a0e12] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_80px),repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_80px)]"></div>
            {/* Subtle vignette */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_10%,rgba(24,224,255,0.06),transparent_70%)]"></div>

            {/* Navbar with glassmorphism */}
            <nav ref={navRef} className="sticky top-6 z-20 mx-auto w-[min(1100px,92%)] rounded-full border border-white/10 bg-white/5 p-3 backdrop-blur-xl shadow-[0_6px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]">
                <ul className="flex items-center justify-between px-6">
                    {[
                        ["Home", "#"],
                        ["Events", "#events"],
                        ["Contact Us", "#contact"],
                        ["Gallery", "#gallery"],
                        ["About Us", "#about"],
                    ].map(([label, href]) => (
                        <li key={label}>
                            <a href={href} className="group relative px-3 py-2 text-sm tracking-wide text-neutral-200">
                                <span>{label}</span>
                                <span className="absolute -bottom-0.5 left-3 right-3 h-[2px] origin-left scale-x-0 rounded-full bg-cyan-400/80 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Floating Plus icons */}
            <img ref={plusRefs[0]} src={PLUS_SRC} alt="plus" className="pointer-events-none absolute left-6 top-6 w-6 opacity-90" />
            <img ref={plusRefs[1]} src={PLUS_SRC} alt="plus" className="pointer-events-none absolute right-8 top-10 w-6 opacity-90" />
            <img ref={plusRefs[2]} src={PLUS_SRC} alt="plus" className="pointer-events-none absolute bottom-10 left-10 w-6 opacity-90" />
            <img ref={plusRefs[3]} src={PLUS_SRC} alt="plus" className="pointer-events-none absolute bottom-14 right-12 w-6 opacity-90" />

            {/* Hero */}
            <section className="mx-auto mt-28 grid w-[min(1100px,92%)] grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
                {/* Headline & CTA */}
                <div className="text-center md:text-left">
                    <div className="mx-auto mb-6 inline-flex items-center gap-3">
                        <img ref={spiralRef} src={SPIRAL_SRC} alt="spiral" className="w-14 select-none" />
                        <h1 className="text-3xl font-semibold tracking-tight text-neutral-200 sm:text-5xl">
                            Welcome to {" "}
                            <span className="mx-2 rounded-md bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">{`{ IEEE DAY }`}</span>
                        </h1>
                    </div>
                    <p className="mx-auto max-w-2xl text-center text-neutral-400 md:text-left">
                        It’s here. It’s now. And it’s electrifying!
                    </p>

                    {/* Countdown */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                        <Tile label="Days" value={timeLeft.days} />
                        <Tile label="Hours" value={timeLeft.hours} />
                        <Tile label="Mins" value={timeLeft.mins} />
                        <Tile label="Secs" value={timeLeft.secs} />
                    </div>

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                        <button ref={btn1Ref} className="group inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-base text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] backdrop-blur-lg transition-all">
                            <span>View Events</span>
                            <span className="arrow inline-flex -translate-y-[1px] items-center transition-transform">→</span>
                        </button>
                        <button ref={btn2Ref} className="group inline-flex items-center gap-3 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-6 py-3 text-base text-cyan-100 shadow-[0_6px_18px_rgba(0,255,255,0.15)] backdrop-blur-lg transition-all">
                            <span>Learn More</span>
                            <span className="arrow inline-flex -translate-y-[1px] items-center transition-transform">→</span>
                        </button>
                    </div>
                </div>

                {/* Right visual: Solar System Rings */}
                <div className="relative mx-auto aspect-square w-[320px] select-none sm:w-[380px] md:w-[420px]">
                    {/* Big Ring rotating */}
                    <img ref={bigRingRef} src={RING_SRC} alt="ring" className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2" />

                    {/* Orbit 1 (small ring revolves) */}
                    <div ref={orbit1Ref} className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2">
                        <img src={RING_SRC} alt="tiny ring" className="absolute left-1/2 top-2 w-16 -translate-x-1/2" />
                    </div>

                    {/* Orbit 2 (another small ring, opposite speed) */}
                    <div ref={orbit2Ref} className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2">
                        <img src={RING_SRC} alt="tiny ring" className="absolute bottom-4 left-[12%] w-10" />
                    </div>
                </div>
            </section>

            {/* Footer spacer */}
            <div className="h-28" />

            {/* Extra styles */}
            <style>{`
        /* nicer text rendering */
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      `}</style>
        </main>
    );
}