import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { SiCplusplus, SiGithub } from "react-icons/si";
import {
  CERTIFICATIONS,
  LANGUAGE_HUBS,
  PROFILE,
  type ShowcaseProject,
} from "../data/devResume";
import { useGitHubResume } from "../hooks/useGitHubResume";
import "../resume-lab.css";

type HubId = (typeof LANGUAGE_HUBS)[number]["id"] | null;

const ease = [0.22, 1, 0.36, 1] as const;

/** Classic C# brand mark — soft purple badge with white C#. */
function CsharpLogo({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      role="img"
    >
      <title>C#</title>
      <rect width="64" height="64" rx="32" fill="#68217A" />
      <text
        x="32"
        y="41"
        textAnchor="middle"
        fill="#fff"
        fontFamily='"Plus Jakarta Sans", Segoe UI, Arial, sans-serif'
        fontSize="22"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        C#
      </text>
    </svg>
  );
}

function LanguageIcon({ id, size = 56 }: { id: "csharp" | "cpp"; size?: number }) {
  if (id === "csharp") return <CsharpLogo size={size} />;
  return (
    <span
      className="lab-cpp-icon"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        background: "#00599C",
        color: "#fff",
      }}
    >
      <SiCplusplus size={size * 0.58} />
    </span>
  );
}

function statusClass(status: ShowcaseProject["status"]) {
  if (status === "Completed") return "lab-status lab-status--done";
  if (status === "In Progress") return "lab-status lab-status--progress";
  return "lab-status lab-status--learn";
}

function ProjectCard({
  project,
  accent,
  index,
}: {
  project: ShowcaseProject;
  accent: string;
  index: number;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.45, delay: 0.05 + index * 0.06, ease }}
      className="lab-project"
      style={{ "--lab-accent": accent } as CSSProperties}
    >
      <div className="lab-project-top">
        <div>
          <p className="lab-project-tagline">{project.tagline}</p>
          <h3 className="lab-project-name">{project.name}</h3>
        </div>
        <span className={statusClass(project.status)}>{project.status}</span>
      </div>

      <p className="lab-project-desc">{project.description}</p>

      {project.notes.length > 0 && (
        <div className="lab-notes">
          <p className="lab-notes-label">
            <BookOpen size={13} aria-hidden /> Notes
          </p>
          <ul>
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {project.skillsShown.length > 0 && (
        <div className="lab-skills-shown">
          {project.skillsShown.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      )}

      <div className="lab-project-meta">
        <div className="lab-tech">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="lab-project-links">
          {project.courseUrl && (
            <a href={project.courseUrl} target="_blank" rel="noreferrer">
              Course <ExternalLink size={12} aria-hidden />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              Repo <ArrowUpRight size={13} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function TopBar({ avatar }: { avatar: string }) {
  return (
    <header className="lab-topbar">
      <div className="lab-topbar-brand">
        <img src={avatar} alt="" className="lab-topbar-avatar" />
        <div className="lab-topbar-meta">
          <strong>{PROFILE.name}</strong>
          <span>Developer lab</span>
        </div>
      </div>
      <nav className="lab-topbar-links" aria-label="External links">
        <a href={PROFILE.github} target="_blank" rel="noreferrer">
          <SiGithub size={15} aria-hidden /> GitHub
        </a>
        <a href={PROFILE.leetcode} target="_blank" rel="noreferrer">
          LeetCode
        </a>
        <a href="/" rel="noreferrer">
          Portfolio
        </a>
      </nav>
    </header>
  );
}

function Landing({ onSelect }: { onSelect: (id: "csharp" | "cpp") => void }) {
  return (
    <motion.section
      className="lab-landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
    >
      <div className="lab-landing-hero">
        <div>
          <motion.p
            className="lab-eyebrow"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            @{PROFILE.username}
          </motion.p>
          <motion.h1
            className="lab-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
          >
            {PROFILE.name.split(" ")[0]}
            <span>.</span>
          </motion.h1>
          <motion.p
            className="lab-subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            {PROFILE.headline}
          </motion.p>
          <motion.p
            className="lab-lead"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
          >
            Two languages. Click either path to open projects, notes, and the skills each build is meant to prove.
          </motion.p>
        </div>

        <motion.aside
          className="lab-hero-aside"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease }}
        >
          <p>
            <strong>C#</strong> for APIs and .NET coursework. <strong>C++</strong> for systems, games, and
            structured practice — including Tic-Tac-Toe as a skills showcase.
          </p>
        </motion.aside>
      </div>

      <div className="lab-hubs">
        {LANGUAGE_HUBS.map((hub, index) => (
          <motion.button
            key={hub.id}
            type="button"
            className="lab-hub"
            data-mark={hub.name}
            style={{ "--lab-accent": hub.accent } as CSSProperties}
            onClick={() => onSelect(hub.id)}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 + index * 0.12, ease }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.985 }}
          >
            <div className="lab-hub-top">
              <span className="lab-hub-icon" aria-hidden>
                <LanguageIcon id={hub.id} size={42} />
              </span>
              <span className="lab-hub-cta">
                Enter <ArrowRight size={14} aria-hidden />
              </span>
            </div>
            <span className="lab-hub-name">{hub.name}</span>
            <span className="lab-hub-label">{hub.label}</span>
            <span className="lab-hub-blurb">{hub.blurb}</span>
            <span className="lab-hub-count">
              {String(hub.projects.length).padStart(2, "0")} projects
            </span>
          </motion.button>
        ))}
      </div>
    </motion.section>
  );
}

