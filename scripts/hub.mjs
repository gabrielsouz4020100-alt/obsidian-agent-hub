#!/usr/bin/env node
// Recados, log e visao geral do hub. Sem dependencias.
// Uso: node scripts/hub.mjs <post|inbox|ack|log|status> [opcoes]

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");

function parseArgs(list) {
  const args = {};
  for (let i = 0; i < list.length; i += 1) {
    const item = list[i];
    if (item.startsWith("--")) {
      const key = item.slice(2);
      const next = list[i + 1];
      if (next && !next.startsWith("--")) {
        args[key] = next;
        i += 1;
      } else {
        args[key] = true;
      }
    }
  }
  return args;
}

const [command, ...rest] = process.argv.slice(2);
const args = parseArgs(rest);
const vault = path.resolve(args.vault || path.join(repoRoot, "vault"));
const hub = path.join(vault, "00-Hub");
const inbox = path.join(hub, "Inbox");
const logDir = path.join(hub, "Log");

function ensureDirs() {
  fs.mkdirSync(inbox, { recursive: true });
  fs.mkdirSync(logDir, { recursive: true });
}

function nowLocal() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const offset = -now.getTimezoneOffset();
  const sign = offset >= 0 ? "+" : "-";
  const abs = Math.abs(offset);
  return {
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    time: `${pad(now.getHours())}${pad(now.getMinutes())}`,
    iso: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`,
  };
}

function slug(text, fallback = "recado") {
  const clean = String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return clean || fallback;
}

function readFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (pair) data[pair[1]] = pair[2].replace(/^["']|["']$/g, "");
  }
  return data;
}

function uniqueFile(dir, base) {
  let candidate = path.join(dir, `${base}.md`);
  let counter = 2;
  while (fs.existsSync(candidate)) {
    candidate = path.join(dir, `${base}-${counter}.md`);
    counter += 1;
  }
  return candidate;
}

function requireArg(name) {
  if (!args[name]) {
    console.error(`Falta --${name}.`);
    process.exit(1);
  }
  return String(args[name]);
}

function post() {
  ensureDirs();
  const from = requireArg("from");
  const to = String(args.to || "all");
  const subject = String(args.subject || "Sem assunto");
  const body = String(args.body || "");
  const when = nowLocal();
  const file = uniqueFile(inbox, `${when.date}-${when.time}-${slug(from)}-${slug(subject)}`);
  const content = [
    "---",
    `from: ${from}`,
    `to: ${to}`,
    `subject: "${subject.replaceAll('"', '\\"')}"`,
    `created: ${when.iso}`,
    "status: open",
    "---",
    "",
    body,
    "",
  ].join("\n");
  fs.writeFileSync(file, content);
  console.log(`Recado criado: ${path.relative(vault, file)}`);
}

function inboxList() {
  ensureDirs();
  const agent = String(args.for || "");
  const includeAll = Boolean(args.all);
  const files = fs.readdirSync(inbox).filter((name) => name.endsWith(".md")).sort();
  let count = 0;
  for (const name of files) {
    const full = path.join(inbox, name);
    const meta = readFrontmatter(fs.readFileSync(full, "utf8"));
    if (!includeAll && meta.status !== "open") continue;
    if (agent && meta.to !== "all" && meta.to !== agent) continue;
    count += 1;
    console.log(`${meta.status === "open" ? "[ ]" : "[x]"} ${name}`);
    console.log(`    de ${meta.from || "?"} para ${meta.to || "?"}: ${meta.subject || ""}`);
  }
  if (count === 0) console.log("Nenhum recado.");
}

function ack() {
  const target = requireArg("file");
  const full = path.isAbsolute(target) ? target : path.join(inbox, target);
  if (!fs.existsSync(full)) {
    console.error(`Arquivo nao encontrado: ${full}`);
    process.exit(1);
  }
  const text = fs.readFileSync(full, "utf8");
  const updated = text.replace(/^status:\s*open$/m, "status: acked");
  fs.writeFileSync(full, updated);
  console.log(`Marcado como lido: ${path.relative(vault, full)}`);
}

function logEntry() {
  ensureDirs();
  const from = requireArg("from");
  const message = requireArg("message");
  const when = nowLocal();
  const file = path.join(logDir, `${when.date}.md`);
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, `# ${when.date}\n\n`);
  }
  const hour = `${when.time.slice(0, 2)}:${when.time.slice(2)}`;
  fs.appendFileSync(file, `- ${hour} - **${from}** - ${message}\n`);
  console.log(`Log atualizado: ${path.relative(vault, file)}`);
}

function status() {
  const board = path.join(hub, "Quadro.md");
  console.log("== Quadro ==");
  console.log(fs.existsSync(board) ? fs.readFileSync(board, "utf8").trim() : "Quadro ausente.");
  console.log("");
  console.log("== Ultimos logs ==");
  if (!fs.existsSync(logDir)) {
    console.log("Sem log.");
    return;
  }
  const logs = fs.readdirSync(logDir).filter((n) => n.endsWith(".md")).sort().slice(-3);
  for (const name of logs) {
    console.log(`-- ${name} --`);
    console.log(fs.readFileSync(path.join(logDir, name), "utf8").trim());
  }
}

const actions = { post, inbox: inboxList, ack, log: logEntry, status };

if (!command || !actions[command]) {
  console.log("Uso: node scripts/hub.mjs <post|inbox|ack|log|status> [--vault <caminho>]");
  console.log("  post   --from <id> [--to <id|all>] --subject <texto> [--body <texto>]");
  console.log("  inbox  [--for <id>] [--all]");
  console.log("  ack    --file <nome-do-arquivo>");
  console.log("  log    --from <id> --message <texto>");
  console.log("  status");
  process.exit(command ? 1 : 0);
}

actions[command]();
