/**
 * Run-time side of the learned pricing policy.
 *
 * `policy.json` is exported by `policy/export_policy.py` from the fitted
 * model: for each segment of books it holds a prior over value, each
 * source's bias and spread, BookFinder's gap model, and the action table of
 * the optimal-stopping problem. This module turns the figures a book has
 * collected so far into (a) the posterior over its value and (b) the next
 * action: stop, or ask one more source, or (in a file with `batches`) a set
 * of sources at once.
 *
 * It mirrors `posterior()`, `replay()` and `price()` in
 * `policy/em_cascade.py` (and the batch replay of `policy/timed_policy.py`);
 * `tests/policy-parity.test.ts` checks that it reproduces the Python replay
 * of every book the policy was fitted on.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export type SegmentId = "isbn" | "modern" | "old";

export interface PolicyTier {
  name: string;
  kind: "llm" | "bookfinder";
  /** Bias in log dollars: the source reads exp(mu) times the value. */
  mu: number;
  /** Variance of the source's log error. */
  s2: number;
  /** Mean API dollars per call on the panel. */
  cost: number;
  /** Chance the source returns a usable figure (below 1 only for BookFinder). */
  hit: number;
  model?: string;
  effort?: string;
}

export interface PolicySegment {
  name: string;
  prior: { m0: number; t2: number };
  tiers: PolicyTier[];
  /** BookFinder's delivered Good+ price as a noisy ceiling on value. */
  ceiling: { sc: number; sd: number; piBad: number };
  /** Mask bit recording that BookFinder returned a figure. */
  hitBit: number;
  /**
   * mask -> action at each point of the mean grid. Without `batches`: the
   * index of the one tier to ask, -1 to stop. With `batches`: a bitmask of
   * the tiers to ask together, 0 to stop.
   */
  actions: Record<string, number[]>;
  /** Expected seconds of each batch (timed policies only). */
  batchSeconds?: Record<string, number>;
}

export interface PolicyFile {
  name: string;
  generated: string;
  fittedOn: number;
  menu: string[];
  threshold: number;
  /** Actions are sets of sources asked together (policy/timed_policy.py). */
  batches?: boolean;
  /** Dollars charged per second waited when the policy was solved. */
  secondsWeight?: number;
  badDensity: number;
  grid: { lo: number; hi: number; n: number };
  meanGrid: { lo: number; hi: number; n: number };
  segments: Record<SegmentId, PolicySegment>;
}

/** One answer from a source. `value` is null when it was asked and returned nothing usable. */
export interface Observation {
  tier: string;
  value: number | null;
}

/** Stop, or ask `tiers` together (one tier unless the policy asks in batches); `tier` is the first of them. */
export type NextAction = { action: "stop" } | { action: "ask"; tier: PolicyTier; tiers: PolicyTier[] };

export interface Verdict {
  /** "shelf": price it and shelve it. "set_aside": worth the threshold or more. */
  kind: "shelf" | "set_aside";
  /** Dollars to write: half the value in whole dollars, or the value itself when set aside. */
  price: number;
  /** Posterior median of the value, in dollars. */
  value: number;
  /** 10th and 90th percentiles of the value. */
  low: number;
  high: number;
  /** Posterior probability that the value is at or above the threshold. */
  pSetAside: number;
}

/**
 * The segment a book belongs to, from what is known before any call:
 * an ISBN; no ISBN and printed in 1950 or later (or undated); before 1950.
 */
export function segmentOf(book: { isbn: string | null; year: number | null }): SegmentId {
  if (book.isbn) return "isbn";
  return book.year === null || book.year >= 1950 ? "modern" : "old";
}

function linspace(lo: number, hi: number, n: number): Float64Array {
  const out = new Float64Array(n);
  const step = (hi - lo) / (n - 1);
  for (let i = 0; i < n; i += 1) out[i] = lo + i * step;
  out[n - 1] = hi;
  return out;
}

export class CascadePolicy {
  readonly file: PolicyFile;
  readonly #grid: Float64Array;
  readonly #meanLo: number;
  readonly #meanStep: number;
  readonly #meanN: number;

  constructor(file: PolicyFile) {
    this.file = file;
    this.#grid = linspace(file.grid.lo, file.grid.hi, file.grid.n);
    this.#meanLo = file.meanGrid.lo;
    this.#meanStep = (file.meanGrid.hi - file.meanGrid.lo) / (file.meanGrid.n - 1);
    this.#meanN = file.meanGrid.n;
  }

  segment(id: SegmentId): PolicySegment {
    const seg = this.file.segments[id];
    if (!seg) throw new Error(`policy has no segment '${id}'`);
    return seg;
  }

  tier(id: SegmentId, name: string): PolicyTier {
    const tier = this.segment(id).tiers.find((t) => t.name === name);
    if (!tier) throw new Error(`policy has no source '${name}'`);
    return tier;
  }

