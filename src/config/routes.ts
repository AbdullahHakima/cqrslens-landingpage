import { BRAND } from './brand';

export interface RouteMeta {
  path: string;
  label: string;
  title: string;
  description: string;
  showInHeader?: boolean;
}

export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Noctua — Map your .NET architecture',
    description:
      'Trace .NET project dependencies, CQRS handlers and EF Core relationships from C# source. Generate local reports without building or restoring your solution.',
  },
  {
    path: '/quickstart',
    label: 'Quickstart',
    title: `Quickstart — ${BRAND.name} (.NET CLI & MCP Setup)`,
    description:
      'Install the Noctua CLI from NuGet, generate a local report, connect an MCP client or check a pull request.',
  },
  {
    path: '/features',
    label: 'Features',
    title: `Features & Comparison — ${BRAND.name}`,
    description:
      'Compare the text and Roslyn scanners, inspect project and data models, and explore supported report formats.',
    showInHeader: true,
  },
  {
    path: '/use-cases',
    label: 'Use Cases',
    title: `Use Cases — ${BRAND.name} Architecture Workflows`,
    description:
      'Explore an unfamiliar .NET solution, check a pull request, trace an entity change or connect a coding agent.',
    showInHeader: true,
  },
  {
    path: '/docs',
    label: 'Docs',
    title: `Documentation & CLI Reference — ${BRAND.name}`,
    description:
      'Look up cqrslens options, configuration files, report formats, analysis modes and CI exit codes for Noctua.',
    showInHeader: true,
  },
  {
    path: '/rules',
    label: 'Rules',
    title: `Static Architecture Rules Catalog — ${BRAND.name}`,
    description:
      'Look up architecture rules, default severities, configuration options and C# examples for the Noctua source build.',
    showInHeader: true,
  },
  {
    path: '/integrations',
    label: 'Integrations',
    title: `MCP Agents & CI/CD Integrations — ${BRAND.name}`,
    description:
      'Connect an editor to the read-only MCP server or run architecture checks in GitHub Actions, Azure DevOps or GitLab CI.',
    showInHeader: true,
  },
  {
    path: '/examples',
    label: 'Examples',
    title: `Sample Architecture Reports — ${BRAND.name}`,
    description:
      'Explore reports from four open-source .NET projects. Inspect dependencies, handlers, validators and architecture checks.',
    showInHeader: true,
  },
  {
    path: '/changelog',
    label: 'Changelog',
    title: `Changelog — ${BRAND.name} (${BRAND.nugetPackage} Releases)`,
    description:
      `Chronological release notes across ${BRAND.name} (${BRAND.nugetPackage}) CLI engines, static architecture checks, offline SVG reports, SARIF baselines, and Model Context Protocol tools.`,
    showInHeader: true,
  },
  {
    path: '/roadmap',
    label: 'Roadmap',
    title: `Roadmap — ${BRAND.name} Architecture Direction`,
    description:
      'See what shipped on NuGet, what is available in the source build and which ideas are still under consideration.',
    showInHeader: true,
  },
] as const;

export const DOC_SECTION_ROUTES: ReadonlyArray<{
  slug: string;
  title: string;
  description: string;
}> = [
  {
    slug: 'overview',
    title: `Overview & Concepts — ${BRAND.name} Docs`,
    description:
      'How static compiler-free .NET cartography works across Layered, Minimal API, MVC, gRPC, Blazor, Workers, Clean Architecture, CQRS vertical slices, and universal data stores.',
  },
  {
    slug: 'installation',
    title: `Installation & Requirements — ${BRAND.name} Docs`,
    description:
      `Install ${BRAND.name} (${BRAND.nugetPackage}) globally or as a local .NET 8+ tool manifest (.config/dotnet-tools.json) for reproducible team and CI builds.`,
  },
  {
    slug: 'cli-reference',
    title: `CLI Flags & Arguments — ${BRAND.name} Docs`,
    description:
      'Complete reference for cqrslens command-line options: --format, --render, --view, --focus, --exclude-tests, --slice, --proposal, --impact, --draft-slice, --slice-design, --tdd-check, --analysis, --export-svg, --export-mermaid, --strict, --diff, --baseline, --ascii, and --mcp.',
  },
  {
    slug: 'configuration',
    title: `.cqrslens.json Configuration — ${BRAND.name} Docs`,
    description:
      'Configure rule severities (12 static rules), custom CQRS marker interfaces, excluded project globs, and layer overrides in .cqrslens.json.',
  },
  {
    slug: 'output-formats',
    title: `Output Formats & Schemas — ${BRAND.name} Docs`,
    description:
      'Detailed specification for ARCHITECTURE.md (System Landscape, Direct Flows & Operation Sequences, CQRS & ER diagrams), zero-JS or interactive ARCHITECTURE.html, ARCHITECTURE.json (with systemEntrypoints, integrationFlows, dataStores), standalone SVG/Mermaid exports, agent DNA, and SARIF 2.1.0.',
  },
  {
    slug: 'analysis-engines',
    title: `Text vs. Roslyn Scanners — ${BRAND.name} Docs`,
    description:
      'Architectural comparison between the default ultra-fast text scanner (--analysis text) and no-build Roslyn syntax/symbol scanner (--analysis roslyn).',
  },
  {
    slug: 'exit-codes',
    title: `Exit Codes & Baselines — ${BRAND.name} Docs`,
    description:
      'Deterministic CLI exit codes (0–5), line-number-independent baseline matching, and CI failure semantics.',
  },
  {
    slug: 'troubleshooting',
    title: `Troubleshooting & FAQ — ${BRAND.name} Docs`,
    description:
      'Resolving custom mediator wrapper types, ambiguous project names, monorepo path scoping, and MCP stdio path issues.',
  },
];

export function resolveRouteMeta(pathname: string): {
  title: string;
  description: string;
  canonicalPath: string;
} {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (normalized.startsWith('/docs/')) {
    const slug = normalized.slice('/docs/'.length);
    const docMatch = DOC_SECTION_ROUTES.find((d) => d.slug === slug);
    if (docMatch) {
      return {
        title: docMatch.title,
        description: docMatch.description,
        canonicalPath: `/docs/${docMatch.slug}`,
      };
    }
  }

  const exact = ROUTES.find((r) => r.path === normalized);
  if (exact) {
    return {
      title: exact.title,
      description: exact.description,
      canonicalPath: exact.path,
    };
  }

  return {
    title: `Page Not Found — ${BRAND.name}`,
    description: BRAND.heroSummary,
    canonicalPath: normalized || '/',
  };
}
