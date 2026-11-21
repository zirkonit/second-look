import { useState, type FormEvent } from "react";
import type { LibraryConfig } from "../../../../packages/shared/src/domain/libraries.ts";

interface SignInProps {
  library: LibraryConfig;
  /** Rejects with the server's message when the code is wrong. */
  onSubmit: (code: string) => Promise<void>;
}

/** Asks once for the sorting room's access code. Photographs already taken stay on the phone meanwhile. */
export function SignIn({ library, onSubmit }: SignInProps) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent): Promise<void> {
    event.preventDefault();
    if (!code.trim() || busy) return;
    setBusy(true);
    setError(null);
    try {
      await onSubmit(code.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="sign-in">
      <form className="sign-in__card" onSubmit={(event) => void handleSubmit(event)}>
        <div className="sign-in__title">Second Look</div>
        <div className="sign-in__sub">{library.displayName}</div>
        <label className="sign-in__label" htmlFor="access-code">Access code</label>
        <input
          id="access-code"
          className="sign-in__input"
          type="password"
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          autoFocus
        />
        {error && <div className="sign-in__error">{error}</div>}
        <button className="act-btn act-btn--primary sign-in__button" type="submit" disabled={busy || !code.trim()}>
          {busy ? "Checking…" : "Sign in"}
        </button>
        <div className="sign-in__hint">Ask your section manager for the code. You only need it once on this phone.</div>
      </form>
    </div>
  );
}
