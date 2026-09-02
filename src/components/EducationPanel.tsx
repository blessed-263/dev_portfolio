import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { UNIVERSITY_EDUCATION } from "../data/education";

export function EducationPanel() {
  const [open, setOpen] = useState(false);
  const [openSemesters, setOpenSemesters] = useState<number[]>([]);

  const toggleSemester = (number: number) => {
    setOpenSemesters((prev) =>
      prev.includes(number) ? prev.filter((n) => n !== number) : [...prev, number],
    );
  };

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next && openSemesters.length === 0) {
        setOpenSemesters([UNIVERSITY_EDUCATION.semesters[0]?.number ?? 1]);
      }
      return next;
    });
  };

  const totalCourses = UNIVERSITY_EDUCATION.semesters.reduce(
    (sum, semester) => sum + semester.courses.length,
    0,
  );

  return (
    <div>
      <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4 flex items-center gap-2">
        <span className="w-4 h-[1px] bg-[var(--color-border)]" />
        Education
      </h3>

      <h4 className="font-serif text-2xl md:text-3xl text-[var(--color-text-primary)] tracking-tight mb-2">
        {UNIVERSITY_EDUCATION.degree}
      </h4>
      <p className="font-sans text-sm text-[var(--color-text-primary)] mb-1">
        {UNIVERSITY_EDUCATION.institution}
      </p>
      <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-3">
        Class of Summer 2028 · {UNIVERSITY_EDUCATION.status}
      </p>
      <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed mb-3 max-w-md">
        {UNIVERSITY_EDUCATION.summary}
      </p>
      <p className="font-sans text-xs text-[var(--color-text-secondary)] leading-relaxed mb-5 max-w-sm">
        {UNIVERSITY_EDUCATION.faculty}
        <span className="block mt-1">Group {UNIVERSITY_EDUCATION.group}</span>
      </p>

      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        className="group flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-primary)] border border-[var(--color-border)] px-3 py-2 rounded-full hover:bg-black hover:text-white transition-colors duration-300"
      >
        {open ? "Hide curriculum" : `View curriculum (${totalCourses} courses)`}
        <ChevronDown
          size={14}
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 border-t border-[var(--color-border)] pt-5 flex flex-col gap-2">
              {UNIVERSITY_EDUCATION.semesters.map((semester) => {
                const semesterOpen = openSemesters.includes(semester.number);

                return (
                  <div
                    key={semester.number}
                    className="border border-[var(--color-border)] rounded-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSemester(semester.number)}
                      aria-expanded={semesterOpen}
                      className="w-full flex items-start justify-between gap-3 px-3 py-2.5 text-left bg-[var(--color-bg)] hover:bg-black/[0.02] transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="font-sans text-xs uppercase tracking-[0.14em] text-[var(--color-text-primary)]">
                          {semester.label}
                        </span>
                        <p className="font-sans text-[11px] text-[var(--color-text-secondary)] leading-relaxed mt-1">
                          {semester.summary}
                        </p>
                      </div>
                      <span className="flex items-center gap-2 shrink-0 pt-0.5">
                        <span className="font-sans text-[10px] text-[var(--color-text-secondary)]">
                          {semester.courses.length}
                        </span>
                        <ChevronDown
                          size={13}
                          className={`text-[var(--color-text-secondary)] transition-transform duration-300 ${
                            semesterOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {semesterOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]"
                        >
                          {semester.courses.map((course) => (
                            <li
                              key={`${semester.number}-${course.name}`}
                              className="px-3 py-2.5"
                            >
                              <p className="font-sans text-xs text-[var(--color-text-primary)] leading-snug">
                                {course.name}
                              </p>
                              <p className="font-sans text-[11px] text-[var(--color-text-secondary)] leading-relaxed mt-1">
                                {course.summary}
                              </p>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
