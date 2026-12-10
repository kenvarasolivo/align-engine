import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  Languages,
  Menu,
  PencilLine,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { LogoMark } from "./Logo";
import type { AuthMode } from "./LoginPage";

interface LandingPageProps {
  navigate: (to: string) => void;
  onOpenAuth: (mode: AuthMode) => void;
}

type RoleKey = "fullstack" | "backend" | "data";
type PlaygroundTab = "alignment" | "draft";
type DraftTone = "concise" | "balanced" | "formal";

interface RolePreset {
  label: string;
  company: string;
  score: number;
  summary: string;
  resumeLines: { id: string; text: string }[];
  matches: { skill: string; evidenceId: string; note: string }[];
  gap: { skill: string; tip: string };
  drafts: Record<"en" | "de", Record<DraftTone, string>>;
}

const ROLE_PRESETS: Record<RoleKey, RolePreset> = {
  fullstack: {
    label: "Full-Stack Engineer",
    company: "Nordic Cloud · Berlin",
    score: 92,
    summary: "Strong React & Python overlap",
    resumeLines: [
      { id: "r1", text: "Built accessible React & TypeScript product interfaces used by 40k+ monthly users." },
      { id: "r2", text: "Designed FastAPI microservices and PostgreSQL schemas with 99.9% uptime." },
      { id: "r3", text: "Automated CI/CD pipelines and Docker deployments with GitHub Actions." },
    ],
    matches: [
      { skill: "React & TypeScript", evidenceId: "r1", note: "40k+ monthly users in production" },
      { skill: "Python & PostgreSQL", evidenceId: "r2", note: "FastAPI microservices & schema design" },
      { skill: "Docker & CI/CD", evidenceId: "r3", note: "Automated GitHub Actions pipelines" },
    ],
    gap: {
      skill: "Kubernetes",
      tip: "Deploy one small FastAPI service on kind/minikube and note container orchestration basics.",
    },
    drafts: {
      en: {
        concise: "I build TypeScript interfaces and FastAPI services that ship reliably. My recent work scaling React apps to 40k+ users and automating Docker pipelines maps directly to your Full-Stack Engineer role.",
        balanced: "Building thoughtful React interfaces and reliable Python backends is where I do my best work. At my last role, I designed FastAPI microservices backed by PostgreSQL and maintained accessible TypeScript UIs for 40k+ users—experience I'd love to bring to Nordic Cloud.",
        formal: "With proven experience spanning TypeScript frontend architecture and FastAPI backend engineering, I am writing to express my strong interest in the Full-Stack Engineer position. My track record delivering 99.9% uptime services and automated CI/CD workflows aligns closely with your platform goals.",
      },
      de: {
        concise: "Ich entwickle TypeScript-Oberflächen und zuverlässige FastAPI-Services. Meine Erfahrung mit React für über 40.000 Nutzer und Docker-Pipelines passt direkt zu Ihrer Fullstack-Position.",
        balanced: "Durchdachte React-Oberflächen und stabile Python-Backends zu verbinden, ist meine Stärke. Zuletzt habe ich FastAPI-Microservices mit PostgreSQL entworfen und barrierefreie TypeScript-UIs für über 40.000 Nutzer betreut – genau diese Erfahrung möchte ich bei Nordic Cloud einbringen.",
        formal: "Mit fundierter Erfahrung in der TypeScript-Frontend-Architektur sowie im Aufbau skalierbarer FastAPI- und PostgreSQL-Systeme bewerbe ich mich für die Position als Fullstack-Entwickler:in. Meine nachweisliche Praxis in Docker- und CI/CD-Workflows entspricht präzise Ihrem Anforderungsprofil.",
      },
    },
  },
  backend: {
    label: "Backend Architect",
    company: "Fintrack Systems · Munich",
    score: 86,
    summary: "Deep API & database alignment",
    resumeLines: [
      { id: "b1", text: "Architected high-throughput Python REST APIs processing 12M requests/day." },
      { id: "b2", text: "Optimized PostgreSQL indexing and query plans, cutting p95 latency by 48%." },
      { id: "b3", text: "Containerized multi-service stacks with Docker and zero-downtime rollouts." },
    ],
    matches: [
      { skill: "High-Throughput APIs", evidenceId: "b1", note: "12M requests/day in Python" },
      { skill: "PostgreSQL Tuning", evidenceId: "b2", note: "Reduced p95 latency by 48%" },
      { skill: "Zero-Downtime Ops", evidenceId: "b3", note: "Containerized multi-service rollouts" },
    ],
    gap: {
      skill: "Terraform",
      tip: "Model a single staging VPC + RDS instance in HCL to demonstrate infrastructure-as-code fluency.",
    },
    drafts: {
      en: {
        concise: "I specialize in fast, resilient Python backends. Cutting PostgreSQL p95 latency by 48% while serving 12M daily requests aligns directly with Fintrack's Backend Architect role.",
        balanced: "Designing resilient APIs under real load is the core of my engineering work. I've architected Python services handling 12M daily requests and tuned PostgreSQL query plans to cut latency nearly in half—foundations I'm eager to apply at Fintrack Systems.",
        formal: "I am pleased to apply for the Backend Architect role at Fintrack Systems. My background architecting 12M-request Python APIs, optimizing PostgreSQL performance by 48%, and leading zero-downtime container rollouts directly supports your infrastructure roadmap.",
      },
      de: {
        concise: "Mein Fokus liegt auf schnellen, stabilen Python-Backends. Eine 48 % geringere PostgreSQL-Latenz bei 12 Mio. täglichen Requests passt ideal zur Rolle als Backend Architect.",
        balanced: "Hochverfügbare APIs unter echter Last zu entwerfen, ist der Kern meiner Arbeit. Ich habe Python-Services für 12 Mio. tägliche Anfragen entwickelt und PostgreSQL-Abfragen um 48 % beschleunigt – diese Erfahrung möchte ich bei Fintrack Systems einbringen.",
        formal: "Hiermit bewerbe ich mich auf die Position als Backend Architect bei Fintrack Systems. Meine Erfahrung in der Architektur von Python-APIs mit 12 Mio. täglichen Requests sowie der gezielten PostgreSQL-Optimierung unterstützt Ihre Plattformziele unmittelbar.",
      },
    },
  },
  data: {
    label: "Applied AI Engineer",
    company: "Helios Labs · Remote",
    score: 79,
    summary: "Solid Python foundation · 2 growth areas",
    resumeLines: [
      { id: "d1", text: "Built structured LLM evaluation pipelines in Python with deterministic JSON schemas." },
      { id: "d2", text: "Integrated Gemini and OpenAI APIs with per-user rate limiting and fallback routing." },
      { id: "d3", text: "Shipped full-stack React tooling for real-time prompt inspection and document export." },
    ],
    matches: [
      { skill: "LLM Evaluation", evidenceId: "d1", note: "Deterministic schema pipelines" },
      { skill: "Multi-Provider APIs", evidenceId: "d2", note: "Gemini & OpenAI routing + quotas" },
      { skill: "AI Product UI", evidenceId: "d3", note: "Interactive React inspection tooling" },
    ],
    gap: {
      skill: "PyTorch Fine-Tuning",
      tip: "Highlight evaluation & prompt engineering depth, and run a small LoRA fine-tune benchmark as a portfolio piece.",
    },
    drafts: {
      en: {
        concise: "I ship dependable AI products—from multi-provider Gemini/OpenAI routing to structured evaluation pipelines and clean React interfaces for Helios Labs.",
        balanced: "Turning LLM capabilities into reliable user-facing workflows is where I focus. I've built deterministic Python evaluation pipelines, multi-provider API routing, and interactive React tooling—experience that translates directly to Helios Labs.",
        formal: "I am writing to apply for the Applied AI Engineer position at Helios Labs. My experience engineering deterministic LLM evaluation workflows, multi-provider inference routing, and production React interfaces aligns closely with your applied research team.",
      },
      de: {
        concise: "Ich entwickle verlässliche KI-Produkte – von Multi-Provider-Routing über strukturierte Evaluierungs-Pipelines bis zu klaren React-Oberflächen für Helios Labs.",
        balanced: "Sprachmodelle in robuste Nutzer-Workflows zu übersetzen, ist mein Schwerpunkt. Mit deterministischen Python-Evaluierungen, Gemini-/OpenAI-Routing und interaktiven React-Tools bringe ich genau die Praxis mit, die Helios Labs sucht.",
        formal: "Mit großem Interesse bewerbe ich mich als Applied AI Engineer bei Helios Labs. Meine Erfahrung im Aufbau deterministischer LLM-Evaluierungspipelines sowie produktiver Multi-Provider-Architekturen passt hervorragend zu Ihrem Team.",
      },
    },
  },
};

