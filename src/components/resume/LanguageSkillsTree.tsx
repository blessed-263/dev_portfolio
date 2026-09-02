import { BookOpen, ChevronDown, ExternalLink, FolderGit2, Lightbulb } from "lucide-react";
import { Fragment, useState } from "react";
import {
  ASP_NET_COURSE,
  PROGRAMMING_LANGUAGES,
  SKILL_TRACKS,
  skillProgressColor,
  type LanguageFramework,
  type ProgrammingLanguage,
} from "../../data/devResume";

function SkillBar({ name, progress, status, note }: { name: string; progress: number; status: string; note?: string }) {
  const color = skillProgressColor(progress);

  return (
    <div className="gh-fw-skill">
      <div className="gh-fw-skill-head">
        <span className="gh-fw-skill-name">
          {name}
          {note && <span className="gh-fw-skill-note"> · {note}</span>}
        </span>
        <span className="gh-fw-skill-meta">
          <span className="gh-fw-skill-status">{status}</span>
          <span className="gh-fw-skill-pct">{progress}%</span>
        </span>
      </div>
      <div className="gh-skill-bar gh-fw-skill-bar">
        <div className="gh-skill-fill" style={{ width: `${progress}%`, background: color }} />
      </div>
    </div>
  );
}

function FrameworkBlock({ framework, languageColor }: { framework: LanguageFramework; languageColor: string }) {
  const [open, setOpen] = useState(framework.id === "aspnet-core");

  return (
    <div className={`gh-fw-block ${open ? "is-open" : ""}`}>
      <button type="button" className="gh-fw-block-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className="gh-fw-block-title">
          <ChevronDown size={14} className="gh-fw-chevron" aria-hidden />
          <strong>{framework.name}</strong>
          <span className="gh-track-pill">{framework.level}</span>
        </span>
        <span className="gh-fw-block-progress">{framework.progress}%</span>
      </button>

      <div className="gh-fw-block-bar">
        <div className="gh-skill-fill" style={{ width: `${framework.progress}%`, background: languageColor }} />
      </div>

      {open && (
        <div className="gh-fw-block-body">
          <p className="gh-track-desc">{framework.description}</p>

          <h4 className="gh-fw-section-label">Skills</h4>
          <div className="gh-fw-skills">
            {framework.skills.map((skill) => (
              <Fragment key={skill.name}>
                <SkillBar
                  name={skill.name}
                  progress={skill.progress}
                  status={skill.status}
                  note={skill.note}
                />
              </Fragment>
            ))}
          </div>

          {framework.toLearn.length > 0 && (
            <>
              <h4 className="gh-fw-section-label">
                <Lightbulb size={12} style={{ display: "inline", marginRight: 4, verticalAlign: "-1px" }} />
                Up next
              </h4>
              <div className="gh-topics">
                {framework.toLearn.map((topic) => (
                  <span key={topic} className="gh-topic gh-topic-learn">
                    {topic}
                  </span>
                ))}
              </div>
            </>
          )}

          {framework.notes.length > 0 && (
            <>
              <h4 className="gh-fw-section-label">
                <BookOpen size={12} style={{ display: "inline", marginRight: 4, verticalAlign: "-1px" }} />
                Notes
              </h4>
              <ul className="gh-bullet-list">
                {framework.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </>
          )}

          {framework.projects.length > 0 && (
            <>
              <h4 className="gh-fw-section-label">
                <FolderGit2 size={12} style={{ display: "inline", marginRight: 4, verticalAlign: "-1px" }} />
                Projects
              </h4>
              <div className="gh-fw-projects">
                {framework.projects.map((project) => (
                  <article key={project.name} className="gh-fw-project">
                    <div className="gh-fw-project-head">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="gh-fw-project-name">
                        {project.name}
                        <ExternalLink size={12} aria-hidden />
                      </a>
                      <span
                        className={`gh-badge ${project.status === "Completed" ? "gh-badge-done" : "gh-badge-progress"}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <p className="gh-track-desc">{project.description}</p>
                    {project.courseTitle && project.courseUrl && (
                      <p className="gh-fw-course">
                        Course:{" "}
                        <a href={project.courseUrl} target="_blank" rel="noreferrer">
                          {project.courseTitle}
                        </a>
                      </p>
                    )}
                    <ul className="gh-bullet-list">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="gh-topics">
                      {project.tech.map((t) => (
                        <span key={t} className="gh-topic">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function LanguageCard({ language }: { language: ProgrammingLanguage }) {
  return (
    <div className="gh-lang-card">
      <div className="gh-lang-header">
        <div className="gh-lang-title-row">
          <span className="gh-lang-dot" style={{ background: language.color }} aria-hidden />
          <h3 className="gh-lang-name">{language.name}</h3>
          <span className="gh-track-pill">{language.level}</span>
          {language.repoUrl && (
            <a href={language.repoUrl} target="_blank" rel="noreferrer" className="gh-lang-repo-link">
              Primary repo ↗
            </a>
          )}
        </div>
        <span className="gh-lang-progress-label">{language.progress}% overall</span>
      </div>

      <div className="gh-skill-bar" style={{ marginBottom: 12 }}>
        <div className="gh-skill-fill" style={{ width: `${language.progress}%`, background: language.color }} />
      </div>

      <p className="gh-track-desc">{language.description}</p>

      <div className="gh-fw-list">
        {language.frameworks.map((framework) => (
          <Fragment key={framework.id}>
            <FrameworkBlock framework={framework} languageColor={language.color} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function DsaTrack() {
  const track = SKILL_TRACKS.find((t) => t.id === "dsa");
  if (!track) return null;

  return (
    <div className="gh-track-block">
      <div className="gh-skill-label">
        <span>
          <strong>{track.name}</strong>
          <span className="gh-track-pill">{track.level}</span>
        </span>
        <span>{track.progress}%</span>
      </div>
      <div className="gh-skill-bar">
        <div className="gh-skill-fill" style={{ width: `${track.progress}%`, background: track.color }} />
      </div>
      <p className="gh-track-desc">{track.description}</p>
      <p className="gh-track-focus">
        <strong>Current focus:</strong> {track.currentFocus}
      </p>
      <div className="gh-topics">
        {track.topics.map((topic) => (
          <span key={topic} className="gh-topic">
            {topic}
          </span>
        ))}
      </div>
    </div>
  );
}

export function LanguageSkillsTree() {
  return (
    <>
      <div className="gh-card">
        <div className="gh-card-header">
          <span>Programming Languages & Frameworks</span>
          <a href={ASP_NET_COURSE.playlistUrl} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>
            {ASP_NET_COURSE.instructor} · {ASP_NET_COURSE.platform} ↗
          </a>
        </div>
        <div className="gh-card-body gh-lang-stack">
          {PROGRAMMING_LANGUAGES.map((language) => (
            <Fragment key={language.id}>
              <LanguageCard language={language} />
            </Fragment>
          ))}
        </div>
      </div>

      <div className="gh-card">
        <div className="gh-card-header">
          <span>Supplementary Track</span>
        </div>
        <div className="gh-card-body">
          <DsaTrack />
        </div>
      </div>
    </>
  );
}