function LanguageView({
  hubId,
  onBack,
}: {
  hubId: "csharp" | "cpp";
  onBack: () => void;
}) {
  const hub = LANGUAGE_HUBS.find((item) => item.id === hubId)!;
  const relatedCerts = CERTIFICATIONS.filter((cert) => {
    if (hubId === "csharp") {
      return (
        cert.title.includes("C#") ||
        cert.title.includes("ASP.NET") ||
        cert.issuer.includes("Dometrain") ||
        cert.issuer.includes("YouTube")
      );
    }
    return false;
  });

  return (
    <motion.section
      className="lab-language"
      style={{ "--lab-accent": hub.accent } as CSSProperties}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.4, ease }}
    >
      <button type="button" className="lab-back" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden /> All languages
      </button>

      <header className="lab-language-header">
        <span className="lab-language-icon" aria-hidden>
          <LanguageIcon id={hub.id} size={48} />
        </span>
        <div>
          <p className="lab-eyebrow">{hub.label}</p>
          <h2 className="lab-language-title">{hub.name}</h2>
          <p className="lab-language-summary">{hub.summary}</p>
        </div>
      </header>

      <p className="lab-section-label">Projects</p>

      <div className="lab-project-grid">
        {hub.projects.map((project, index) => (
          <Fragment key={project.id}>
            <ProjectCard project={project} accent={hub.accent} index={index} />
          </Fragment>
        ))}
      </div>

      {relatedCerts.length > 0 && (
        <aside className="lab-certs">
          <h3>Related credentials</h3>
          <ul>
            {relatedCerts.map((cert) => (
              <li key={`${cert.title}-${cert.issuer}`}>
                <div>
                  <strong>{cert.title}</strong>
                  <span>
                    {cert.issuer}
                    {cert.instructor ? ` · ${cert.instructor}` : ""} · {cert.status}
                  </span>
                </div>
                <div className="lab-cert-links">
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noreferrer">
                      {cert.credentialLabel ?? "Certificate"}
                    </a>
                  )}
                  {cert.projectUrl && (
                    <a href={cert.projectUrl} target="_blank" rel="noreferrer">
                      {cert.projectName ?? "Project"}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </motion.section>
  );
}

export default function DevResumePage() {
  const { displayProfile } = useGitHubResume();
  const [hub, setHub] = useState<HubId>(null);

  useEffect(() => {
    document.title = `${PROFILE.name} — Lab`;
    const meta = document.querySelector('meta[name="robots"]');
    if (meta) {
      meta.setAttribute("content", "noindex, nofollow");
    } else {
      const tag = document.createElement("meta");
      tag.name = "robots";
      tag.content = "noindex, nofollow";
      document.head.appendChild(tag);
    }
  }, []);

  return (
    <div className="lab-page">
      <div className="lab-shell">
        <TopBar avatar={displayProfile.avatar} />
        <AnimatePresence mode="wait">
          {hub === null ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Landing onSelect={(id) => setHub(id)} />
            </motion.div>
          ) : (
            <motion.div
              key={hub}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease }}
            >
              <LanguageView hubId={hub} onBack={() => setHub(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
