import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Download,
  FileText,
  Languages,
  Menu,
  PencilLine,
  ScanLine,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { LogoMark } from "./Logo";
import type { AuthMode } from "./LoginPage";

interface LandingPageProps {
  navigate: (to: string) => void;
  onOpenAuth: (mode: AuthMode) => void;
}

const examples = {
  alignment: {
    label: "Skill alignment",
  },
  draft: {
    label: "Application draft",
  },
};
type Preview = keyof typeof examples;

function ApplicationPreview() {
  const [preview, setPreview] = useState<Preview>("alignment");
  return (
    <div className="landing-preview" data-ui>
      <aside className="workspace-sidebar">
        <span className="workspace-brand"><LogoMark /> ALIGN</span>
        <span className="workspace-label">Your workspace</span>
        <span className="workspace-nav active"><ScanLine size={16} /> Alignment</span>
        <span className="workspace-nav"><FileText size={16} /> My resumes</span>
        <span className="workspace-nav"><PencilLine size={16} /> Applications</span>
        <div className="workspace-tip"><ShieldCheck size={19} /><strong>Your experience comes first.</strong><p>Every connection starts with what you've actually done.</p></div>
        <span className="workspace-profile"><span>AM</span><span>Alex Morgan<small>Personal workspace</small></span></span>
      </aside>
      <div className="workspace-main">
        <div className="workspace-top"><span>Workspace <ChevronRight size={13} /> New application</span><span className="example-indicator"><span className="status-dot" /> Interactive example</span></div>
        <div className="workspace-heading"><div><span className="preview-muted">A little clarity for your next move</span><h2>Let's find your alignment.</h2></div><span className="workspace-avatar">AM</span></div>
        <div className="workspace-inputs"><div><FileText size={19} /><span><small>Your experience</small><strong>Alex_Morgan_Resume.pdf</strong></span><Check size={15} /></div><div><ScanLine size={19} /><span><small>Your next opportunity</small><strong>Full-stack developer</strong></span><span className="workspace-language">EN / DE</span></div></div>
        <div className="preview-toolbar">
          <div className="preview-tabs" role="tablist" aria-label="Explore an example">
            {(Object.keys(examples) as Preview[]).map((key) => <button key={key} id={`preview-tab-${key}`} type="button" role="tab" aria-selected={preview === key} aria-controls="preview-panel" tabIndex={preview === key ? 0 : -1} onClick={() => setPreview(key)} onKeyDown={(event) => {
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
                event.preventDefault(); const next = event.key === "Home" ? "alignment" : event.key === "End" ? "draft" : preview === "alignment" ? "draft" : "alignment";
                setPreview(next); document.getElementById(`preview-tab-${next}`)?.focus();
              }
            }}>{key === "alignment" ? <ScanLine size={14} /> : <PencilLine size={14} />}{examples[key].label}</button>)}
          </div><span className="preview-ready"><Check size={13} /> Ready to review</span>
        </div>
        <div id="preview-panel" role="tabpanel" aria-labelledby={`preview-tab-${preview}`} className="preview-content" tabIndex={0}>
          {preview === "alignment" ? <div className="alignment-example">
            <div className="workspace-matches"><div className="workspace-result-heading"><strong>Experience that connects</strong><span>Resume evidence</span></div>
              {[['React', 'Built thoughtful, accessible frontend interfaces.'], ['Python', 'Developed REST APIs with Python and PostgreSQL.'], ['REST APIs', 'Connected reliable backend services to frontend apps.']].map(([skill, evidence]) => <div className="workspace-match" key={skill}><span className="match-check"><Check size={14} /></span><div><strong>{skill}</strong><p>{evidence}</p></div><span className="match-status">Aligned</span></div>)}
            </div><aside className="workspace-gap"><span className="preview-muted">Room to grow</span><strong>Kubernetes</strong><p>This role asks for container orchestration. It isn't in your resume yet.</p><span>Explore with Skill Coach <ArrowRight size={14} /></span></aside>
          </div> : <div className="draft-example"><span className="preview-muted">Cover letter / English / Editable in your workspace</span><p>Dear hiring team,</p><p>My experience building React interfaces and Python APIs connects directly with your full-stack role. I'd welcome the opportunity to bring that experience to your team.</p><span className="draft-note">Your experience leads. You have the final word.</span></div>}
        </div>
        <div className="preview-bottom"><span><ShieldCheck size={14} /> Grounded in your experience. Always your final say.</span><span>Illustrative example</span></div>
      </div>
    </div>
  );
}