const COACH_GAPS = [
  {
    name: "Kubernetes",
    time: "~1 weekend",
    step: "Containerize one existing FastAPI app, deploy it locally with kind, and document health probes + rolling updates.",
  },
  {
    name: "Terraform",
    time: "~3 hours",
    step: "Write a minimal HCL module provisioning a staging Postgres DB and environment secrets so you can speak from hands-on setup.",
  },
  {
    name: "GraphQL",
    time: "~4 hours",
    step: "Wrap one REST resource in a typed schema with DataLoader batching to understand N+1 mitigation firsthand.",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Upload or paste once",
    desc: "Drop a PDF, DOCX, or TXT resume—or pull from your Resume Vault—and paste the target role.",
    badge: "PDF · DOCX · TXT",
    previewTitle: "Alex_Morgan_CV.pdf",
    previewMeta: "Extracted cleanly · 482 words ready",
  },
  {
    num: "02",
    title: "Verify real evidence",
    desc: "Inspect your alignment score, direct resume quotes for each matched skill, and Skill Coach tips for gaps.",
    badge: "Evidence-cited",
    previewTitle: "3 matched skills · 1 growth gap",
    previewMeta: "Every match links to a real resume bullet",
  },
  {
    num: "03",
    title: "Edit & export cleanly",
    desc: "Refine your EN or DE cover letter or email in the rich editor, then download a print-ready A4 PDF or Word file.",
    badge: "A4 PDF & Word",
    previewTitle: "Application_NordicCloud.pdf",
    previewMeta: "DIN-ready spacing · Saved to History",
  },
];

