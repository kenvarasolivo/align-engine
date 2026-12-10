import { useState } from "react";
import type { FormEvent } from "react";
import { useAuth } from "../contexts/AuthContext";
import { LogoMark } from "./Logo";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, FileText, ShieldCheck, Sparkles } from "lucide-react";

export type AuthMode = "signin" | "signup";

interface LoginPageProps {
  /** Which tab to open on — "signup" when arriving via the landing page's Register. */
  initialMode?: AuthMode;
}

export default function LoginPage({ initialMode = "signin" }: LoginPageProps) {
  const { signIn, signUp, continueAsGuest } = useAuth();

  const [authMode, setAuthMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);
    setNotice(null);

    try {
      if (authMode === "signin") {
        const message = await signIn(email, password);
        if (message) setError(message);
      } else {
        const { error: message, needsConfirmation } = await signUp(email, password);
        if (message) {
          setError(message);
        } else if (needsConfirmation) {
          setNotice("Almost there — check your inbox and confirm your email, then sign in.");
          setAuthMode("signin");
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-experience">
      <div className="auth-glow" aria-hidden="true" />
      <header className="auth-header">
        <a className="auth-brand" href="/" aria-label="ALIGN home">
          <LogoMark className="h-7 w-7" />
          <span>ALIGN</span>
        </a>
        <a className="auth-back" href="/">
          <ArrowLeft size={15} /> Back to home
        </a>
      </header>
      <main className="auth-layout">
        <div className="auth-intro">
          <h1>
            Your next{" "}
            <span className="auth-inline-badge" aria-hidden="true">
              <Sparkles size={22} strokeWidth={2.2} />
            </span>{" "}
            chapter.
            <br />
            Starts with clarity.
          </h1>
          <p>
            Connect your real experience to the right opportunity. Build evidence-backed applications in English or German.
          </p>
          <div className="auth-document" aria-hidden="true">
            <div className="auth-document-top">
              <span className="auth-doc-icon"><FileText size={15} /></span>
              <span>Your personal workspace</span>
              <span className="auth-doc-pill">ALIGN</span>
            </div>
            <div className="auth-document-body">
              <strong>More than a list of skills.</strong>
              <p>
                Keep your Resume Vault, Saved Jobs, Skill Coach plans, and auto-saved drafts together in one calm space.
              </p>
              <div className="auth-document-proof">
                <span><Check size={13} strokeWidth={2.8} /> Evidence-backed matches</span>
                <span><Check size={13} strokeWidth={2.8} /> PDF &amp; Word export</span>
              </div>
            </div>
          </div>
          <span className="auth-principle">
            <ShieldCheck size={16} /> Your experience. Your voice. Your final say.
          </span>
        </div>

        <div className="auth-form-column">
          <div className="auth-card">
            <h2>{authMode === "signin" ? "Welcome back." : "Create your workspace."}</h2>
            <p className="auth-card-copy">
              {authMode === "signin"
                ? "Sign in to access your resumes, saved jobs, and history."
                : "Keep your resumes, target roles, and drafts synced in one place."}
            </p>
            <div className="auth-tabs" role="group" aria-label="Account access">
              {(
                [
                  { value: "signin", label: "Sign in" },
                  { value: "signup", label: "Create account" },
                ] as { value: AuthMode; label: string }[]
              ).map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAuthMode(value);
                    setError(null);
                    setNotice(null);
                  }}
                  aria-pressed={authMode === value}
                >
                  {label}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <div className="auth-field">
                <label htmlFor="password">Password</label>
                <div className="auth-password">
                  <input
                    id="password"
                    type={passwordVisible ? "text" : "password"}
                    required
                    minLength={6}
                    autoComplete={authMode === "signin" ? "current-password" : "new-password"}
                    placeholder={authMode === "signin" ? "Enter your password" : "At least 6 characters"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    aria-label={passwordVisible ? "Hide password" : "Show password"}
                    aria-pressed={passwordVisible}
                  >
                    {passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>
              {error && (
                <p className="auth-message auth-error" role="alert">
                  {error}
                </p>
              )}
              {notice && (
                <p className="auth-message auth-notice" role="status">
                  {notice}
                </p>
              )}
              <button type="submit" disabled={isSubmitting} className="auth-submit">
                {isSubmitting
                  ? "Please wait..."
                  : authMode === "signin"
                    ? "Sign in to ALIGN"
                    : "Create your account"}
                {!isSubmitting && <ArrowRight size={16} />}
              </button>
            </form>
            <div className="auth-guest">
              <span>Or explore right away</span>
              <button type="button" onClick={continueAsGuest}>
                Continue as guest <ArrowRight size={15} />
              </button>
              <p>No account needed. Export your drafts to keep them. Daily limits apply.</p>
            </div>
          </div>
          <p className="auth-below">
            <ShieldCheck size={14} /> Built for clarity on your next move.
          </p>
        </div>
      </main>
      <footer className="auth-footer">
        <span>ALIGN · Professional alignment</span>
        <details>
          <summary>Impressum</summary>
          <div className="auth-legal">
            <h2>Impressum</h2>
            <p>Information according to &sect; 5 TMG / &sect; 18 MStV:</p>
            <p>
              Kenvara Solivo Lwie
              <br />
              52064 Aachen
            </p>
            <p>
              Contact: <a href="mailto:kenvara.solivo@gmail.com">kenvara.solivo@gmail.com</a>
            </p>
            <p>
              This website is a private, non-commercial portfolio created to showcase projects to prospective employers and recruiters.
            </p>
          </div>
        </details>
      </footer>
    </div>
  );
}
