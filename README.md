# ToolNest Kit

A small, TypeScript-first utility toolkit for Node.js and Next.js projects.

ToolNest Kit collects reusable helpers for arrays, async control flow, dates, numbers, objects, strings, validation, URLs, UUIDs, and typed result handling. It is framework-agnostic, has no runtime dependencies, and ships ESM JavaScript with TypeScript declarations.

[![CI](https://github.com/selimstone/toolnest-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/selimstone/toolnest-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="ToolNest Kit architecture diagram" width="100%" />
</p>

[View the architecture diagram](docs/architecture.svg).

The package exposes pure TypeScript utility modules through its ESM entrypoints; the CLI reuses these helpers, with tests and docs maintained separately.

## Features

- Zero runtime dependencies.
- ESM-first package with generated TypeScript declarations.
- Strictly typed utility functions.
- Node.js 20+ support.
- Root and subpath exports for tree-shaking.
- Small command-line interface for common tasks.
- Container image published to GitHub Container Registry.
- MIT licensed.

## Installation

~~~bash
npm install toolnest-kit
~~~

## Quick start

~~~ts
import { chunk, formatBytes, isEmail, retry, slugify } from "toolnest-kit";

const name = slugify("ToolNest Kit — Developer Utilities");
const pages = chunk([1, 2, 3, 4, 5], 2);
const size = formatBytes(1536);
const valid = isEmail("hello@example.com");

const data = await retry(
  async () => {
    const response = await fetch("https://example.com/api/status");
    if (!response.ok) throw new Error("Request failed: " + response.status);
    return response.json();
  },
  { attempts: 3, delayMs: 250 },
);
~~~

## Next.js

ToolNest Kit does not depend on Next.js internals. Use its pure helpers in Server Components, Route Handlers, Server Actions, or Client Components. The package does not access environment variables, cookies, databases, or application state automatically. Keep secrets on the server and do not pass them to Client Components.

## Modules

| Module | Purpose |
| --- | --- |
| array | Chunk, deduplicate, compact, and group arrays |
| async | Abort-aware delay, retry, and timeout helpers |
| date | Date formatting, relative time, and date arithmetic |
| number | Clamp, round, format numbers, and format byte sizes |
| object | Plain-object checks, pick, omit, safe path lookup, and deep merge |
| string | Slugify, case conversion, truncation, and HTML-to-text extraction |
| validation | Email, URL, UUID, type, and empty-value checks |
| url | URL construction and external URL checks |
| uuid | Cryptographically secure UUID generation |
| result | Discriminated Result values for explicit success/error handling |

Import from the package root or use a subpath:

~~~ts
import { chunk } from "toolnest-kit/array";
import { retry } from "toolnest-kit/async";
~~~

See [docs/API.md](docs/API.md) for the API reference and [docs/RELEASING.md](docs/RELEASING.md) for release setup.

## CLI

~~~bash
npx toolnest-kit --help
npx toolnest-kit --version
npx toolnest-kit doctor
npx toolnest-kit slugify "Hello ToolNest Kit"
npx toolnest-kit bytes 1048576
npx toolnest-kit uuid
npx toolnest-kit env-check DATABASE_URL NEXT_PUBLIC_APP_URL
~~~

The env-check command prints only whether each requested variable is set. It never prints variable values.

## Container image

~~~bash
docker pull ghcr.io/selimstone/toolnest-kit:latest
docker run --rm ghcr.io/selimstone/toolnest-kit:latest help
docker run --rm ghcr.io/selimstone/toolnest-kit:latest slugify "Ship better tools"
~~~

A successful push to main or a version tag triggers the image workflow. The first image is available after the first successful workflow run. In the container package settings, open Manage Actions access and grant the selimstone/toolnest-kit repository Write access. The workflow already requests packages:write; the package-level access grant is also required.

To build locally:

~~~bash
docker compose build
docker compose run --rm toolnest-kit help
~~~

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- Docker (optional, only for the container image)

## Development

~~~bash
git clone https://github.com/selimstone/toolnest-kit.git
cd toolnest-kit
npm install
npm run typecheck
npm test
npm pack --dry-run
~~~

TypeScript source lives in src/. Build output is generated in dist/; it is included in the npm package but should not be committed to this repository.

## Project structure

~~~text
toolnest-kit/
├── .github/workflows/       CI, npm release, and GHCR publishing
├── docs/                    API documentation
├── src/                     TypeScript source
├── tests/                   Node.js test suite
├── Dockerfile               CLI container image
├── compose.yaml             Local container workflow
├── package.json
└── tsconfig.json
~~~

## Security notes

- UUID generation uses the platform cryptographic API and does not fall back to Math.random().
- Environment checks never print secret values.
- Object path and merge helpers reject prototype-pollution keys.
- stripHtml is a text-extraction helper, not an HTML sanitizer or an XSS security boundary.
- Never commit credentials, tokens, private keys, or local environment files.

Please report vulnerabilities privately using [SECURITY.md](SECURITY.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT © 2026 Selim Stone. See [LICENSE](LICENSE).
