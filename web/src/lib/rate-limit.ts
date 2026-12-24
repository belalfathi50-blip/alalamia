import "server-only";
import { createHash } from "node:crypto";

const LIMIT = 5;
const WINDOW_SECONDS = 600;
const memory = new Map<string, { count: number; resetAt: number }>();

function memoryHit(key: string) {
  const now = Date.now();
  if (memory.size > 5000) for (const [k, v] of memory) if (v.resetAt < now) memory.delete(k);
  const entry = memory.get(key);
  if (!entry || entry.resetAt < now) {
    memory.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return 1;
  }
  return ++entry.count;
}

async function redisHit(url: string, token: string, key: string) {
  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify([["INCR", key], ["EXPIRE", key, WINDOW_SECONDS, "NX"]]),
    signal: AbortSignal.timeout(2500),
  });
  if (!res.ok) throw new Error(`upstash responded ${res.status}`);
  const [incr] = (await res.json()) as [{ result: number }];
  return incr.result;
}

/** 5 طلبات كل 10 دقائق لكل زائر. عنوان IP يُحفظ مُشفّراً فقط. */
export async function isRateLimited(ip: string) {
  const key = `quote:${createHash("sha256").update(ip).digest("hex").slice(0, 24)}`;
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  if (url && token) {
    try {
      return (await redisHit(url, token, key)) > LIMIT;
    } catch (error) {
      console.error(JSON.stringify({ event: "rate_limit_store_failed", error: String(error) }));
    }
  }
  return memoryHit(key) > LIMIT;
}