function DraftShowcase() {
  const [language, setLanguage] = useState<"en" | "de">("en");
  return (
    <div className="draft-showcase" data-ui>
      <div className="showcase-toolbar">
        <span><PencilLine size={16} /> Your application draft</span>
        <div className="showcase-language" role="group" aria-label="Example letter language">
          <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
          <button type="button" aria-pressed={language === "de"} onClick={() => setLanguage("de")}>DE</button>
        </div>
      </div>
      <div className="showcase-workbench">
      <div className="showcase-paper">
        <span className="paper-meta">{language === "en" ? "An application with intention" : "Eine Bewerbung mit Haltung"}</span>
        <strong>{language === "en" ? "Full-stack developer" : "Fullstack-Entwickler:in"}</strong>
        <p>{language === "en" ? "Dear hiring team," : "Liebes Recruiting-Team,"}</p>
        <p>{language === "en"
          ? "Building thoughtful interfaces and reliable APIs is where I do my best work. Your full-stack role brings those two sides together."
          : "Durchdachte Oberflächen und zuverlässige APIs zu entwickeln, ist meine Stärke. Ihre Fullstack-Position verbindet genau diese beiden Bereiche."}</p>
        <p className="paper-highlight">{language === "en"
          ? "My experience with React, Python and PostgreSQL gives me a practical foundation to contribute to your team."
          : "Meine Erfahrung mit React, Python und PostgreSQL bietet mir eine solide Grundlage, um Ihr Team zu unterstützen."}</p>
        <span className="paper-signature">{language === "en" ? "Best regards," : "Mit freundlichen Grüßen"}<br />Alex Morgan</span>
      </div>
      <aside className="showcase-inspector" aria-label="About this example draft">
        <div className="inspector-intro">
          <PencilLine size={24} strokeWidth={1.4} />
          <h3>Built from experience.<br />Finished by you.</h3>
          <p>The connection is already there. Bring your perspective to the final draft.</p>
        </div>
        <div className="inspector-evidence">
          <span><Check size={15} /> Experience highlighted</span>
          <p>React, Python and PostgreSQL connect your work to this full-stack role.</p>
        </div>
        <div className="inspector-control"><Languages size={18} /><div><strong>Two languages. Your voice.</strong><p>Explore this example in English or German.</p></div></div>
        <div className="inspector-control"><Download size={18} /><div><strong>Ready to take with you.</strong><p>Export your finished application as PDF or Word in the workspace.</p></div></div>
      </aside>
      </div>
      <div className="showcase-export"><span>Illustrative draft · You make the final edit</span><span><Download size={14} /> PDF / Word</span></div>
    </div>
  );
}

