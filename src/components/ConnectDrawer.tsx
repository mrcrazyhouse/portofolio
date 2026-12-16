import { useEffect, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from "react";
import { CircleAlert, Gamepad2, LoaderCircle, RotateCcw, X } from "lucide-react";
import { LogoMark } from "@/components/ui";
import { useDialog } from "@/lib/hooks";
import type { ConnectDraft, ConnectFocus } from "@/lib/types";
import { cn } from "@/utils/cn";

const EMPTY_DRAFT: ConnectDraft = { github: "", gamertag: "", linkedin: "", role: "", email: "" };

type FieldProps = {
  id: string;
  label: string;
  prefix?: string;
  hint?: string;
  inputClassName?: string;
  "data-autofocus"?: string;
} & InputHTMLAttributes<HTMLInputElement>;

function Field({ id, label, prefix, hint, inputClassName, ...props }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/90">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-1 rounded-[8px] border border-chalk/20 bg-void/80 px-3.5 transition-colors duration-200 focus-within:border-volt focus-within:bg-void">
        {prefix ? <span className="shrink-0 font-mono text-[13px] text-chalk/55">{prefix}</span> : null}
        <input
          id={id}
          {...props}
          className={cn(
            "min-w-0 flex-1 bg-transparent py-3 text-[16px] text-chalk outline-none placeholder:text-chalk/40 focus-visible:outline-none md:text-[15px]",
            inputClassName
          )}
        />
      </div>
      {hint ? <p className="mt-1.5 text-xs leading-relaxed text-chalk/58">{hint}</p> : null}
    </div>
  );
}

export interface ConnectDrawerProps {
  open: boolean;
  focus: ConnectFocus;
  initial: ConnectDraft | null;
  isLive: boolean;
  onClose: () => void;
  onConnect: (draft: ConnectDraft) => Promise<{ ok: boolean; error?: string }>;
  onReset: () => Promise<void>;
}

