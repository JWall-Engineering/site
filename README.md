[![JWall Engineering](https://raw.githubusercontent.com/JWall-Engineering/jwall-engineering-branding/main/assets/banner/jwall-engineering-readme-banner.png)](https://github.com/JWall-Engineering)

# site

[![GitHub release](https://img.shields.io/github/v/release/JWall-Engineering/site?label=release)](https://github.com/JWall-Engineering/site/releases/latest)
[![CI](https://github.com/JWall-Engineering/site/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/JWall-Engineering/site/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/JWall-Engineering/site/blob/main/LICENSE)

The website of JWall Engineering LLC, at **<https://jwall.engineering>**. It is
Jimmy Wallace's home on the web, as the company's single member and its
engineer: the full project history, the work experience, and soon a resume and
cover letter. It is written for employers and for clients of the company's
software consulting. It is part of [JWall Engineering](https://github.com/JWall-Engineering)
and runs on [Jaws](https://github.com/Jaws-Platform/jaws).

## How it works

A static [Astro](https://astro.build) site (TypeScript, React islands, Tailwind
CSS) served from S3 and CloudFront. Its infrastructure is [`jaws.yaml`](jaws.yaml),
planned on every pull request and applied on every release by the workflows of
JWall Engineering's [platform](https://github.com/JWall-Engineering/platform).

- **Pull requests** are squash-merged as one-line conventional commits, and each
  one gets a live preview at `https://pr-<n>.preview.jwall.engineering/`.
- **Releases** are made by merging the Release Please pull request, which tags
  the version and deploys it. The footer shows the deployed version.

Most content lives in [`src/data/resume.tsx`](src/data/resume.tsx), and the
site settings in [`src/data/config.ts`](src/data/config.ts).

### Social previews

The homepage uses the company name and description in `src/data/config.ts`.
Open Graph and Twitter cards load the [official social preview](https://github.com/JWall-Engineering/jwall-engineering-branding/blob/main/assets/social/jwall-engineering-social-preview.png)
directly from the branding repository. For a logo change, regenerate the PNG
there and merge it to `main` at the same path. Sharing apps pick up the new
artwork when their caches refresh, without a site release. For a company name
or description change, update the site settings and release the site.
Blog posts can supply their own preview through the `image` frontmatter field.

## Local development

```bash
nvm use && corepack enable
pnpm install   # also installs the git hooks
pnpm dev       # http://localhost:4321
```

`pnpm build`, `pnpm check`, `pnpm lint` and `pnpm test` are what CI runs. See
[CONTRIBUTING.md](CONTRIBUTING.md) for the conventions and
[docs/repo-setup.md](docs/repo-setup.md) for the repository's one-time setup.

## License

[MIT](LICENSE) © 2026 JWall Engineering LLC. The site began as the
[Starfolio](https://github.com/webrating/starfolio) template, a port of
[dillionverma/portfolio](https://github.com/dillionverma/portfolio); their
notices are in [NOTICE](NOTICE).
