import type { SampleNumber } from "@/lib/types";

// A number from lib/data.ts: a real one, null, or sample data.
export type NumberLike = number | null | undefined | SampleNumber;

export function valueOf(n: NumberLike): number | null {
  if (n === null || n === undefined) return null;
  return typeof n === "number" ? n : n.value;
}

export function isSample(n: unknown): boolean {
  return typeof n === "object" && n !== null && (n as { sample?: unknown }).sample === true;
}

export function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}