export function ConnectDrawer({
  open,
  focus,
  initial,
  isLive,
  onClose,
  onConnect,
  onReset,
}: ConnectDrawerProps) {
  const [draft, setDraft] = useState<ConnectDraft>(initial ?? EMPTY_DRAFT);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Keep the form in sync with the saved connection whenever the sheet opens.
  useEffect(() => {
    if (!open) return;
    setDraft(initial ? { ...initial } : EMPTY_DRAFT);
    setError(null);
  }, [open, initial]);

  // Closing is paused while a lookup is in flight so the result isn't lost.
  const handleClose = () => {
    if (submitting) return;
    onClose();
  };

  const dialogRef = useDialog<HTMLElement>(open, handleClose);

  if (!open) return null;

  const update = (field: keyof ConnectDraft) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setDraft((previous) => ({ ...previous, [field]: value }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    const result = await onConnect(draft);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error ?? "Something went wrong while reading GitHub. Please try again.");
      return;
    }
    onClose();
  };

  const linkedinAutofocus = focus === "linkedin";

  return (
    <div
      className="fade-in fixed inset-0 z-[100] flex justify-end bg-void/75 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
      role="presentation"
    >
      <aside
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="connect-title"
        aria-describedby="connect-help"
        className="drawer-in flex h-full w-full max-w-[480px] flex-col overflow-hidden bg-panel text-chalk shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.85)] sm:border-l sm:border-volt/35"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-chalk/12 bg-void-2 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <LogoMark className="size-8" iconClassName="size-4" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/75">
              Player setup // Link accounts
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            aria-label="Close profile editor"
            className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-chalk/20 bg-panel-2 px-2.5 text-chalk transition-[background-color,border-color,color] duration-200 hover:border-volt hover:bg-volt hover:text-void disabled:opacity-40"
          >
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] sm:inline">ESC</span>
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-7 sm:px-7 md:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-volt">
            // Create your save file
          </p>
          <h2
            id="connect-title"
            className="mt-3 font-display text-[clamp(2.4rem,8vw,3.1rem)] font-bold italic uppercase leading-[0.92] tracking-[-0.01em] text-chalk"
          >
            Make it yours.
          </h2>
          <p id="connect-help" className="mt-4 text-[15px] leading-relaxed text-chalk/70">
            Drop in your GitHub handle to sync your name, avatar, repositories, XP level and activity
            straight from your public profile. Add LinkedIn and an email so every button leads somewhere real.
          </p>

          <ol className="mt-6 grid gap-3 border-y border-chalk/12 py-5 text-[13px] leading-relaxed text-chalk/68">
            <li className="flex gap-3">
              <span className="shrink-0 font-mono text-[10px] leading-5 tracking-[0.12em] text-volt">[01]</span>
              <span>
                <span className="font-medium text-chalk">GitHub</span> — player card, selected work, stats,
                level &amp; contribution matrix.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="shrink-0 font-mono text-[10px] leading-5 tracking-[0.12em] text-volt">[02]</span>
              <span>
                <span className="font-medium text-chalk">LinkedIn</span> — becomes your verified dossier card;
                its content can't be imported automatically.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="shrink-0 font-mono text-[10px] leading-5 tracking-[0.12em] text-volt">[03]</span>
              <span>
                <span className="font-medium text-chalk">Backend save</span> — stored on this computer in
                <code className="mx-1 text-[12px] text-chalk">data/portfolio.json</code>.
              </span>
            </li>
          </ol>

          <form className="mt-7" onSubmit={submit}>
            <div className="space-y-4">
              <Field
                id="connect-github"
                label="GitHub username"
                prefix="github.com/"
                placeholder="your-handle"
                value={draft.github}
                onChange={update("github")}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                required
                disabled={submitting}
                data-autofocus={linkedinAutofocus ? undefined : ""}
                hint="A username or a github.com profile URL both work."
              />
              <Field
                id="connect-gamertag"
                label="Gamertag / callsign (optional)"
                placeholder="e.g. AVERY.GG"
                value={draft.gamertag}
                onChange={update("gamertag")}
                maxLength={24}
                autoComplete="off"
                spellCheck={false}
                disabled={submitting}
                hint="Shown on your player card. Defaults to your GitHub handle."
              />
              <Field
                id="connect-linkedin"
                label="LinkedIn profile (optional)"
                placeholder="linkedin.com/in/your-name"
                value={draft.linkedin}
                onChange={update("linkedin")}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                disabled={submitting}
                data-autofocus={linkedinAutofocus ? "" : undefined}
              />
              <Field
                id="connect-role"
                label="Role / class (optional)"
                placeholder="Software engineer & designer"
                value={draft.role}
                onChange={update("role")}
                disabled={submitting}
              />
              <Field
                id="connect-email"
                label="Email for your contact button (optional)"
                type="email"
                placeholder="hello@yourdomain.com"
                value={draft.email}
                onChange={update("email")}
                autoComplete="email"
                disabled={submitting}
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-[8px] border border-flare/50 bg-flare/12 px-4 py-3 text-[13px] leading-relaxed text-[#ffd0d9]"
              >
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-flare" aria-hidden="true" />
                {error}
              </p>
            ) : null}

            <button type="submit" disabled={submitting} className="btn btn-volt mt-6 w-full disabled:opacity-70">
              {submitting ? (
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Gamepad2 className="size-4" aria-hidden="true" />
              )}
              {submitting ? "Syncing GitHub…" : isLive ? "Update my portfolio" : "Import my portfolio"}
            </button>
          </form>

          <p className="mt-4 text-xs leading-relaxed text-chalk/58">
            Imported from public GitHub data: name, avatar, bio, location, repositories, stars and
            contributions. The profile is saved by this computer's local backend; GitHub data is read
            from its public API.
          </p>

          {isLive ? (
            <button
              type="button"
              onClick={() => void onReset()}
              disabled={submitting}
              className="btn btn-ghost mt-6 w-full text-chalk/65 hover:text-flare disabled:opacity-40"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Use the sample profile instead
            </button>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
