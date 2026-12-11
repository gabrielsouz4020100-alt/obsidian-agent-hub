#!/usr/bin/env node
// Checagem minima do cofre: pastas obrigatorias, frontmatter e wikilinks.
// Uso: node scripts/lint.mjs [--vault <caminho>]

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const argv = process.argv.slice(2);
const vaultIndex = argv.indexOf("--vault");
const vault = path.resolve(
  vaultIndex !== -1 && argv[vaultIndex + 1] ? argv[vaultIndex + 1] : path.join(repoRoot, "vault"),
);

const required = [
  "00-Hub/Protocolo.md",
  "00-Hub/Quadro.md",
  "00-Hub/Inbox",
  "00-Hub/Log",
  "Agentes",
  "Decisoes",
  "Notas",
  ".obsidian",
];

const problems = [];

for (const item of required) {
  if (!fs.existsSync(path.join(vault, item))) problems.push(`falta: ${item}`);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

const notes = walk(vault);
const names = new Set(notes.map((file) => path.basename(file, ".md").toLowerCase()));

for (const file of notes) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(/\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]/g)) {
    const target = match[1].trim().toLowerCase();
    if (!names.has(target)) {
      problems.push(`${path.relative(vault, file)}: link quebrado [[${match[1].trim()}]]`);
    }
  }
  if (file.includes(`${path.sep}Inbox${path.sep}`)) {
    if (!text.startsWith("---")) problems.push(`${path.relative(vault, file)}: sem frontmatter`);
  }
}

console.log(`Cofre: ${vault}`);
console.log(`Notas: ${notes.length}`);

if (problems.length > 0) {
  console.log("");
  for (const problem of problems) console.log(`- ${problem}`);
  process.exit(1);
}

console.log("Tudo certo.");
