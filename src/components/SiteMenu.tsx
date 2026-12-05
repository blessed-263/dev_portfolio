import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import { PROFILE } from "../data/devResume";

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

const links = [
  { label: "Works", href: "/works", meta: String(PROJECTS.length).padStart(2, "0") },
  { label: "About", href: "/about" },
  { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteMenu({ open, onClose }: SiteMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          className="menu-overlay fixed inset-0 z-[55] text-white"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease }}
        >
          <div className="h-full flex flex-col justify-between px-5 md:px-8 pt-24 pb-10">
            <nav className="flex flex-col gap-2 md:gap-3">
              {links.map((link, i) => {
                const isMail = link.href.startsWith("mailto:");
                const className =
                  "group flex items-baseline gap-3 font-display text-[12vw] sm:text-[9vw] md:text-[6.5vw] leading-[0.95] tracking-tight lowercase hover:opacity-60 transition-opacity";

                const content = (
                  <>
                    <span>{link.label}</span>
                    {"meta" in link && link.meta ? (
                      <span className="font-sans text-sm md:text-base tracking-[0.12em] text-white/35 group-hover:text-white/60 transition-colors">
                        ({link.meta})
                      </span>
                    ) : null}
                  </>
                );

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.4, delay: 0.08 + i * 0.05, ease }}
                  >
                    {isMail ? (
                      <a href={link.href} className={className} onClick={onClose}>
                        {content}
                      </a>
                    ) : (
                      <Link to={link.href} className={className} onClick={onClose}>
                        {content}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="flex flex-wrap items-center justify-between gap-4 font-sans text-[10px] uppercase tracking-[0.18em] text-white/40"
            >
              <p>{PROFILE.location}</p>
              <div className="flex gap-6">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
                <Link to="/experience" onClick={onClose} className="hover:text-white transition-colors">
                  Experience
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
