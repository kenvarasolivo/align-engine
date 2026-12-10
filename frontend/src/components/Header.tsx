import { LogoMark } from "./Logo";
import type { AIProvider, Language, UsageInfo, View } from "../types";

interface HeaderProps {
  view: View;
  onViewChange: (view: View) => void;
  language: Language;
  /** Null while browsing as guest. */
  userEmail: string | null;
  usage: UsageInfo | null;
  provider?: AIProvider;
  onSignOut: () => void;
  onGoToLogin: () => void;
  /** Returns to the marketing landing page. */
  onLogoClick: () => void;
}

const NAV: Record<Language, { value: View; label: string }[]> = {
  en: [
    { value: "workspace", label: "Workspace" },
    { value: "history", label: "History" },
    { value: "vault", label: "Resumes" },
    { value: "jobs", label: "Jobs" },
    { value: "insights", label: "Insights" },
  ],
  de: [
    { value: "workspace", label: "Workspace" },
    { value: "history", label: "Verlauf" },
    { value: "vault", label: "Lebensläufe" },
    { value: "jobs", label: "Jobs" },
    { value: "insights", label: "Insights" },
  ],
};

export default function Header({
  view,
  onViewChange,
  language,
  userEmail,
  usage,
  provider = "gemini",
  onSignOut,
  onGoToLogin,
  onLogoClick,
}: HeaderProps) {
  const isSignedIn = userEmail !== null;
  const quotaRatio = usage ? usage.used_today / Math.max(usage.daily_limit, 1) : 0;

  return (
    <header className="app-header min-h-16 shrink-0 flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 lg:px-6 bg-panel/90 backdrop-blur-md border-b border-hairline">
      <div className="flex items-center gap-3 lg:gap-6 min-w-0">
        {/* Brand — returns to the landing page */}
        <button
          type="button"
          onClick={onLogoClick}
          aria-label="Back to the ALIGN landing page"
          className="focus-ring flex items-center gap-2.5 rounded-full select-none shrink-0"
        >
          <LogoMark className="h-7 w-7" />
          <h1 className="font-display text-lg font-extrabold tracking-tight text-obsidian">ALIGN</h1>
        </button>

        {!isSignedIn && (
          <span className="app-header-context">
            {language === "de" ? "Bewerbungs-Workspace" : "Application workspace"}
          </span>
        )}

        {/* Saved-data sections only exist for signed-in users */}
        {isSignedIn && (
          <nav
            className="flex items-center gap-1 p-1 rounded-full bg-surface-sunken/70 border border-hairline/80 overflow-x-auto"
            aria-label="Primary"
          >
            {NAV[language].map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => onViewChange(value)}
                aria-current={view === value ? "page" : undefined}
                className={`focus-ring whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-150 ${
                  view === value
                    ? "bg-panel text-cobalt shadow-xs"
                    : "text-charcoal/70 hover:text-obsidian"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className="flex items-center gap-2.5 lg:gap-3 shrink-0">
        {/* Daily quota chip with depletion bar */}
        {usage && (
          <span
            className="hidden sm:flex items-center gap-2 h-8 px-3 rounded-full border border-hairline bg-surface/80"
            title={
              language === "de"
                ? "KI-Versuche heute · Zurücksetzung um 00:00 UTC"
                : "AI attempts today · resets at 00:00 UTC"
            }
          >
            <span className="h-1.5 w-12 rounded-full bg-hairline overflow-hidden" aria-hidden="true">
              <span
                className={`block h-full rounded-full transition-all duration-300 ease-out-quart ${
                  quotaRatio >= 1 ? "bg-danger" : quotaRatio >= 0.8 ? "bg-warning" : "bg-cobalt"
                }`}
                style={{ width: `${Math.min(100, quotaRatio * 100)}%` }}
              />
            </span>
            <span className="text-2xs font-semibold tabular-nums text-charcoal">
              {provider === "openai" ? "GPT-6 Luna" : "Gemini"} {usage.used_today}/{usage.daily_limit}
            </span>
          </span>
        )}

        {/* Auth status */}
        {isSignedIn ? (
          <div className="flex items-center gap-2.5 pl-3 border-l border-hairline">
            <span
              className="hidden md:flex h-7 w-7 items-center justify-center rounded-full bg-cobalt-50 border border-cobalt-100 text-2xs font-bold uppercase text-cobalt select-none"
              aria-hidden="true"
            >
              {userEmail.charAt(0)}
            </span>
            <span
              className="hidden md:inline text-xs font-medium text-charcoal/75 truncate max-w-[150px]"
              title={userEmail}
            >
              {userEmail}
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="focus-ring px-3 py-1.5 text-xs font-semibold rounded-full border border-hairline bg-panel text-charcoal/80 shadow-xs transition-all duration-150 hover:text-danger hover:border-danger-border hover:bg-danger-soft/40"
            >
              {language === "de" ? "Abmelden" : "Sign out"}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 pl-3 border-l border-hairline">
            <span className="hidden md:inline text-xs text-charcoal/65">
              {language === "de" ? "Gast · kein gespeicherter Verlauf" : "Guest · no saved history"}
            </span>
            <button
              type="button"
              onClick={onGoToLogin}
              className="focus-ring inline-flex items-center justify-center rounded-full bg-obsidian px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-all duration-150 hover:bg-obsidian/90"
            >
              {language === "de" ? "Anmelden" : "Sign in"}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
