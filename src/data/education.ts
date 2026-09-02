export type CourseGrade = "excellent" | "pass" | "pending";

export type CourseEntry = {
  name: string;
  grade: CourseGrade;
  controlType?: string;
  assessedOn?: string;
};

export type SemesterEntry = {
  number: number;
  label: string;
  courses: CourseEntry[];
};

export type UniversityEducation = {
  degree: string;
  institution: string;
  faculty: string;
  group: string;
  period: string;
  status: string;
  currentGpa: number;
  gpaScale: number;
  semesters: SemesterEntry[];
};

/** TSU Higher IT School — transcript (grades book 694658). */
export const UNIVERSITY_EDUCATION: UniversityEducation = {
  degree: "BSc Software Engineering",
  institution: "Tomsk State University",
  faculty: 'Higher IT School — Scientific & Educational Center "Higher IT School"',
  group: "972405",
  period: "2024 — 2028",
  status: "Bachelor's · In progress",
  currentGpa: 5,
  gpaScale: 5,
  semesters: [
    {
      number: 1,
      label: "Semester 1",
      courses: [
        { name: "Introduction to Computer Science", grade: "pass", controlType: "Credit", assessedOn: "16 Jan 2025" },
        { name: "Foreign Language", grade: "excellent", controlType: "Differentiated credit", assessedOn: "20 Jan 2025" },
        { name: "History of Russia", grade: "pass", controlType: "Credit", assessedOn: "24 Dec 2024" },
        { name: "Mathematics for Computer Science I", grade: "excellent", controlType: "Exam", assessedOn: "22 Jan 2025" },
        { name: "Mathematical Analysis", grade: "excellent", controlType: "Exam", assessedOn: "31 Jan 2025" },
        { name: "Programming Fundamentals I", grade: "excellent", controlType: "Exam", assessedOn: "27 Jan 2025" },
        { name: "Russian Language", grade: "pass", controlType: "Credit", assessedOn: "24 Dec 2024" },
        { name: "Russian Language (Beginners)", grade: "pass", controlType: "Credit", assessedOn: "24 Dec 2024" },
        { name: "Physical Education", grade: "pass", controlType: "Credit", assessedOn: "16 Jan 2025" },
        { name: "PE Electives", grade: "pass", controlType: "Credit", assessedOn: "16 Jan 2025" },
      ],
    },
    {
      number: 2,
      label: "Semester 2",
      courses: [
        { name: "Algebra & Geometry", grade: "excellent", controlType: "Exam", assessedOn: "27 Jun 2025" },
        { name: "Life Safety", grade: "pass", controlType: "Credit", assessedOn: "22 Apr 2025" },
        { name: "Foreign Language", grade: "excellent", controlType: "Differentiated credit", assessedOn: "25 Jun 2025" },
        { name: "History of Russia", grade: "excellent", controlType: "Differentiated credit", assessedOn: "19 Jun 2025" },
        { name: "Corporate Finance", grade: "excellent", controlType: "Differentiated credit", assessedOn: "23 Jun 2025" },
        { name: "Mathematics for Computer Science II", grade: "pass", controlType: "Credit", assessedOn: "21 Jun 2025" },
        { name: "Mathematics for Computer Science III", grade: "excellent", controlType: "Exam", assessedOn: "30 Jun 2025" },
        { name: "Programming Fundamentals II", grade: "excellent", controlType: "Exam", assessedOn: "04 Jun 2025" },
        { name: "Russian Language (Beginners)", grade: "pass", controlType: "Credit", assessedOn: "19 Jun 2025" },
        { name: "PE Electives", grade: "pass", controlType: "Credit", assessedOn: "20 Jun 2025" },
      ],
    },
    {
      number: 3,
      label: "Semester 3",
      courses: [
        { name: "System Analysis", grade: "excellent", controlType: "Differentiated credit", assessedOn: "22 Jan 2026" },
        { name: "Databases", grade: "excellent", controlType: "Exam", assessedOn: "12 Jan 2026" },
        { name: "Foreign Language", grade: "excellent", controlType: "Differentiated credit", assessedOn: "14 Jan 2026" },
        { name: "Object-Oriented Programming", grade: "excellent", controlType: "Exam", assessedOn: "20 Jan 2026" },
        { name: "System Administration Fundamentals", grade: "excellent", controlType: "Differentiated credit", assessedOn: "24 Jan 2026" },
        { name: "Rhetoric", grade: "pass", controlType: "Credit", assessedOn: "25 Dec 2025" },
        { name: "Entrepreneurship Economics", grade: "pass", controlType: "Credit", assessedOn: "22 Dec 2025" },
        { name: "PE Electives", grade: "pass", controlType: "Credit", assessedOn: "09 Jan 2026" },
        { name: "Programming Languages", grade: "excellent", controlType: "Differentiated credit", assessedOn: "16 Jan 2026" },
      ],
    },
    {
      number: 4,
      label: "Semester 4",
      courses: [
        { name: "Simulation Modelling", grade: "excellent", controlType: "Differentiated credit", assessedOn: "22 Jun 2026" },
        { name: "Inclusive Culture in Modern Society", grade: "pass", controlType: "Credit", assessedOn: "15 Jun 2026" },
        { name: "Foreign Language", grade: "excellent", controlType: "Exam", assessedOn: "24 Jun 2026" },
        { name: "Machine Learning", grade: "excellent", controlType: "Exam", assessedOn: "04 Jul 2026" },
        { name: "Cybersecurity Fundamentals", grade: "excellent", controlType: "Differentiated credit", assessedOn: "16 Jun 2026" },
        { name: "Web Application Development", grade: "excellent", controlType: "Exam", assessedOn: "01 Jul 2026" },
        { name: "Software Testing", grade: "excellent", controlType: "Differentiated credit", assessedOn: "19 Jun 2026" },
        { name: "PE Electives", grade: "pass", controlType: "Credit", assessedOn: "20 Jun 2026" },
      ],
    },
  ],
};

export function formatCourseGrade(grade: CourseGrade): string {
  if (grade === "excellent") return "Excellent";
  if (grade === "pass") return "Pass";
  return "Pending";
}
