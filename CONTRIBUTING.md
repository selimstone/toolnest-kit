# Contributing

Thanks for considering a contribution to ToolNest Kit.

## Before opening a pull request

1. Search existing issues and pull requests to avoid duplicate work.
2. For larger changes, open an issue first to discuss the intended API.
3. Keep the package framework-agnostic and free of runtime dependencies.
4. Add or update tests for behavior changes.
5. Update API documentation when public behavior changes.

## Local setup

~~~bash
npm install
npm run typecheck
npm test
npm pack --dry-run
~~~

## Code guidelines

- Use TypeScript and preserve strict compiler settings.
- Prefer small, single-purpose functions.
- Validate public inputs and throw clear errors for invalid arguments.
- Avoid hidden I/O, environment access, and global state.
- Do not silently weaken security behavior to make an edge case pass.
- Keep browser-compatible modules free of Node-only imports.

## Pull request checklist

- [ ] Tests pass locally.
- [ ] Type checking passes.
- [ ] Public API changes are documented.
- [ ] No generated dist/ output or secrets are committed.
- [ ] The change has a clear commit message.
