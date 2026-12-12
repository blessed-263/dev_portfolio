import type { ReactNode } from "react";
import { PhotoWheel } from "@/components/ui/photo-wheel";
import { PROJECTS, getProjectSlug } from "../data/projects";
import { SiteLayout } from "../layouts/SiteLayout";

function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={className} style={{ animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` }}>
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

export default function HomePage() {
  const items = PROJECTS.map((project) => ({
    src: project.image,
    alt: project.title,
    href: `/works/${getProjectSlug(project)}`,
  }));

  return (
    <SiteLayout showFooter={false} disableLenis fullBleed>
      <div className="h-svh w-full overflow-hidden bg-[var(--color-bg)] text-[var(--color-text-primary)]">
        <PhotoWheel items={items} speed={1} drift={4}>
          <header className="pointer-events-none relative z-10 px-[4vw] pt-[14svh]">
            <Rise>
              <h1 className="font-display text-[clamp(1.75rem,4.6vw,4.75rem)] leading-[1] font-bold tracking-[-0.035em]">
                <span className="block lowercase">#bcodes</span>
                <span className="block text-[var(--color-text-secondary)] font-medium">Selected Work.</span>
              </h1>
            </Rise>
          </header>
        </PhotoWheel>
      </div>
    </SiteLayout>
  );
}
