# ToolNest Kit

**A lightweight, dependency-free TypeScript utility toolkit for Node.js and Next.js.**

ToolNest Kit brings common application helpers into one small, strictly typed package. It includes utilities for arrays, async control flow, dates, numbers, objects, strings, validation, URLs, and safe result handling — plus an optional CLI and a container image for quick use.

[![CI](https://github.com/selimstone/toolnest-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/selimstone/toolnest-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)

## Highlights

- **Zero runtime dependencies** — no external packages are required by the library.
- **TypeScript-first** — strict types and generated declaration files.
- **Node.js and Next.js friendly** — framework-agnostic helpers with no Node-only imports in the library entry point.
- **Tree-shakeable ESM** — import only the functions you use.
- **Useful building blocks** — string, object, array, date, number, URL, validation, async, UUID, and Result helpers.
- **Optional CLI** — `toolnest-kit` commands for common developer tasks.
- **Container-ready** — Dockerfile and GitHub Actions workflow publish `ghcr.io/selimstone/toolnest-kit`.

## Requirements

- Node.js 20 or newer
- npm, pnpm, yarn, or bun

## Installation

Install from npm:

```bash
npm install toolnest-kit
```

Or use another package manager:

```bash
pnpm add toolnest-kit
yarn add toolnest-kit
bun add toolnest-kit
```

> The source repository is the canonical implementation. Publish a release to npm before expecting the install command to resolve to a stable public release.

## Quick start

```ts
import {
  chunk,
  formatBytes,
  isEmail,
  retry,
  slugify,
} from "toolnest-kit";

const name = slugify("ToolNest Kit — Developer Utilities");
// "toolnest-kit-developer-utilities"

const pages = chunk([1, 2, 3, 4, 5], 2);
// [[1, 2], [3, 4], [5]]

const size = formatBytes(1536);
// "1.5 KB"

if (isEmail("hello@example.com")) {
  console.log("Valid email address");
}

const data = await retry(
  async () => {
    const response = await fetch("https://example.com/api/status");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  },
  { attempts: 3, delayMs: 250 },
);
```

## Next.js example

ToolNest Kit has no dependency on Next.js internals. Import its pure helpers from Server Components, Route Handlers, Server Actions, or Client Components as appropriate.

```tsx
import { slugify, truncate } from "toolnest-kit";

export function ProjectHeading({ title }: { title: string }) {
  return (
    <section>
      <h1>{title}</h1>
      <p>{truncate(slugify(title), 48)}</p>
    </section>
  );
}
```

Do not expose secrets by passing private server-side data to Client Components. The library does not read environment variables or access application state automatically.

## CLI

The package also installs a small executable named `toolnest-kit`.

```bash
npx toolnest-kit --help
npx toolnest-kit --version
npx toolnest-kit doctor
npx toolnest-kit slugify "Hello ToolNest Kit"
npx toolnest-kit bytes 1048576
npx toolnest-kit uuid
npx toolnest-kit env-check DATABASE_URL NEXT_PUBLIC_APP_URL
```

`env-check` reports whether named variables are set; it never prints their values.

## Container image

The repository includes a Dockerfile and a GitHub Actions workflow that builds and publishes the CLI image to GitHub Container Registry.

```bash
docker pull ghcr.io/selimstone/toolnest-kit:latest
docker run --rm ghcr.io/selimstone/toolnest-kit:latest help
docker run --rm ghcr.io/selimstone/toolnest-kit:latest slugify "Ship better tools"
```

The image is published automatically after a successful push to `main` or a version-tag push (for example, `v0.1.0`). The first image will exist after the first successful **Publish container image** workflow run. The package visibility on GitHub may need to be set to Public in the package settings.

Run the same CLI locally with Docker Compose:

```bash
docker compose run --rm toolnest-kit help
docker compose run --rm toolnest-kit slugify "Hello from Docker"
```

## Available modules

| Module | What it provides |
| --- | --- |
| `array` | Chunking, uniqueness, grouping, compaction, and partitioning |
| `async` | Abort-aware sleep, retries, and promise timeouts |
| `date` | Date formatting, relative time, day boundaries, and date arithmetic |
| `number` | Clamping, rounding, number formatting, and byte formatting |
| `object` | Safe object checks, pick/omit, path lookup, and deep merge |
| `string` | Slugification, case conversion, truncation, and HTML text helpers |
| `validation` | Common type, email, URL, UUID, and emptiness checks |
| `url` | URL construction and external URL checks |
| `uuid` | Secure UUID generation using the platform crypto API |
| `result` | A small discriminated `Result<T, E>` type and helpers |

See [docs/API.md](docs/API.md) for the API reference and [examples/](examples/) for runnable examples.

## Development

Clone the repository and install development dependencies:

```bash
git clone https://github.com/selimstone/toolnest-kit.git
cd toolnest-kit
npm install
```

Run the checks:

```bash
npm run typecheck
npm test
npm run build
npm pack --dry-run
```

Build output is written to `dist/`. It is generated and should not be committed.

## Project structure

```text
toolnest-kit/
├── .github/workflows/    # CI and GHCR publishing
├── cli/                  # Optional command-line interface
├── docs/                 # API reference
├── examples/             # Node.js and Next.js examples
├── src/                  # TypeScript library source
├── tests/                # Node's built-in test runner
├── Dockerfile
├── compose.yaml
├── package.json
└── tsconfig.json
```

## Security

- UUID generation uses the platform's cryptographic random API; it fails rather than silently falling back to `Math.random()`.
- `env-check` prints variable names and set/missing status only, never values.
- Object merge and path helpers reject prototype-related keys.
- `stripHtml` is a text extraction helper, **not** an HTML sanitizer. Do not use it as an XSS security boundary.
- Do not commit credentials, access tokens, private keys, or local `.env` files.

Report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before making a change.

## License

MIT © 2026 Selim Stone. See [LICENSE](LICENSE).
