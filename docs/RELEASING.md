# Releasing ToolNest Kit

This repository has separate workflows for npm releases and the GitHub Container Registry image.

## Before the first automated release

### npm Trusted Publishing

1. Open the ToolNest Kit package settings on npmjs.com.
2. Add a Trusted Publisher using GitHub Actions.
3. Set the GitHub owner to selimstone and the repository to toolnest-kit.
4. Set the workflow file to .github/workflows/publish-npm.yml.
5. Save the configuration and verify that the package is eligible for provenance publishing.

The npm publishing workflow uses GitHub's OIDC identity. It does not need a long-lived npm automation token. The workflow installs the current npm CLI before publishing because OIDC Trusted Publishing requires a supported npm version.

### GitHub Container Registry

The container workflow publishes ghcr.io/selimstone/toolnest-kit after pushes to main and version tags. Its GitHub Actions token needs packages:write permission. The first successful publish creates the package if it does not already exist.

If the image package was created separately, open the package page in GitHub Packages, choose Package settings, then Manage Actions access. Add selimstone/toolnest-kit and grant Write access. Linking the repository and granting Actions access are separate settings. The workflow already declares packages:write, but GHCR rejects pushes until the package explicitly allows this repository. Set package visibility to Public if you want unauthenticated users to pull the image.

## Creating a release

1. Update the version in package.json.
2. Add release notes to CHANGELOG.md.
3. Run npm install, npm run typecheck, npm test, and npm pack --dry-run.
4. Commit and push the version change to main.
5. Create and push a matching tag. For version 1.0.1, use v1.0.1.
6. Check both Publish npm package and Publish container image in the Actions tab.

The npm workflow verifies that the pushed tag matches package.json before publishing. Do not attempt to publish an npm version that has already been published; npm versions are immutable.

## Manual verification

~~~bash
npm install
npm run typecheck
npm test
npm pack --dry-run
docker compose build
docker compose run --rm toolnest-kit help
~~~
