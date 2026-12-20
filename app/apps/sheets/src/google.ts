/**
 * The few Google Sheets calls the mirror needs, authenticated as a service
 * account (a signed JWT exchanged for an access token, as in the parent app).
 * The spreadsheet must be shared with the service account's address as an
 * editor.
 */
import { createSign } from "node:crypto";

export interface GoogleSheetsConfig {
  clientEmail: string;
  /** PEM, with real newlines or "\n" escapes as it sits in a .env file. */
  privateKey: string;
  spreadsheetId: string;
}

export interface SheetsApi {
  /** Title of the spreadsheet's first tab. */
  firstSheetTitle(): Promise<string>;
  /** Formatted values of a range, row by row; trailing empty cells are left out. */
  read(range: string): Promise<string[][]>;
  /** Write several ranges at once. A null cell is left as it is. */
  write(data: Array<{ range: string; values: Array<Array<string | number | null>> }>): Promise<void>;
  /** Add rows below the last row of the table that starts at `range`. */
  append(range: string, values: Array<Array<string | number | null>>): Promise<void>;
}

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/spreadsheets";

function base64url(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

export function createSheetsApi(config: GoogleSheetsConfig, fetchImpl: typeof fetch = fetch): SheetsApi {
  let token: { value: string; expiresAt: number } | null = null;

  async function accessToken(): Promise<string> {
    if (token && Date.now() < token.expiresAt - 60_000) return token.value;
    const now = Math.floor(Date.now() / 1000);
    const unsigned =
      base64url(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." +
      base64url(JSON.stringify({ iss: config.clientEmail, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }));
    const signature = createSign("RSA-SHA256").update(unsigned).sign(config.privateKey.replace(/\\n/g, "\n"));
    const response = await fetchImpl(TOKEN_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: `${unsigned}.${base64url(signature)}`
      })
    });
    if (!response.ok) throw new Error(`Google token exchange failed: ${response.status} ${await response.text()}`);
    const body = (await response.json()) as { access_token: string; expires_in: number };
    token = { value: body.access_token, expiresAt: Date.now() + body.expires_in * 1000 };
    return token.value;
  }

  const base = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(config.spreadsheetId)}`;

  async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetchImpl(base + path, {
      ...init,
      headers: { authorization: `Bearer ${await accessToken()}`, "content-type": "application/json", ...init.headers }
    });
    if (!response.ok) {
      throw new Error(`Google Sheets ${init.method ?? "GET"} ${path.split("?")[0] || "(spreadsheet)"} failed: ${response.status} ${await response.text()}`);
    }
    return (await response.json()) as T;
  }

  return {
    async firstSheetTitle() {
      const body = await call<{ sheets: Array<{ properties: { title: string } }> }>("?fields=sheets.properties.title");
      const title = body.sheets[0]?.properties.title;
      if (!title) throw new Error("The spreadsheet has no tabs");
      return title;
    },
    async read(range) {
      const body = await call<{ values?: string[][] }>(`/values/${encodeURIComponent(range)}?valueRenderOption=FORMATTED_VALUE`);
      return body.values ?? [];
    },
    async write(data) {
      if (data.length === 0) return;
      await call("/values:batchUpdate", {
        method: "POST",
        body: JSON.stringify({ valueInputOption: "USER_ENTERED", data })
      });
    },
    async append(range, values) {
      if (values.length === 0) return;
      await call(`/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
        method: "POST",
        body: JSON.stringify({ values })
      });
    }
  };
}
