import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  UNIVERSITY_EDUCATION,
  formatCourseGrade,
  type CourseGrade,
} from "../data/education";

function gradeClass(grade: CourseGrade) {
  if (grade === "excellent") return "text-[var(--color-text-primary)]";
  if (grade === "pass") return "text-[var(--color-text-secondary)]";
  return "text-[var(--color-text-secondary)]/60 italic";
}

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
      <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-1">
        Class of Summer 2028 · {UNIVERSITY_EDUCATION.status}
      </p>
      <p className="font-serif text-lg text-[var(--color-text-primary)] tracking-tight mb-3">
        {UNIVERSITY_EDUCATION.currentGpa}
        <span className="font-sans text-sm text-[var(--color-text-secondary)]">
          {" "}
          / {UNIVERSITY_EDUCATION.gpaScale} GPA
        </span>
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
        {open ? "Hide courses" : `View courses (${totalCourses})`}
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
                const completed = semester.courses.filter((c) => c.grade !== "pending").length;

                return (
                  <div
                    key={semester.number}
                    className="border border-[var(--color-border)] rounded-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSemester(semester.number)}
                      aria-expanded={semesterOpen}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left bg-[var(--color-bg)] hover:bg-black/[0.02] transition-colors"
                    >
                      <span className="font-sans text-xs uppercase tracking-[0.14em] text-[var(--color-text-primary)]">
                        {semester.label}
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        <span className="font-sans text-[10px] text-[var(--color-text-secondary)]">
                          {completed}/{semester.courses.length}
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
                              className="px-3 py-2 flex items-start justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="font-sans text-xs text-[var(--color-text-primary)] leading-snug">
                                  {course.name}
                                </p>
                                {course.controlType && (
                                  <p className="font-sans text-[10px] text-[var(--color-text-secondary)] mt-0.5">
                                    {course.controlType}
                                    {course.assessedOn ? ` · ${course.assessedOn}` : ""}
                                  </p>
                                )}
                              </div>
                              <span
                                className={`font-sans text-[10px] uppercase tracking-[0.12em] shrink-0 pt-0.5 ${gradeClass(course.grade)}`}
                              >
                                {formatCourseGrade(course.grade)}
                              </span>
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
