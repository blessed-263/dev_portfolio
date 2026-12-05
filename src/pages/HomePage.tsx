import { motion } from "motion/react";
import { WorksMarquee } from "../components/WorksMarquee";
import { PROJECTS } from "../data/projects";
import { SiteLayout } from "../layouts/SiteLayout";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  return (
    <SiteLayout showFooter={false}>
      <section className="relative min-h-[calc(100dvh-4.5rem)] md:min-h-[calc(100dvh-5rem)] flex flex-col justify-center pb-16 md:pb-20 overflow-hidden">
        <div className="px-5 md:px-8 text-center mb-10 md:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.55, ease }}
            className="font-display text-sm md:text-base font-bold tracking-tight lowercase mb-2"
          >
            #bcodes
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="font-display text-[12vw] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase leading-[0.92]"
          >
            Selected Work
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease }}
        >
          <WorksMarquee projects={PROJECTS} />
        </motion.div>
      </section>
    </SiteLayout>
  );
}
