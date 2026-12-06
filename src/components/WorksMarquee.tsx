import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { formatProjectStatus, getProjectSlug, type Project } from "../data/projects";

type WorksMarqueeProps = {
  projects: Project[];
};

const ease = [0.22, 1, 0.36, 1] as const;
/** Auto-scroll speed in px/sec — kept moderate; drag covers faster browsing */
const AUTO_SPEED = 42;
const DRAG_CLICK_THRESHOLD = 8;

function statusLabel(status: Project["status"]): string {
  if (status === "PROPOSAL") return "Proposal";
  if (status === "LIVE") return "Live";
  if (status === "IN_PROGRESS") return "In Progress";
  if (status === "CONCEPT") return "Concept";
  return formatProjectStatus(status);
}

export function WorksMarquee({ projects }: WorksMarqueeProps) {
  // Fatten the set when few projects, then triple for a seamless loop
  const base =
    projects.length >= 4
      ? projects
      : Array.from({ length: Math.max(4, 8 - projects.length) }, () => projects).flat();
  const loop = [...base, ...base, ...base];

  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const dragRef = useRef({
    active: false,
    dragging: false,
    pointerId: -1,
    startX: 0,
    startOffset: 0,
    suppressClick: false,
  });
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = media.matches;
    const onChange = () => {
      reducedMotionRef.current = media.matches;
    };
    media.addEventListener("change", onChange);

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const track = trackRef.current;

      if (track) {
        const segment = track.scrollWidth / 3;

        if (segment > 0) {
          if (!dragRef.current.active && !reducedMotionRef.current) {
            offsetRef.current -= AUTO_SPEED * dt;
          }

          // Keep offset inside one segment for a seamless loop
          while (offsetRef.current <= -segment) offsetRef.current += segment;
          while (offsetRef.current > 0) offsetRef.current -= segment;

          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      media.removeEventListener("change", onChange);
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    // Don't capture or disable links yet — wait until the pointer actually moves
    dragRef.current = {
      active: true,
      dragging: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      suppressClick: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;

    if (!drag.dragging && Math.abs(dx) > DRAG_CLICK_THRESHOLD) {
      drag.dragging = true;
      drag.suppressClick = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.classList.add("is-dragging");
    }

    if (!drag.dragging) return;

    offsetRef.current = drag.startOffset + dx;
    const track = trackRef.current;
    if (track) {
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;

    const wasDragging = drag.dragging;
    drag.active = false;
    drag.dragging = false;
    event.currentTarget.classList.remove("is-dragging");

    if (wasDragging) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        /* already released */
      }
    }
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.suppressClick = false;
    }
  };

  return (
    <div
      className="works-marquee relative w-full overflow-hidden touch-pan-y cursor-grab select-none"
      aria-label="Selected works marquee — drag to browse"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
    >
      <motion.div
        ref={trackRef}
        className="works-marquee-track flex w-max items-center gap-4 md:gap-5 will-change-transform"
        initial={{ opacity: 0.35 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35, ease }}
      >
        {loop.map((project, index) => {
          const slug = getProjectSlug(project);
          const duplicate = index >= projects.length;
          const entranceIndex = index % projects.length;

          return (
            <motion.div
              key={`${slug}-${index}`}
              initial={
                index < projects.length
                  ? { opacity: 0, y: 24, scale: 0.96 }
                  : false
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.28 + entranceIndex * 0.08,
                ease,
              }}
            >
              <Link
                to={`/works/${slug}`}
                className="group relative block shrink-0 overflow-hidden bg-[var(--color-surface)]"
                style={{ width: "clamp(140px, 18vw, 200px)" }}
                tabIndex={duplicate ? -1 : 0}
                aria-hidden={duplicate}
                draggable={false}
              >
                <div className="aspect-[3/4] w-full">
                  <img
                    src={project.image}
                    alt={duplicate ? "" : project.title}
                    draggable={false}
                    loading={index < 6 ? "eager" : "lazy"}
                    className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 md:p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.14em] text-white">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-sans text-[8px] md:text-[9px] uppercase tracking-[0.16em] text-white/65">
                    {statusLabel(project.status)}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
