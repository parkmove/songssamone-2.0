const FALLBACK = ["도윤이", "민준이", "서연이", "지우", "하은이"];

let cache: string[] | null = null;
let inflight: Promise<string[]> | null = null;

const isHangul1to3 = (s: string) => /^[가-힣]{1,3}$/.test(s);

export async function loadKidNames(): Promise<string[]> {
  if (cache) return cache;
  if (inflight) return inflight;

  inflight = (async () => {
    try {
      const res = await fetch("/assets/data/kidnameset.json", {
        cache: "force-cache",
      });
      if (!res.ok) throw new Error("fetch failed");
      const json: unknown = await res.json();
      const raw = Array.isArray(json)
        ? json
        : Array.isArray((json as { words?: unknown }).words)
          ? ((json as { words: unknown[] }).words)
          : [];
      const cleaned = raw
        .map((w) => (typeof w === "string" ? w.trim() : ""))
        .filter(isHangul1to3);
      cache = cleaned.length >= 2 ? cleaned : FALLBACK;
    } catch {
      cache = FALLBACK;
    }
    return cache!;
  })();

  return inflight;
}

export function pickRandom(list: string[]): string {
  return list[Math.floor(Math.random() * list.length)] ?? FALLBACK[0]!;
}
