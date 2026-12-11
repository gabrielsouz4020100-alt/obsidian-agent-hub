#!/usr/bin/env pwsh
# Atalho para o instalador. Uso: ./scripts/install.ps1 -Vault "C:/caminho"
param(
  [string]$Vault = "",
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$args = @((Join-Path $root "scripts\install.mjs"))
if ($Vault) { $args += @("--vault", $Vault) }
if ($DryRun) { $args += "--dry-run" }

node @args