export default function LandingPage({
  navigate,
  onOpenAuth,
}: LandingPageProps) {
  const { session, continueAsGuest, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const enterApp = () => navigate("/app");
  const handleGuest = () => {
    continueAsGuest();
    enterApp();
  };
  const start = () => (session ? enterApp() : onOpenAuth("signup"));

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
    root.current
      ?.querySelectorAll(".landing-reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = root.current?.querySelector<HTMLElement>(".landing-hero");
    const content = root.current?.querySelector<HTMLElement>(".landing-hero-content");
    const stage = root.current?.querySelector<HTMLElement>(".landing-product-stage");
    if (!hero || !content || !stage) return;
    // Keep the artwork's light source on the product rim as fonts and layout resize.
    const positionLight = () => {
      const impact = stage.getBoundingClientRect().top - hero.getBoundingClientRect().top;
      hero.style.setProperty("--lp-light-height", `${impact / 0.755}px`);
    };
    const resize = new ResizeObserver(positionLight);
    resize.observe(content);
    resize.observe(hero);
    positionLight();
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuPanel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
      if (event.key === "Tab") {
        const controls =
          menuPanel.current?.querySelectorAll<HTMLElement>("a, button");
        if (!controls?.length) return;
        const first = controls[0],
          last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", keydown);
    };
  }, [menuOpen]);

  return (
    <div className="align-landing" ref={root}>
      <a className="landing-skip" href="#landing-content">
        Skip to content
      </a>
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-atmosphere" aria-hidden="true">
          <img className="landing-atmosphere-image" src="/assets/align-balanced-light.webp" alt="" width="1536" height="1024" fetchPriority="high" />
        </div>
        <header className="landing-header landing-frame">
          <a className="landing-brand" href="/" aria-label="ALIGN home">
            <LogoMark />
            <span>ALIGN</span>
          </a>
          <nav className="landing-nav" aria-label="Main navigation">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="mailto:kenvara.solivo@gmail.com">Contact</a>
          </nav>
          <div className="landing-account">
            {session ? (
              <button type="button" onClick={() => void signOut()}>
                Log out
              </button>
            ) : (
              <button type="button" onClick={() => onOpenAuth("signin")}>
                Log in
              </button>
            )}
            <button className="landing-nav-cta" type="button" onClick={start}>
              {session ? "Open workspace" : "Get started"}
              <ArrowRight size={15} />
            </button>
          </div>
          <button
            ref={menuButton}
            className="landing-menu-button"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="landing-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={23} />
          </button>
        </header>
        <main
          id="landing-content"
          className="landing-hero-content landing-frame"
        >
          <h1 id="landing-title">
            Your next chapter.
            <br />
            Perfectly aligned.
          </h1>
          <p className="landing-hero-copy">
            Your experience. A stronger application.
            <br className="desktop-break" /> Find the fit. Write with confidence. Make your next move.
          </p>
          <div className="landing-hero-actions">
            <button
              type="button"
              className="landing-button landing-button-light"
              onClick={session ? enterApp : handleGuest}
            >
              {session ? "Open ALIGN" : "Start your next chapter"}
              <ArrowRight size={18} />
            </button>
            <a className="landing-text-link" href="#how">
              See how it works <ArrowDown size={15} />
            </a>
          </div>
          <p className="landing-assurance">
            {session
              ? "Your next opportunity starts here."
              : "Try as a guest. No account needed."}
          </p>
          <div className="landing-product-stage">
            <ApplicationPreview />
          </div>
        </main>
        <div className="landing-hero-foot landing-frame">
          <span><ShieldCheck size={15} /> You always have the final say</span>
          <a href="#features">
            Discover ALIGN <ArrowDown size={14} />
          </a>
          <span><Languages size={15} /> English &amp; German</span>
        </div>
      </section>

      {menuOpen && (
        <div
          className="landing-menu-overlay"
          onClick={() => {
            setMenuOpen(false);
            menuButton.current?.focus();
          }}
        >
          <div
            ref={menuPanel}
            id="landing-menu"
            className="landing-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="landing-menu-close"
              aria-label="Close menu"
              onClick={() => {
                setMenuOpen(false);
                menuButton.current?.focus();
              }}
            >
              <X />
            </button>
            <nav aria-label="Mobile navigation">
              <a href="#features" onClick={() => setMenuOpen(false)}>
                Features
              </a>
              <a href="#how" onClick={() => setMenuOpen(false)}>
                How it works
              </a>
              <a href="mailto:kenvara.solivo@gmail.com">Contact</a>
            </nav>
            {session ? (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  void signOut();
                }}
              >
                Log out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAuth("signin");
                }}
              >
                Log in
              </button>
            )}
            <button
              type="button"
              className="landing-button landing-button-light"
              onClick={() => {
                setMenuOpen(false);
                start();
              }}
            >
              {session ? "Open ALIGN" : "Create an account"}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="landing-capabilities landing-frame" aria-label="Inside ALIGN">
        <p>Built around your experience.</p>
        <span><ScanLine size={19} /> Evidence, not guesswork</span>
        <span><Languages size={19} /> English &amp; German</span>
        <span><ShieldCheck size={19} /> Always in your hands</span>
      </div>

      <section id="features" className="landing-features landing-frame">
        <div className="landing-section-intro">
          <h2 className="landing-reveal">Less guesswork.<br />More possibility.</h2>
          <p className="landing-reveal">Your experience is more than a list of keywords. ALIGN connects what you've done with what a role needs, and shows you the evidence.</p>
        </div>
        <div className="landing-feature-body">
          <div className="landing-evidence landing-reveal" data-ui>
            <div className="evidence-heading"><span><ScanLine size={17} /> Skill alignment</span><span>Illustrative example</span></div>
            <div className="evidence-resume">
              <div className="evidence-document-heading"><FileText size={18} /><span>From your resume</span><span>Experience</span></div>
              <p>&ldquo;Built and maintained <mark>REST APIs with Python</mark> and PostgreSQL, working closely with frontend developers.&rdquo;</p>
            </div>
            <div className="evidence-connector"><span /><ArrowDown size={20} /><span /></div>
            <div className="evidence-match">
              <div><Check size={18} /><strong>Backend engineering</strong><span>Connected</span></div>
              <p>Your API development experience supports this role's need for backend engineering.</p>
              <span>Grounded in the experience you actually have.</span>
            </div>
            <div className="evidence-gap"><span>Room to grow</span><strong>Kubernetes</strong><span>Explore with Skill Coach <ChevronRight size={14} /></span></div>
          </div>
          <div className="feature-editorial landing-reveal">
            <span className="editorial-symbol" aria-hidden="true"><LogoMark /></span>
            <h3>See what <br />you bring.</h3>
            <p>See the strengths worth highlighting, the gaps worth understanding, and the next step worth taking.</p>
            <p>Every match comes with resume evidence. Every gap is a chance to build, with learning guidance from Skill Coach.</p>
            <a className="landing-text-link" href="#how">A thoughtful way to apply <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="landing-writing landing-frame" aria-labelledby="writing-title">
        <div className="writing-copy landing-section-intro">
          <h2 id="writing-title" className="landing-reveal">Your story.<br />Your voice.</h2>
          <p className="landing-reveal">A strong application should sound like you. Start with a cover letter or outreach email that connects your experience to the opportunity.</p>
        </div>
        <div className="writing-visual landing-reveal"><DraftShowcase /></div>
      </section>

      <section className="landing-collection landing-frame" aria-labelledby="collection-title">
        <div className="collection-copy landing-reveal">
          <h2 id="collection-title">Keep the bigger picture.</h2>
          <p>With an account, your resumes, saved roles and previous applications stay together. Return with context, rather than starting from scratch.</p>
          <button type="button" className="landing-text-link" onClick={start}>{session ? "Open your workspace" : "Create your workspace"}<ArrowRight size={16} /></button>
        </div>
        <div className="collection-preview landing-reveal" data-ui>
          <div className="collection-heading"><span><LogoMark /> Your application space</span><span>Example collection</span></div>
          <div className="collection-row"><span className="collection-file"><FileText size={18} /></span><span><strong>Full-stack developer</strong><small>Cover letter · English</small></span><span className="collection-status">Draft</span></div>
          <div className="collection-row"><span className="collection-file"><FileText size={18} /></span><span><strong>Backend engineer</strong><small>Cover letter · German</small></span><span className="collection-status">Saved role</span></div>
          <div className="collection-foot"><ShieldCheck size={14} /> Your history. Ready when you are.</div>
        </div>
      </section>

      <section id="how" className="landing-how landing-frame">
        <div className="landing-section-intro">
          <h2 className="landing-reveal">A little input.<br />A clearer direction.</h2>
          <p className="landing-reveal">From the opportunity that caught your eye to an application you're ready to make your own.</p>
        </div>
        <div className="landing-steps">
          <article className="landing-reveal"><FileText size={25} strokeWidth={1.2} /><h3>Bring your experience</h3><p>Paste your resume and the job description. Or pick up where you left off with a saved resume and role.</p><span className="landing-step-detail">Your resume + the opportunity</span></article>
          <article className="landing-reveal"><ScanLine size={25} strokeWidth={1.2} /><h3>Understand the connection</h3><p>Explore matching skills, the evidence behind them, and gaps you can work on with Skill Coach.</p><span className="landing-step-detail">Your strengths + a way forward</span></article>
          <article className="landing-reveal"><PencilLine size={25} strokeWidth={1.2} /><h3>Make the words yours</h3><p>Review and edit your application in English or German, then export it when it feels right.</p><span className="landing-step-detail">Your application + your final say</span></article>
        </div>
      </section>

      <section className="landing-close">
        <div className="landing-frame landing-reveal">
          <h2>Your next chapter<br />starts here.</h2>
          <p>Your experience has a story. Find where it fits.</p>
          <button
            type="button"
            className="landing-button landing-button-light"
            onClick={session ? enterApp : handleGuest}
          >
            {session ? "Open ALIGN" : "Start your next chapter"}
            <ArrowRight size={18} />
          </button>
          {!session && (
            <button
              className="landing-register-link"
              type="button"
              onClick={() => onOpenAuth("signup")}
            >
              Create an account to save your progress <ArrowRight size={14} />
            </button>
          )}
        </div>
      </section>

      <footer className="landing-footer landing-frame">
        <div className="landing-footer-top">
          <a className="landing-brand" href="/" aria-label="ALIGN home">
            <LogoMark />
            <span>ALIGN</span>
          </a>
          <p>
            Professional alignment.
            <br />A little more clarity for what's next.
          </p>
          <a href="mailto:kenvara.solivo@gmail.com">
            Let's connect <ArrowRight size={16} />
          </a>
        </div>
        <div className="landing-footer-bottom">
          <span>
            © {new Date().getFullYear()} ALIGN · Private portfolio project
          </span>
          <details>
            <summary>Impressum</summary>
            <div className="landing-legal">
              <h2>Impressum</h2>
              <p>Information according to § 5 TMG / § 18 MStV:</p>
              <p>
                Kenvara Solivo Lwie
                <br />
                52064 Aachen
              </p>
              <p>
                Contact:{" "}
                <a href="mailto:kenvara.solivo@gmail.com">
                  kenvara.solivo@gmail.com
                </a>
              </p>
              <p>
                This website is a private, non-commercial portfolio created
                solely to showcase projects to prospective employers and
                recruiters.
              </p>
            </div>
          </details>
        </div>
      </footer>
    </div>
  );
}
