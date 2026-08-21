import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const files = execFileSync("git", ["ls-files"], { encoding: "utf8" }).trim().split("\n").filter(Boolean);
const forbidden: Array<[string, RegExp]> = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["token-shaped value", /\b(?:gh[pousr]_|vercel_|sk-|AKIA)[A-Za-z0-9_-]{16,}\b/],
  ["live service SDK", /(?:@supabase\/supabase-js|stripe|twilio|mapbox-gl|nodemailer|googleapis|firebase-admin)/i],
  ["environment file", /(^|\/)\.env(?:\.|$)/]
];
const violations: string[] = [];
for (const file of files) {
  if (file === "scripts/verify-safety.ts") continue;
  if (forbidden[3][1].test(file)) violations.push(`tracked environment file: ${file}`);
  if (!/\.(?:[cm]?[jt]sx?|json|md|ya?ml)$/i.test(file)) continue;
  const content = readFileSync(file, "utf8");
  for (const [label, expression] of forbidden.slice(0, 3)) if (expression.test(content)) violations.push(`${label}: ${file}`);
}
const page = readFileSync("app/page.tsx", "utf8");
for (const phrase of ["Not a response service", "NO DATA IS SAVED", "Human approval is the product", "DO NOT CHASE"]) {
  if (!page.includes(phrase)) violations.push(`required safety disclosure missing: ${phrase}`);
}
if (violations.length) { console.error(violations.join("\n")); process.exit(1); }
console.log("Safety gate passed: mock-only, no credentials, required disclosures present.");
