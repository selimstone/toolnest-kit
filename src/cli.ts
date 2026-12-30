#!/usr/bin/env node

import process from "node:process";
import { formatBytes } from "./number.js";
import { slugify } from "./string.js";
import { uuid } from "./uuid.js";

const [command = "help", ...args] = process.argv.slice(2);

function printHelp(): void {
  process.stdout.write([
    "ToolNest Kit CLI",
    "",
    "Usage: toolnest-kit <command> [arguments]",
    "",
    "Commands:",
    "  help                         Show this help",
    "  --version                    Print package version",
    "  doctor                       Check the Node.js runtime",
    "  slugify <text>               Convert text to a URL-friendly slug",
    "  bytes <number>               Format a byte count",
    "  uuid                         Generate a cryptographically secure UUID",
    "  env-check <NAME...>          Show whether variables are set (values are never printed)",
    "",
  ].join("\n"));
}

function main(): void {
  switch (command) {
    case "help":
    case "--help":
    case "-h":
      printHelp();
      break;
    case "--version":
    case "-v":
      process.stdout.write("1.0.0\n");
      break;
    case "doctor": {
      const major = Number(process.versions.node.split(".")[0]);
      process.stdout.write("Node.js " + process.versions.node + "\n");
      process.stdout.write(major >= 20 ? "Runtime supported.\n" : "Node.js 20+ is required.\n");
      if (major < 20) process.exitCode = 1;
      break;
    }
    case "slugify":
      process.stdout.write(slugify(args.join(" ")) + "\n");
      break;
    case "bytes": {
      const value = Number(args[0]);
      if (args.length === 0 || !Number.isFinite(value)) {
        process.stderr.write("Usage: toolnest-kit bytes <number>\n");
        process.exitCode = 1;
        break;
      }
      process.stdout.write(formatBytes(value) + "\n");
      break;
    }
    case "uuid":
      process.stdout.write(uuid() + "\n");
      break;
    case "env-check": {
      if (args.length === 0) {
        process.stderr.write("Usage: toolnest-kit env-check <NAME...>\n");
        process.exitCode = 1;
        break;
      }
      for (const name of args) {
        const validName = /^[A-Za-z_][A-Za-z0-9_]*$/.test(name);
        const present = validName && process.env[name] !== undefined && process.env[name] !== "";
        process.stdout.write(name + ": " + (present ? "set" : "missing") + "\n");
      }
      break;
    }
    default:
      process.stderr.write("Unknown command: " + command + "\n\n");
      printHelp();
      process.exitCode = 1;
  }
}

try {
  main();
} catch (error) {
  process.stderr.write((error instanceof Error ? error.message : String(error)) + "\n");
  process.exitCode = 1;
}
