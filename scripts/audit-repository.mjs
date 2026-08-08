import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { extname } from "node:path";

const files = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
  { encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean);

const forbiddenExtensions = new Set([
  ".aif",
  ".aiff",
  ".flac",
  ".m4a",
  ".mp3",
  ".wav",
]);

const pathRules = [
  { pattern: /(^|\/)corpus\/(private|raw)(\/|$)/i, reason: "private or raw corpus path" },
  { pattern: /(^|\/)transcripts?(\/|$)/i, reason: "transcript path" },
  { pattern: /(^|\/)(audio|recordings?|stems?)(\/|$)/i, reason: "raw media path" },
  { pattern: /(^|\/)\.env($|\.)/i, reason: "environment file" },
];

const contentRules = [
  { pattern: /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/g, reason: "possible OpenAI API key" },
  { pattern: /\bgh[opusr]_[A-Za-z0-9]{30,}\b/g, reason: "possible GitHub token" },
  { pattern: /AKIA[0-9A-Z]{16}/g, reason: "possible AWS access key" },
  { pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g, reason: "private key" },
];

const findings = [];

for (const file of files) {
  if (file === ".env.example") continue;

  for (const rule of pathRules) {
    if (rule.pattern.test(file)) findings.push(`${file}: ${rule.reason}`);
  }

  if (forbiddenExtensions.has(extname(file).toLowerCase())) {
    findings.push(`${file}: audio file`);
    continue;
  }

  const stats = statSync(file);
  if (stats.size > 2_000_000) {
    findings.push(`${file}: file exceeds 2 MB and requires manual review`);
    continue;
  }

  const content = readFileSync(file, "utf8");
  if (content.includes("\0")) continue;

  for (const rule of contentRules) {
    rule.pattern.lastIndex = 0;
    if (rule.pattern.test(content)) findings.push(`${file}: ${rule.reason}`);
  }
}

if (findings.length > 0) {
  console.error("Repository audit failed:\n" + findings.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

console.log(`Repository audit passed (${files.length} files checked).`);
