import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import heroPortrait from "../assets/hero-portrait.jpg";
import { PROFILE } from "../data/devResume";
import { DirectionalLink } from "./DirectionalLink";

const ease = [0.22, 1, 0.36, 1] as const;
const visionWords = ["Big Vision", "Big God"] as const;

export function Hero() {
  const [visionI, setVisionI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setVisionI((v) => (v + 1) % visionWords.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative border-b border-[var(--color-border)] px-6 md:px-12 pt-28 md:pt-32 pb-16 md:pb-20"
    >
      <div
        className="pointer-events-none absolute -right-24 top-20 h-[420px] w-[420px] rounded-full opacity-[0.35] blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(17,17,17,0.06) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-center min-h-0 lg:min-h-[min(72vh,700px)]">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-serif text-[clamp(4.5rem,16vw,10.5rem)] font-black leading-[0.82] tracking-tighter text-[var(--color-text-primary)]"
          >
            dev<span className="text-[var(--color-text-secondary)]">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            className="mt-5 font-serif text-xl md:text-[1.65rem] leading-snug text-[var(--color-text-primary)] max-w-md"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease }}
            className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-text-secondary)] max-w-sm"
          >
            Building live platforms for events, housing, elections, and fintech — based in {PROFILE.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <DirectionalLink
              href="#projects"
              className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] bg-[var(--color-text-primary)] text-[var(--color-bg)] px-5 py-2.5 rounded-full hover:opacity-85 transition-opacity"
            >
              View work
            </DirectionalLink>
            <DirectionalLink
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] border border-[var(--color-border)] px-5 py-2.5 rounded-full hover:border-[var(--color-text-primary)] transition-colors"
            >
              GitHub <ArrowUpRight size={12} aria-hidden />
            </DirectionalLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="lg:col-span-7 flex flex-col items-center justify-center"
        >
          <div className="relative w-full max-w-[560px] overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
            <img
              src={heroPortrait}
              alt="Small boy, Big Vision, Big God — Dream. Code. Build."
              className="block w-full h-auto object-cover object-center select-none"
              draggable={false}
            />
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
            <span>Small boy,</span>
            <span className="relative inline-grid min-w-[7.5rem] place-items-center text-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={visionWords[visionI]}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease }}
                  className="col-start-1 row-start-1 text-[var(--color-text-primary)]"
                >
                  {visionWords[visionI]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