  /** log-likelihood of a genuine ceiling at gap delta = log U - log V (a two-piece normal, mode at 0). */
  #ceilingGood(delta: number, seg: PolicySegment): number {
    const { sc, sd } = seg.ceiling;
    const spread = delta >= 0 ? sc : sd;
    return -0.5 * (delta / spread) ** 2 + 0.5 * Math.log(2 / Math.PI) - Math.log(sc + sd);
  }

  /**
   * Posterior over log value on the grid, from the figures returned so far.
   * Appraisers are independent normals around the value plus their bias;
   * BookFinder's price is a ceiling that is genuine with probability
   * 1 - piBad and otherwise says nothing (a mismatched listing).
   */
  posterior(id: SegmentId, observations: Observation[], opts: { withoutCeiling?: boolean } = {}): Float64Array {
    const seg = this.segment(id);
    const { m0, t2 } = seg.prior;
    let precision = 0;
    let weighted = 0;
    let ceiling: number | null = null;
    for (const obs of observations) {
      if (obs.value === null || !(obs.value > 0)) continue;
      const tier = this.tier(id, obs.tier);
      if (tier.kind === "bookfinder") {
        ceiling = obs.value;
        continue;
      }
      precision += 1 / tier.s2;
      weighted += (Math.log(obs.value) - tier.mu) / tier.s2;
    }
    const n = this.#grid.length;
    const lp = new Float64Array(n);
    let max = -Infinity;
    for (let i = 0; i < n; i += 1) {
      const v = this.#grid[i]!;
      let l = (-0.5 * (v - m0) ** 2) / t2 - 0.5 * (precision * v * v - 2 * weighted * v);
      if (ceiling !== null && !opts.withoutCeiling) {
        const good = this.#ceilingGood(Math.log(ceiling) - v, seg);
        l += Math.log(seg.ceiling.piBad * this.file.badDensity + (1 - seg.ceiling.piBad) * Math.exp(good));
      }
      lp[i] = l;
      if (l > max) max = l;
    }
    let sum = 0;
    for (let i = 0; i < n; i += 1) {
      lp[i] = Math.exp(lp[i]! - max);
      sum += lp[i]!;
    }
    for (let i = 0; i < n; i += 1) lp[i] = lp[i]! / sum;
    return lp;
  }

  #mean(q: Float64Array): number {
    let m = 0;
    for (let i = 0; i < q.length; i += 1) m += q[i]! * this.#grid[i]!;
    return m;
  }

  #quantile(q: Float64Array, p: number): number {
    let cum = 0;
    for (let i = 0; i < q.length; i += 1) {
      cum += q[i]!;
      if (cum >= p) return Math.exp(this.#grid[i]!);
    }
    return Math.exp(this.#grid[q.length - 1]!);
  }

  /** The state the action table is indexed by: which sources were asked, and whether BookFinder answered. */
  #mask(seg: PolicySegment, observations: Observation[]): number {
    let mask = 0;
    for (const obs of observations) {
      const j = seg.tiers.findIndex((t) => t.name === obs.tier);
      if (j < 0) throw new Error(`policy has no source '${obs.tier}'`);
      mask |= 1 << j;
      if (seg.tiers[j]!.hit < 1 && obs.value !== null && obs.value > 0) mask |= seg.hitBit;
    }
    return mask;
  }

  /** Stop, or the next source (or sources, asked together) to ask, given everything returned so far. */
  next(id: SegmentId, observations: Observation[]): NextAction {
    const seg = this.segment(id);
    const mask = this.#mask(seg, observations);
    const table = seg.actions[String(mask)];
    if (!table) throw new Error(`policy has no action table for mask ${mask}`);
    const mean = this.#mean(this.posterior(id, observations));
    const raw = Math.round((mean - this.#meanLo) / this.#meanStep);
    const index = Math.min(Math.max(raw, 0), this.#meanN - 1);
    const action = table[index]!;
    if (this.file.batches) {
      if (action === 0) return { action: "stop" };
      const tiers = seg.tiers.filter((_, j) => (action >> j) & 1);
      return { action: "ask", tier: tiers[0]!, tiers };
    }
    if (action < 0) return { action: "stop" };
    return { action: "ask", tier: seg.tiers[action]!, tiers: [seg.tiers[action]!] };
  }

  /** FOPAL's rule: under the threshold, half the value in whole dollars (at least $1); from it, the value. */
  price(value: number): number {
    return value < this.file.threshold ? Math.max(1, Math.floor(value / 2)) : value;
  }

  verdict(id: SegmentId, observations: Observation[]): Verdict {
    const q = this.posterior(id, observations);
    const value = this.#quantile(q, 0.5);
    const cut = Math.log(this.file.threshold);
    let pSetAside = 0;
    for (let i = 0; i < q.length; i += 1) if (this.#grid[i]! >= cut) pSetAside += q[i]!;
    return {
      kind: value < this.file.threshold ? "shelf" : "set_aside",
      price: this.price(value),
      value,
      low: this.#quantile(q, 0.1),
      high: this.#quantile(q, 0.9),
      pSetAside
    };
  }

  /**
   * Probability that BookFinder's listing is a different book (a reprint,
   * another edition, an unsigned copy), given the appraisers' figures. Null
   * when BookFinder returned no figure.
   */
  mismatchProbability(id: SegmentId, observations: Observation[]): number | null {
    const seg = this.segment(id);
    const bf = observations.find((o) => o.value !== null && this.tier(id, o.tier).kind === "bookfinder");
    if (!bf || bf.value === null) return null;
    const q = this.posterior(id, observations, { withoutCeiling: true });
    let good = 0;
    for (let i = 0; i < q.length; i += 1) {
      good += q[i]! * Math.exp(this.#ceilingGood(Math.log(bf.value) - this.#grid[i]!, seg));
    }
    const bad = seg.ceiling.piBad * this.file.badDensity;
    return bad / (bad + (1 - seg.ceiling.piBad) * good);
  }

  /** What the calls made so far cost at the policy's mean prices (a planning figure, not a bill). */
  plannedCost(id: SegmentId, observations: Observation[]): number {
    return observations.reduce((sum, o) => sum + this.tier(id, o.tier).cost, 0);
  }
}

export function defaultPolicyPath(): string {
  return resolve(dirname(fileURLToPath(import.meta.url)), "../policy.json");
}

export function loadPolicy(path: string = defaultPolicyPath()): CascadePolicy {
  return new CascadePolicy(JSON.parse(readFileSync(path, "utf8")) as PolicyFile);
}
