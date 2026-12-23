import "server-only";
import { Redis } from "@upstash/redis";
import { createHash } from "node:crypto";
import { isIP } from "node:net";

const SCRIPT = `
local hourly = tonumber(redis.call("GET", KEYS[1]) or "0")
local daily = tonumber(redis.call("GET", KEYS[2]) or "0")

if hourly >= tonumber(ARGV[1]) or daily >= tonumber(ARGV[2]) then
  return 0
end

redis.call("INCR", KEYS[1])
redis.call("EXPIRE", KEYS[1], 7200)
redis.call("INCR", KEYS[2])
redis.call("EXPIRE", KEYS[2], 172800)

return 1
`;

export async function allowPublicWrite(
  request: Request,
  action: "reports" | "leads"
): Promise<boolean> {
  const local = process.env.NODE_ENV === "development";

  if (!local && process.env.VERCEL !== "1") {
    return false;
  }

  const ip = local
    ? "local-development"
    : request.headers
        .get("x-vercel-forwarded-for")
        ?.split(",")[0]
        ?.trim();

  if (!ip || (!local && !isIP(ip))) {
    return false;
  }

  const hashedIp = createHash("sha256")
    .update(ip)
    .digest("hex");

  const now = new Date().toISOString();

  const redis = Redis.fromEnv();

  const result = await redis.eval(
    SCRIPT,
    [
      `{tokentrim-${action}}:hour:${now.slice(0, 13)}:${hashedIp}`,
      `{tokentrim-${action}}:day:${now.slice(0, 10)}`,
    ],
    action === "reports" ? [10, 200] : [3, 30]
  );

  return result === 1;
}