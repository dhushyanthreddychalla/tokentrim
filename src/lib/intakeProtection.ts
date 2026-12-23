import { Redis } from "@upstash/redis";
import { createHash } from "node:crypto";
import { isIP } from "node:net";

const HOURLY_LIMIT = 5;
const MAX_DAILY_LIMIT = 50;

const RESERVE_SCRIPT = `
local hourly = tonumber(redis.call("GET", KEYS[1]) or "0")
local daily = tonumber(redis.call("GET", KEYS[2]) or "0")

if daily >= tonumber(ARGV[2]) then
  return 2
end

if hourly >= tonumber(ARGV[1]) then
  return 1
end

redis.call("INCR", KEYS[1])
redis.call("EXPIRE", KEYS[1], 7200)

redis.call("INCR", KEYS[2])
redis.call("EXPIRE", KEYS[2], 172800)

return 0
`;

export async function reserveIntake(
  request: Request
): Promise<"allowed" | "hourly" | "daily"> {
  const redis = Redis.fromEnv();

  const local = process.env.NODE_ENV === "development";

  const ip = local
    ? "local-development"
    : request.headers
        .get("x-vercel-forwarded-for")
        ?.split(",")[0]
        ?.trim();

  if (!ip || (!local && !isIP(ip))) {
    throw new Error("Unable to verify client IP");
  }

  const hashedIp = createHash("sha256")
    .update(ip)
    .digest("hex");

  const now = new Date().toISOString();
  const date = now.slice(0, 10);
  const hour = now.slice(0, 13);

  const configuredLimit = Number(
    process.env.INTAKE_DAILY_LIMIT ?? MAX_DAILY_LIMIT
  );

  if (
    !Number.isInteger(configuredLimit) ||
    configuredLimit < 1
  ) {
    throw new Error("Invalid daily intake limit");
  }

  const dailyLimit = Math.min(
    configuredLimit,
    MAX_DAILY_LIMIT
  );

  const hourlyKey =
    `{tokentrim-intake}:hour:${hour}:${hashedIp}`;

  const dailyKey =
    `{tokentrim-intake}:day:${date}`;

  const result = await redis.eval(
    RESERVE_SCRIPT,
    [hourlyKey, dailyKey],
    [HOURLY_LIMIT, dailyLimit]
  );

  if (result === 1) return "hourly";
  if (result === 2) return "daily";
  if (result === 0) return "allowed";

  throw new Error("Unexpected rate limit response");
}