import * as dotenv from "dotenv";
dotenv.config();

import Log from "../logging_middleware/index.js";

const BASE = "http://4.224.186.213/evaluation-service";
const STACK = "frontend";
const PKG = "notification_app_be";
const TOP_N = 10;

const WEIGHT = { Placement: 3, Result: 2, Event: 1 };

async function authenticate() {
  const res = await fetch(`${BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.EMAIL,
      name: process.env.NAME,
      rollNo: process.env.ROLL_NO,
      accessCode: process.env.ACCESS_CODE,
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Auth failed ${res.status}: ${txt}`);
  }

  const data = await res.json();
  const token = data.token || data.accessToken || data.access_token;
  if (!token) throw new Error("No token in auth response: " + JSON.stringify(data));
  return token;
}

async function fetchNotifications(token) {
  const res = await fetch(`${BASE}/notifications`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Notifications fetch failed ${res.status}: ${txt}`);
  }

  const data = await res.json();
  const list = data.notifications ?? data;
  if (!Array.isArray(list)) throw new Error("Expected array, got: " + JSON.stringify(data));
  return list;
}

function weight(n) {
  return WEIGHT[n.Type] ?? 0;
}

function toMs(n) {
  const raw = n.Timestamp;
  if (!raw) return 0;
  const ms = Date.parse(raw.replace(" ", "T"));
  return isNaN(ms) ? 0 : ms;
}

function getTopNotifications(notifications, n = TOP_N) {
  if (!Array.isArray(notifications) || notifications.length === 0) return [];

  return [...notifications]
    .sort((a, b) => {
      const wDiff = weight(b) - weight(a);
      if (wDiff !== 0) return wDiff;
      return toMs(b) - toMs(a);
    })
    .slice(0, n);
}

async function main() {
  let token;
  try {
    token = await authenticate();
    await Log(STACK, "info", PKG, "auth successful", token);
    console.log("✓ authenticated");
  } catch (err) {
    console.error("✗ auth error:", err.message);
    process.exit(1);
  }

  let raw;
  try {
    await Log(STACK, "info", PKG, "fetching notifications", token);
    raw = await fetchNotifications(token);
    await Log(STACK, "info", PKG, `fetched ${raw.length} notifications`, token);
    console.log(`✓ fetched ${raw.length} notifications`);
  } catch (err) {
    await Log(STACK, "error", PKG, `fetch failed: ${err.message}`, token);
    console.error("✗ fetch error:", err.message);
    process.exit(1);
  }

  await Log(STACK, "info", PKG, "sorting by priority and recency", token);
  const top = getTopNotifications(raw, TOP_N);

  console.log(`\n── Top ${top.length} Notifications ──\n`);
  top.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}]  ${n.Timestamp}`);
    console.log(`   ${n.Message}`);
    console.log(`   ID: ${n.ID}\n`);
  });

  await Log(STACK, "info", PKG, `top ${top.length} notifications returned`, token);
  return top;
}

main();

export { getTopNotifications };
