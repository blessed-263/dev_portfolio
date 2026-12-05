import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { PROFILE } from "../data/devResume";
import { SiteLayout } from "../layouts/SiteLayout";

const ease = [0.22, 1, 0.36, 1] as const;

const SCOPES = ["Development", "Product UI", "Full-stack", "Consultation", "Other"] as const;

export default function ContactPage() {
  const [scope, setScope] = useState<(typeof SCOPES)[number]>("Development");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry — ${scope}`);
    const body = encodeURIComponent(
      `Hi Blessed,\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\nScope: ${scope}\n\n${details}\n`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <SiteLayout>
      <div className="px-5 md:px-8 pb-20">
        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-6">
          contact
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          className="font-display text-4xl md:text-6xl tracking-tight leading-[1.05] max-w-3xl mb-6"
        >
          Tell me about the project.
        </motion.h1>
        <p className="font-sans text-sm md:text-base text-[var(--color-text-secondary)] max-w-lg mb-14">
          Or email directly at{" "}
          <a href={`mailto:${PROFILE.email}`} className="text-[var(--color-text-primary)] border-b border-[var(--color-border)]">
            {PROFILE.email}
          </a>
        </p>

        <form onSubmit={onSubmit} className="max-w-3xl space-y-10">
          <fieldset>
            <legend className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4">
              What can I do for you?
            </legend>
            <div className="flex flex-wrap gap-2">
              {SCOPES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setScope(item)}
                  className={`font-sans text-[11px] uppercase tracking-[0.12em] px-4 py-2 border transition-colors ${
                    scope === item
                      ? "bg-[var(--color-text-primary)] text-white border-[var(--color-text-primary)]"
                      : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
              Project details
            </span>
            <textarea
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={5}
              placeholder="What are you building?"
              className="mt-3 w-full bg-transparent border-b border-[var(--color-border)] py-3 font-sans text-sm focus:outline-none focus:border-[var(--color-text-primary)] resize-y min-h-[120px]"
            />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <label className="block">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                Name
              </span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-3 w-full bg-transparent border-b border-[var(--color-border)] py-3 font-sans text-sm focus:outline-none focus:border-[var(--color-text-primary)]"
              />
            </label>
            <label className="block">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                Email
              </span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-3 w-full bg-transparent border-b border-[var(--color-border)] py-3 font-sans text-sm focus:outline-none focus:border-[var(--color-text-primary)]"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
              Company
            </span>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Optional"
              className="mt-3 w-full bg-transparent border-b border-[var(--color-border)] py-3 font-sans text-sm focus:outline-none focus:border-[var(--color-text-primary)]"
            />
          </label>

          <button
            type="submit"
            className="font-sans text-[11px] uppercase tracking-[0.18em] bg-[var(--color-text-primary)] text-white px-8 py-3.5 hover:opacity-85 transition-opacity"
          >
            Submit
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}
