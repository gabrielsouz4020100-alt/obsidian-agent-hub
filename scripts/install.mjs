#!/usr/bin/env node
// Conecta o cofre Obsidian aos agentes instalados nesta maquina.
// Uso: node scripts/install.mjs [--vault <caminho>] [--dry-run]

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const home = os.homedir();
const stamp = new Date().toISOString().replace(/[:.]/g, "-");

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");
const vaultArgIndex = argv.indexOf("--vault");
const vaultPath = path.resolve(
  vaultArgIndex !== -1 && argv[vaultArgIndex + 1]
    ? argv[vaultArgIndex + 1]
    : path.join(repoRoot, "vault"),
);
const vaultPosix = vaultPath.replaceAll("\\", "/");

const report = [];

function say(message) {
  console.log(message);
}

function ensureDir(dir) {
  if (dryRun) return;
  fs.mkdirSync(dir, { recursive: true });
}

function copyTemplate(source, target) {
  if (!fs.existsSync(source)) return;
  if (dryRun) return;
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.name === "Inbox" || entry.name === "Log") {
      fs.mkdirSync(path.join(target, entry.name), { recursive: true });
      continue;
    }
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) {
      if (!fs.existsSync(to)) copyTemplate(from, to);
    } else if (!fs.existsSync(to)) {
      fs.copyFileSync(from, to);
    }
  }
}

function prepareVault() {
  if (!fs.existsSync(vaultPath)) {
    say(`Criando cofre em ${vaultPath}`);
    copyTemplate(path.join(repoRoot, "vault"), vaultPath);
  }
  ensureDir(path.join(vaultPath, ".obsidian"));
  ensureDir(path.join(vaultPath, "00-Hub", "Inbox"));
  ensureDir(path.join(vaultPath, "00-Hub", "Log"));
  ensureDir(path.join(vaultPath, "Agentes"));
  ensureDir(path.join(vaultPath, "Decisoes"));
  ensureDir(path.join(vaultPath, "Notas"));
  const appJson = path.join(vaultPath, ".obsidian", "app.json");
  if (!dryRun && !fs.existsSync(appJson)) {
    fs.writeFileSync(appJson, JSON.stringify({ alwaysUpdateLinks: true }, null, 2) + "\n");
  }
}

function backup(file) {
  if (dryRun || !fs.existsSync(file)) return;
  const target = `${file}.bak-${stamp}`;
  fs.copyFileSync(file, target);
  say(`  backup: ${target}`);
}

function readJson(file) {
  if (!fs.existsSync(file)) return {};
  const raw = fs.readFileSync(file, "utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function writeJson(file, data) {
  if (dryRun) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}

function mergeJsonServer(file, mutate, label) {
  if (!fs.existsSync(file)) {
    report.push({ agent: label, status: "nao encontrado", file });
    return;
  }
  try {
    const data = readJson(file);
    mutate(data);
    backup(file);
    writeJson(file, data);
    report.push({ agent: label, status: "conectado", file });
  } catch (error) {
    report.push({ agent: label, status: `erro: ${error.message}`, file });
  }
}

const serverName = "obsidian_hub";
const mcpServer = {
  command: "npx",
  args: ["-y", "obsidian-mcp@2", "serve", "--vault", `notes=${vaultPosix}`],
};

function attachJsonMcp(keyPath) {
  return (data) => {
    let cursor = data;
    for (const key of keyPath.slice(0, -1)) {
      if (!cursor[key] || typeof cursor[key] !== "object") cursor[key] = {};
      cursor = cursor[key];
    }
    const last = keyPath[keyPath.length - 1];
    if (!cursor[last] || typeof cursor[last] !== "object") cursor[last] = {};
    cursor[last][serverName] = { ...mcpServer };
  };
}

function attachOpenCode(data) {
  if (!data.mcp || typeof data.mcp !== "object") data.mcp = {};
  if (!data.mcp.servers || typeof data.mcp.servers !== "object") data.mcp.servers = {};
  data.mcp.servers[serverName] = {
    type: "local",
    command: ["npx", "-y", "obsidian-mcp@2", "serve", "--vault", `notes=${vaultPosix}`],
    enabled: true,
  };
}

function attachCodex(file) {
  if (!fs.existsSync(file)) {
    report.push({ agent: "Codex", status: "nao encontrado", file });
    return;
  }
  try {
    const raw = fs.readFileSync(file, "utf8");
    if (raw.includes(`[mcp_servers.${serverName}]`)) {
      report.push({ agent: "Codex", status: "ja configurado", file });
      return;
    }
    const block = [
      "",
      `[mcp_servers.${serverName}]`,
      'command = "npx"',
      `args = ["-y", "obsidian-mcp@2", "serve", "--vault", "notes=${vaultPosix}"]`,
      "",
    ].join("\n");
    backup(file);
    if (!dryRun) fs.appendFileSync(file, raw.endsWith("\n") ? block : "\n" + block);
    report.push({ agent: "Codex", status: "conectado", file });
  } catch (error) {
    report.push({ agent: "Codex", status: `erro: ${error.message}`, file });
  }
}

say("");
say("Obsidian Agent Hub - instalacao");
say(`Cofre: ${vaultPath}`);
if (dryRun) say("Modo simulacao: nada sera gravado.");
say("");

prepareVault();

mergeJsonServer(
  path.join(home, ".claude.json"),
  attachJsonMcp(["mcpServers"]),
  "Claude Code",
);

mergeJsonServer(
  path.join(home, ".config", "opencode", "opencode.json"),
  attachOpenCode,
  "OpenCode",
);

mergeJsonServer(
  path.join(home, ".gemini", "settings.json"),
  attachJsonMcp(["mcpServers"]),
  "Gemini CLI",
);

if (fs.existsSync(path.join(home, ".cursor"))) {
  mergeJsonServer(
    path.join(home, ".cursor", "mcp.json"),
    attachJsonMcp(["mcpServers"]),
    "Cursor",
  );
} else {
  report.push({ agent: "Cursor", status: "nao encontrado", file: "~/.cursor" });
}

attachCodex(path.join(home, ".codex", "config.toml"));

const mark = { conectado: "[ok]", "ja configurado": "[ok]", "nao encontrado": "[--]" };
say("Agentes:");
for (const item of report) {
  const label = mark[item.status] ?? "[!!]";
  say(`  ${label} ${item.agent}: ${item.status}`);
}
say("");
say("Cofre pronto. Pastas: 00-Hub, Agentes, Decisoes, Notas.");
say("Teste com: node scripts/lint.mjs");
if (!dryRun) {
  say("");
  say("Reinicie os agentes para eles carregarem o servidor MCP.");
}
