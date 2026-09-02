import { Briefcase, GraduationCap, Languages } from "lucide-react";
import {
  CERTIFICATIONS,
  CV_EXPERIENCE,
  CV_SUMMARY,
  EDUCATION,
  PROFILE,
  SKILL_CATEGORIES,
  SPOKEN_LANGUAGES,
  levelColor,
} from "../../data/devResume";
import { LanguageSkillsTree } from "./LanguageSkillsTree";

export { LanguageSkillsTree };
function LevelBadge({ level }: { level: string }) {
  return (
    <span
      className="gh-level-badge"
      style={{
        color: levelColor(level),
        borderColor: `${levelColor(level)}55`,
        background: `${levelColor(level)}18`,
      }}
    >
      {level}
    </span>
  );
}

export function CvSummary() {
  return (
    <div className="gh-readme">
      <h2>CV.md — Professional Summary</h2>
      <p style={{ color: "var(--gh-fg-muted)", marginBottom: 12, lineHeight: 1.7 }}>{CV_SUMMARY}</p>
      <div className="gh-cv-meta-row">
        <span>
          <strong>Focus:</strong> C# · C++ · ASP.NET Core · React · System Design
        </span>
        <span>
          <strong>Status:</strong> {PROFILE.availability}
        </span>
      </div>
    </div>
  );
}

export function SkillsMatrix() {
  return (
    <div className="gh-card">
      <div className="gh-card-header">
        <span>Technical Skills</span>
      </div>
      <div className="gh-card-body gh-skills-grid">
        {SKILL_CATEGORIES.map((group) => (
          <div key={group.category} className="gh-skill-group">
            <h3 className="gh-skill-group-title">{group.category}</h3>
            <ul className="gh-skill-list">
              {group.items.map((item) => (
                <li key={item.name} className="gh-skill-list-item">
                  <span>{item.name}</span>
                  <LevelBadge level={item.level} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <div className="gh-card">
      <div className="gh-card-header">
        <span>
          <Briefcase size={16} style={{ display: "inline", marginRight: 6, verticalAlign: "text-bottom" }} />
          Experience & Selected Work
        </span>
      </div>
      <div className="gh-card-body" style={{ padding: 0 }}>
        {CV_EXPERIENCE.map((job) => (
          <article key={`${job.company}-${job.role}`} className="gh-exp-item">
            <div className="gh-exp-header">
              <div>
                <h3 className="gh-exp-role">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noreferrer">
                      {job.role}
                    </a>
                  ) : (
                    job.role
                  )}
                  <span className="gh-track-pill">{job.type}</span>
                </h3>
                <p className="gh-exp-company">
                  {job.company} · {job.location}
                </p>
              </div>
              <time className="gh-exp-period">{job.period}</time>
            </div>
            <ul className="gh-bullet-list">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {job.tech.length > 0 && (
              <div className="gh-topics" style={{ marginTop: 10 }}>
                {job.tech.map((t) => (
                  <span key={t} className="gh-topic">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function EducationSection() {
  return (
    <div className="gh-card">
      <div className="gh-card-header">
        <span>
          <GraduationCap size={16} style={{ display: "inline", marginRight: 6, verticalAlign: "text-bottom" }} />
          Education
        </span>
      </div>
      <div className="gh-card-body">
        {EDUCATION.map((edu) => (
          <div key={edu.degree} className="gh-edu-block">
            <div className="gh-exp-header">
              <div>
                <h3 className="gh-exp-role">{edu.degree}</h3>
                <p className="gh-exp-company">
                  {edu.institution} · {edu.location}
                </p>
              </div>
              <time className="gh-exp-period">{edu.period}</time>
            </div>
            <p className="gh-track-desc">{edu.detail}</p>
            <div className="gh-topics">
              {edu.coursework.map((course) => (
                <span key={course} className="gh-topic">
                  {course}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificationsSection() {
  return (
    <div className="gh-card">
      <div className="gh-card-header">
        <span>Certifications & Credentials</span>
      </div>
      <div className="gh-card-body">
        {CERTIFICATIONS.map((cert) => (
          <div key={`${cert.title}-${cert.issuer}`} className="gh-cert-item">
            <div className="gh-cert-title">
              {cert.title}
              <span
                className={`gh-badge ${
                  cert.status === "Completed" ? "gh-badge-done" : "gh-badge-progress"
                }`}
              >
                {cert.status}
              </span>
            </div>
            <div className="gh-cert-meta">
              {cert.issuer}
              {cert.instructor && ` · ${cert.instructor}`}
              {" · "}
              {cert.year}
              {cert.completedAt && ` · Completed ${cert.completedAt}`}
              {cert.certificateId && (
                <>
                  {" · "}
                  <span className="gh-cert-id">ID {cert.certificateId}</span>
                </>
              )}
              {cert.credentialUrl && (
                <>
                  {" · "}
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer">
                    {cert.credentialLabel ?? "View certificate"}
                  </a>
                </>
              )}
              {cert.projectUrl && (
                <>
                  {" · "}
                  <a href={cert.projectUrl} target="_blank" rel="noreferrer">
                    {cert.projectName ? `${cert.projectName} ↗` : "View project ↗"}
                  </a>
                </>
              )}
            </div>
            {cert.detail && <p className="gh-track-desc">{cert.detail}</p>}
            {cert.imageUrl && (
              <a
                href={cert.credentialUrl ?? cert.imageUrl}
                target="_blank"
                rel="noreferrer"
                className="gh-cert-image-link"
              >
                <img src={cert.imageUrl} alt={`${cert.title} certificate`} className="gh-cert-image" />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LanguagesSection() {
  return (
    <div className="gh-card">
      <div className="gh-card-header">
        <span>
          <Languages size={16} style={{ display: "inline", marginRight: 6, verticalAlign: "text-bottom" }} />
          Languages
        </span>
      </div>
      <div className="gh-card-body">
        <ul className="gh-skill-list">
          {SPOKEN_LANGUAGES.map((lang) => (
            <li key={lang.language} className="gh-skill-list-item">
              <span>{lang.language}</span>
              <span className="gh-track-pill">{lang.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
