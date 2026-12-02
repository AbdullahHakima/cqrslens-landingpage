/**
 * Centralized brand identity & technical coordinates configuration.
 *
 * Official Name: Noctua (Athene noctua — Little Owl).
 * Codename / Repo / Package / CLI: `cqrslens` / `CqrsLens` (`github.com/AbdullahHakima/cqrslens`).
 * Kept stable across NuGet (`CqrsLens`), the CLI binary (`cqrslens`), and GitHub Actions.
 */
export const BRAND = {
  /** Official product & tool name */
  name: 'Noctua',
  codename: 'cqrslens',

  /** Two-line stepped-pixel display headline in the hero */
  heroLines: ['NOCTUA', 'CODE MAP'] as const,

  /** Concise hero value proposition */
  heroSummary:
    'Maps any .NET codebase without building it — layers, entrypoints, data stores, CQRS slices, and architecture checks.',

  /** Concise footer architectural tagline */
  footerTagline: 'See the architecture behind your .NET code.',

  /** Footer origin, tying the tool to its home */
  footerOrigin: 'Egypt',
  footerCoordinates: 'Cairo · 30.0444° N / 31.2357° E',

  /** Active CLI & package coordinates from github.com/AbdullahHakima/cqrslens */
  cliBinary: 'cqrslens',
  nugetPackage: 'CqrsLens',
  version: '1.1.0',
  installCommand: 'dotnet tool install -g CqrsLens',

  /** External & canonical links */
  siteUrl: 'https://noctua-map.pages.dev',
  githubUrl: 'https://github.com/AbdullahHakima/cqrslens',
  githubDisplay: 'github.com/AbdullahHakima/cqrslens',
  githubReadmeUrl: 'https://github.com/AbdullahHakima/cqrslens#readme',
  githubReleasesUrl: 'https://github.com/AbdullahHakima/cqrslens/releases',
  githubIssuesUrl: 'https://github.com/AbdullahHakima/cqrslens/issues',
  githubNewIssueUrl: 'https://github.com/AbdullahHakima/cqrslens/issues/new',
  githubLicenseUrl: 'https://github.com/AbdullahHakima/cqrslens/blob/main/LICENSE',
  nugetUrl: 'https://www.nuget.org/packages/CqrsLens',
  nugetDisplay: 'nuget.org/packages/CqrsLens',
  authorName: 'Abdullah Hakim',
  authorUrl: 'https://github.com/AbdullahHakima',
  license: 'MIT',
  year: 2026,
} as const;
