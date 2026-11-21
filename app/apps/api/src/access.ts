/**
 * Sign-in for a hosted copy: one access code for the sorting room, set as
 * ACCESS_CODE. A phone that presents the code gets a token and sends it with
 * every request after that. The token is derived from the code, so nothing is
 * stored, and changing the code signs everyone out.
 *
 * Without ACCESS_CODE (a laptop, a test) the API is open.
 */
import { createHash, timingSafeEqual } from "node:crypto";
import type { IncomingMessage } from "node:http";

export function accessToken(code: string): string {
  return createHash("sha256").update(`second-look:${code}`).digest("hex");
}

/** Compare without leaking, through timing, how much of the string matched. */
function same(left: string, right: string): boolean {
  const a = createHash("sha256").update(left).digest();
  const b = createHash("sha256").update(right).digest();
  return timingSafeEqual(a, b);
}

export function codeMatches(accessCode: string, presented: string): boolean {
  return same(accessCode, presented.trim());
}

export function presentedToken(request: IncomingMessage): string | null {
  const header = request.headers.authorization;
  const match = typeof header === "string" ? /^Bearer\s+(\S+)$/i.exec(header) : null;
  return match ? match[1]! : null;
}

export function signedIn(accessCode: string | null, request: IncomingMessage): boolean {
  if (!accessCode) return true;
  const token = presentedToken(request);
  return token !== null && same(accessToken(accessCode), token);
}

const WINDOW_MS = 10 * 60_000;
const MAX_WRONG = 10;

/** Ten wrong codes from one address in ten minutes, and that address waits out the rest of them. */
export class WrongCodeLimiter {
  #wrong = new Map<string, number[]>();

  blocked(address: string, now: number): boolean {
    const recent = (this.#wrong.get(address) ?? []).filter((at) => now - at < WINDOW_MS);
    if (recent.length === 0) this.#wrong.delete(address);
    else this.#wrong.set(address, recent);
    return recent.length >= MAX_WRONG;
  }

  note(address: string, now: number): void {
    this.#wrong.set(address, [...(this.#wrong.get(address) ?? []), now]);
  }
}