export default function LandingPage({ navigate, onOpenAuth }: LandingPageProps) {
  const { session, continueAsGuest, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  // Interactive Hero Playground state
  const [roleKey, setRoleKey] = useState<RoleKey>("fullstack");
  const [tab, setTab] = useState<PlaygroundTab>("alignment");
  const [activeSkillIdx, setActiveSkillIdx] = useState<number>(0);
  const [lang, setLang] = useState<"en" | "de">("en");
  const [tone, setTone] = useState<DraftTone>("balanced");

  // Interactive Bento state
  const [bentoLang, setBentoLang] = useState<"en" | "de">("en");
  const [coachIdx, setCoachIdx] = useState<number>(0);

  // Interactive Auto-Advancing Stepper state
  const [activeStep, setActiveStep] = useState<number>(0);
  const [stepperPaused, setStepperPaused] = useState<boolean>(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const role = ROLE_PRESETS[roleKey];
  const activeEvidenceId = role.matches[activeSkillIdx]?.evidenceId ?? role.matches[0].evidenceId;
  const circumference = 2 * Math.PI * 26;
  const dashOffset = circumference * (1 - role.score / 100);

  const enterApp = () => navigate("/app");
  const handleGuest = () => {
    continueAsGuest();
    enterApp();
  };
  const start = () => (session ? enterApp() : onOpenAuth("signup"));

  // Auto-advance the 3-step showcase unless hovered/interacted with
  useEffect(() => {
    if (stepperPaused) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [stepperPaused]);

  // Reset highlighted skill when switching role preset
  useEffect(() => {
    setActiveSkillIdx(0);
  }, [roleKey]);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    root.current?.querySelectorAll(".lp-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Mobile menu keyboard trap
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuPanel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Pointer-tracked spotlight hover for bento cards
  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div className="lp-root" ref={root}>
      <a className="lp-skip" href="#lp-main">Skip to content</a>

      {/* Floating Pill Navigation */}
      <div className="lp-nav-wrap">
        <header className="lp-nav-pill">
          <a className="lp-brand" href="/" aria-label="ALIGN home">
            <LogoMark className="lp-brand-mark" />
            <span>ALIGN</span>
          </a>

          <nav className="lp-nav-links" aria-label="Main navigation">
            <a href="#playground">Playground</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#workflow">How it works</a>
          </nav>

          <div className="lp-nav-actions">
            {session ? (
              <button type="button" className="lp-nav-ghost" onClick={() => void signOut()}>
                Log out
              </button>
            ) : (
              <button type="button" className="lp-nav-ghost" onClick={() => onOpenAuth("signin")}>
                Log in
              </button>
            )}
            <button type="button" className="lp-btn-dark lp-btn-sm" onClick={start}>
              {session ? "Open workspace" : "Get started"}
              <ArrowRight size={14} />
            </button>
          </div>

          <button
            ref={menuButton}
            type="button"
            className="lp-menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="lp-mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
        </header>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="lp-mobile-overlay"
          onClick={() => {
            setMenuOpen(false);
            menuButton.current?.focus();
          }}
        >
          <div
            ref={menuPanel}
            id="lp-mobile-menu"
            className="lp-mobile-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lp-mobile-head">
              <span className="lp-brand">
                <LogoMark className="lp-brand-mark" />
                <span>ALIGN</span>
              </span>
              <button
                type="button"
                className="lp-mobile-close"
                aria-label="Close menu"
                onClick={() => {
                  setMenuOpen(false);
                  menuButton.current?.focus();
                }}
              >
                <X size={20} />
              </button>
            </div>
            <nav className="lp-mobile-links" aria-label="Mobile navigation">
              <a href="#playground" onClick={() => setMenuOpen(false)}>Playground</a>
              <a href="#capabilities" onClick={() => setMenuOpen(false)}>Capabilities</a>
              <a href="#workflow" onClick={() => setMenuOpen(false)}>How it works</a>
            </nav>
            <div className="lp-mobile-actions">
              {session ? (
                <button type="button" className="lp-btn-light" onClick={() => { setMenuOpen(false); void signOut(); }}>
                  Log out
                </button>
              ) : (
                <button type="button" className="lp-btn-light" onClick={() => { setMenuOpen(false); onOpenAuth("signin"); }}>
                  Log in
                </button>
              )}
              <button type="button" className="lp-btn-dark" onClick={() => { setMenuOpen(false); start(); }}>
                {session ? "Open workspace" : "Create free account"}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      <main id="lp-main">
        {/* 1. Hero + Live Interactive Playground */}
        <section className="lp-hero" aria-labelledby="lp-hero-title">
          <div className="lp-hero-glow" aria-hidden="true" />
          <div className="lp-container lp-hero-inner">
            <h1 id="lp-hero-title" className="lp-h1 lp-enter-1">
              Turn your real experience
              <br />
              into{" "}
              <span className="lp-h1-accent">
                aligned applications
                <svg className="lp-accent-underline" viewBox="0 0 280 12" fill="none" aria-hidden="true">
                  <path d="M3 9C74 2.5 198 1.5 277 8.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="lp-hero-sub lp-enter-2">
              Match your resume against any job description with direct evidence citations, actionable Skill Coach guidance, and editable English &amp; German drafts.
            </p>

            <div className="lp-hero-ctas lp-enter-3">
              <button
                type="button"
                className="lp-btn-dark lp-btn-lg"
                onClick={session ? enterApp : handleGuest}
              >
                {session ? "Open ALIGN workspace" : "Try workspace free"}
                <Sparkles size={15} />
              </button>
              <a className="lp-btn-light lp-btn-lg" href="#workflow">
                How it works
                <ArrowRight size={15} />
              </a>
            </div>
            <p className="lp-hero-note lp-enter-3">
              {session
                ? "Signed in — your vault, saved jobs, and history are synced."
                : "Instant guest access · No account required"}
            </p>

            {/* Interactive Product Playground */}
            <div id="playground" className="lp-playground lp-enter-4" data-ui>
              <div className="lp-pg-toolbar">
                <div className="lp-pg-roles" role="group" aria-label="Sample target role">
                  {(Object.keys(ROLE_PRESETS) as RoleKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      className="lp-pg-role-btn"
                      aria-pressed={roleKey === key}
                      onClick={() => setRoleKey(key)}
                    >
                      {ROLE_PRESETS[key].label}
                    </button>
                  ))}
                </div>

                <div className="lp-pg-tabs" role="tablist" aria-label="Playground view">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "alignment"}
                    onClick={() => setTab("alignment")}
                  >
                    <ScanLine size={14} />
                    Evidence Map
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "draft"}
                    onClick={() => setTab("draft")}
                  >
                    <PencilLine size={14} />
                    Draft Studio
                  </button>
                </div>
              </div>

              {tab === "alignment" ? (
                <div className="lp-pg-grid" key={`align-${roleKey}`}>
                  {/* Left: Resume Evidence Inspector */}
                  <div className="lp-pg-pane lp-pg-resume">
                    <div className="lp-pg-pane-head">
                      <span className="lp-pane-title">
                        <FileText size={14} /> Resume evidence
                      </span>
                      <span className="lp-pane-hint">Click a skill to trace its proof</span>
                    </div>
                    <div className="lp-resume-lines">
                      {role.resumeLines.map((line) => {
                        const isHighlighted = line.id === activeEvidenceId;
                        return (
                          <div
                            key={line.id}
                            className={`lp-resume-line ${isHighlighted ? "is-highlighted" : ""}`}
                          >
                            <span className="lp-line-dot" aria-hidden="true" />
                            <p>{line.text}</p>
                          </div>
                        );
                      })}
                    </div>
                    <div className="lp-pg-gap-strip">
                      <span className="lp-gap-pill">Skill Coach · Gap</span>
                      <strong>{role.gap.skill}</strong>
                      <p>{role.gap.tip}</p>
                    </div>
                  </div>

                  {/* Right: Animated Score & Interactive Skill Matches */}
                  <div className="lp-pg-pane lp-pg-results">
                    <div className="lp-pg-score-row">
                      <div className="lp-score-ring" aria-hidden="true">
                        <svg viewBox="0 0 64 64">
                          <circle cx="32" cy="32" r="26" fill="none" stroke="#E2E8F0" strokeWidth="5.5" />
                          <circle
                            className="lp-score-arc"
                            cx="32"
                            cy="32"
                            r="26"
                            fill="none"
                            stroke="#2563EB"
                            strokeWidth="5.5"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            transform="rotate(-90 32 32)"
                          />
                        </svg>
                        <span>{role.score}%</span>
                      </div>
                      <div>
                        <span className="lp-role-company">{role.company}</span>
                        <strong>{role.summary}</strong>
                      </div>
                    </div>

                    <div className="lp-skill-list" role="listbox" aria-label="Matched skills">
                      {role.matches.map((match, idx) => {
                        const selected = idx === activeSkillIdx;
                        return (
                          <button
                            key={match.skill}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            className={`lp-skill-btn ${selected ? "is-selected" : ""}`}
                            onClick={() => setActiveSkillIdx(idx)}
                            onMouseEnter={() => setActiveSkillIdx(idx)}
                          >
                            <span className="lp-skill-check">
                              <Check size={12} strokeWidth={3} />
                            </span>
                            <div className="lp-skill-copy">
                              <strong>{match.skill}</strong>
                              <span>{match.note}</span>
                            </div>
                            <span className="lp-skill-trace">Proof →</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="lp-pg-draft" key={`draft-${roleKey}-${lang}-${tone}`}>
                  <div className="lp-draft-controls">
                    <div className="lp-segmented" role="group" aria-label="Draft language">
                      <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
                        English
                      </button>
                      <button type="button" aria-pressed={lang === "de"} onClick={() => setLang("de")}>
                        Deutsch
                      </button>
                    </div>
                    <div className="lp-segmented" role="group" aria-label="Writing style">
                      {(["concise", "balanced", "formal"] as DraftTone[]).map((t) => (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={tone === t}
                          onClick={() => setTone(t)}
                        >
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                    <span className="lp-export-tag">
                      <Download size={13} /> A4 PDF &amp; DOCX
                    </span>
                  </div>

                  <div className="lp-draft-paper">
                    <div className="lp-draft-paper-head">
                      <strong>
                        {lang === "en"
                          ? `Application — ${role.label}`
                          : `Bewerbung — ${role.label}`}
                      </strong>
                      <span>{role.company}</span>
                    </div>
                    <p className="lp-draft-greeting">
                      {lang === "en" ? "Dear hiring team," : "Liebes Recruiting-Team,"}
                    </p>
                    <p className="lp-draft-body">{role.drafts[lang][tone]}</p>
                    <p className="lp-draft-sign">
                      {lang === "en" ? "Best regards, Alex Morgan" : "Mit freundlichen Grüßen, Alex Morgan"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. Compact Interactive Spotlight Bento (4 Original Cards) */}
        <section id="capabilities" className="lp-section lp-container">
          <div className="lp-section-head lp-reveal">
            <h2 className="lp-h2">
              Designed for clarity, <span className="lp-text-blue">built for speed</span>
            </h2>
            <p className="lp-section-sub">
              Every tool you need to evaluate a role and ship a grounded application—without wrestling generic prompts.
            </p>
          </div>

          <div className="lp-bento-4">
            {/* Card 1 (Wide): Bilingual Live Switcher */}
            <article className="lp-spot-card lp-span-7 lp-reveal" onMouseMove={handleCardMove}>
              <div className="lp-spot-head">
                <div>
                  <h3>Native English &amp; German</h3>
                  <p>Flip the workspace and output language anytime with clean A4 formatting.</p>
                </div>
                <div className="lp-segmented lp-segmented-sm" role="group" aria-label="Toggle example language">
                  <button type="button" aria-pressed={bentoLang === "en"} onClick={() => setBentoLang("en")}>EN</button>
                  <button type="button" aria-pressed={bentoLang === "de"} onClick={() => setBentoLang("de")}>DE</button>
                </div>
              </div>
              <div className="lp-bento-demo lp-bento-lang-box" key={bentoLang}>
                <div className="lp-lang-meta">
                  <Languages size={14} />
                  <span>{bentoLang === "en" ? "Cover Letter · English" : "Anschreiben · Deutsch (DIN)"}</span>
                </div>
                <p>
                  {bentoLang === "en"
                    ? "“My experience designing FastAPI services and accessible React interfaces aligns directly with your platform engineering team.”"
                    : "„Meine Erfahrung im Aufbau von FastAPI-Services und barrierefreien React-Oberflächen passt unmittelbar zu Ihrem Plattform-Team.“"}
                </p>
              </div>
            </article>

            {/* Card 2 (Narrow): Interactive Skill Coach */}
            <article className="lp-spot-card lp-span-5 lp-reveal" onMouseMove={handleCardMove}>
              <h3>Interactive Skill Coach</h3>
              <p>Click a missing requirement to preview a focused action step.</p>
              <div className="lp-coach-pills">
                {COACH_GAPS.map((g, i) => (
                  <button
                    key={g.name}
                    type="button"
                    aria-pressed={coachIdx === i}
                    onClick={() => setCoachIdx(i)}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
              <div className="lp-coach-output" key={COACH_GAPS[coachIdx].name}>
                <span className="lp-coach-time">{COACH_GAPS[coachIdx].time}</span>
                <p>{COACH_GAPS[coachIdx].step}</p>
              </div>
            </article>

            {/* Card 3 (Narrow): Multi-Model & Export */}
            <article className="lp-spot-card lp-span-5 lp-reveal" onMouseMove={handleCardMove}>
              <h3>Multi-Model &amp; Print-Ready</h3>
              <p>Switch between Google Gemini and OpenAI, edit in TipTap, and export cleanly.</p>
              <div className="lp-chip-cloud">
                <span className="is-blue">Google Gemini</span>
                <span className="is-blue">GPT-6 Luna</span>
                <span>Rich WYSIWYG</span>
                <span>A4 PDF</span>
                <span>Word .docx</span>
                <span>Resume Vault</span>
              </div>
            </article>

            {/* Card 4 (Wide): Compact Why ALIGN vs Generic Chat */}
            <article className="lp-spot-card lp-span-7 lp-reveal" onMouseMove={handleCardMove}>
              <div className="lp-spot-head">
                <div>
                  <h3>Purpose-built vs. generic chat</h3>
                  <p>No prompt copy-pasting, no invented claims, no broken copy-paste formatting.</p>
                </div>
                <span className="lp-badge-verified">
                  <ShieldCheck size={14} /> Grounded in your CV
                </span>
              </div>
              <div className="lp-mini-compare">
                {[
                  "Resume-evidence citations on every skill",
                  "Rich editor with one-click A4 PDF & Word export",
                  "Saved Resume Vault, Jobs & Application History",
                ].map((item) => (
                  <div className="lp-mini-compare-row" key={item}>
                    <span className="lp-mc-check"><Check size={12} strokeWidth={3} /></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* 3. Interactive Auto-Advancing 3-Step Horizontal Flow */}
        <section id="workflow" className="lp-section lp-container">
          <div className="lp-section-head lp-reveal">
            <h2 className="lp-h2">
              Three steps from <span className="lp-text-blue">role to ready</span>
            </h2>
          </div>

          <div
            className="lp-stepper lp-reveal"
            onMouseEnter={() => setStepperPaused(true)}
            onMouseLeave={() => setStepperPaused(false)}
          >
            <div className="lp-stepper-tabs" role="tablist" aria-label="Workflow steps">
              {WORKFLOW_STEPS.map((step, i) => {
                const isActive = i === activeStep;
                return (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`lp-stepper-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveStep(i);
                      setStepperPaused(true);
                    }}
                  >
                    <div className="lp-stepper-tab-top">
                      <span className="lp-stepper-num">{step.num}</span>
                      <span className="lp-stepper-badge">{step.badge}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <span className="lp-stepper-progress" aria-hidden="true">
                      <span className={isActive && !stepperPaused ? "is-running" : isActive ? "is-full" : ""} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lp-stepper-stage" key={activeStep}>
              <div className="lp-stage-icon">
                {activeStep === 0 ? <Upload size={20} /> : activeStep === 1 ? <ScanLine size={20} /> : <Download size={20} />}
              </div>
              <div className="lp-stage-copy">
                <strong>{WORKFLOW_STEPS[activeStep].previewTitle}</strong>
                <span>{WORKFLOW_STEPS[activeStep].previewMeta}</span>
              </div>
              <button
                type="button"
                className="lp-btn-dark lp-btn-sm"
                onClick={session ? enterApp : handleGuest}
              >
                Try it now <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* 4. Compact Vibrant Cobalt Closing CTA */}
        <section className="lp-section lp-section-tight lp-container">
          <div className="lp-cta-banner lp-reveal">
            <div className="lp-cta-banner-copy">
              <h2>Ready to align your next move?</h2>
              <p>
                Jump in immediately as a guest, or create a free account to save your resumes, jobs, and application history.
              </p>
            </div>
            <div className="lp-cta-banner-actions">
              <button
                type="button"
                className="lp-btn-white lp-btn-lg"
                onClick={session ? enterApp : handleGuest}
              >
                {session ? "Open ALIGN" : "Start as guest"}
                <ArrowRight size={15} />
              </button>
              {!session && (
                <button
                  type="button"
                  className="lp-btn-ghost-white lp-btn-lg"
                  onClick={() => onOpenAuth("signup")}
                >
                  Create free account
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Compact Footer */}
      <footer className="lp-footer">
        <div className="lp-container lp-footer-row">
          <div className="lp-footer-left">
            <a className="lp-brand" href="/" aria-label="ALIGN home">
              <LogoMark className="lp-brand-mark" />
              <span>ALIGN</span>
            </a>
            <span className="lp-footer-sep">·</span>
            <span className="lp-footer-copy">© {new Date().getFullYear()} Private portfolio project</span>
          </div>

          <div className="lp-footer-right">
            <a href="mailto:kenvara.solivo@gmail.com">kenvara.solivo@gmail.com</a>
            <details className="lp-impressum">
              <summary>Impressum</summary>
              <div className="lp-legal-popover">
                <h2>Impressum</h2>
                <p>Information according to § 5 TMG / § 18 MStV:</p>
                <p>
                  Kenvara Solivo Lwie
                  <br />
                  52064 Aachen
                </p>
                <p>
                  Contact:{" "}
                  <a href="mailto:kenvara.solivo@gmail.com">kenvara.solivo@gmail.com</a>
                </p>
                <p>
                  This website is a private, non-commercial portfolio created solely to showcase projects to prospective employers and recruiters.
                </p>
              </div>
            </details>
          </div>
        </div>
      </footer>
    </div>
  );
}
