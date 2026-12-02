/**
 * Editable Changelog Ledger for Noctua / CqrsLens CLI.
 *
 * Grounded in the tagged CqrsLens v1.1.0 CHANGELOG and its historical releases.
 * Update release dates or historical version groupings below to match exact GitHub tags.
 */

export type ChangeCategory = 'Engine' | 'Rules' | 'MCP' | 'Outputs' | 'CI';

export interface ChangelogItem {
  tag: 'ADDED' | 'IMPROVED' | 'FIXED';
  category: ChangeCategory;
  text: string;
}

export interface ReleaseEntry {
  version: string;
  /** Editable label or ISO date string — marked clearly when milestone-based */
  dateLabel: string;
  isLatest?: boolean;
  headline: string;
  summary: string;
  changes: readonly ChangelogItem[];
}

export const CHANGELOG_RELEASES: readonly ReleaseEntry[] = [
  {
    version: 'Unreleased (main)',
    dateLabel: 'Next Release',
    headline: 'Universal .NET Architectures, Modeling & Impact Engine, and Closed-Loop TDD',
    summary:
      'Expands Noctua (cqrslens) beyond MediatR to any .NET codebase — detecting architecture styles, system entrypoints, cross-service flows, and 10+ data stores while adding pre-implementation proposals, impact traces, closed-loop TRX TDD checks, and 14 MCP tools.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Automatic `architectureStyles` detection, `SystemEntrypoints` (Minimal APIs, MVC with `[Area]`/`[ActionName]`, gRPC, Blazor, Razor Pages, Workers, Message Consumers), cross-service `IntegrationFlows`, C4 `SystemLandscape`, `--view overview`, `--focus`, `--exclude-tests`, and `get_system_overview` MCP tool.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Universal non-EF `DataStores` discovery (`EF Core`, `EF6`, `Linq2Db`, `Dapper`, `MongoDB`, `NHibernate`, `ADO.NET`, `Redis`, `Cosmos DB`, `Marten`/`RavenDB`), `Direct Flows`, and zero-Mediator `Operation Sequences` (`--render interactive` and zero-JS CSP `--render svg`).',
      },
      {
        tag: 'ADDED',
        category: 'Rules',
        text: '12th architecture rule `CircularServiceDependency` detecting unambiguous constructor-injected DI cycles across production services (`0` false positives across the 10-repo OSS gauntlet).',
      },
      {
        tag: 'ADDED',
        category: 'MCP',
        text: 'Pre-implementation modeling & closed-loop TDD engine (`--proposal`, `--impact` / `--impact-kind`, `--draft-slice`, `--slice-design`, `--tdd-check --test-results`) exposing 14 read-only MCP tools, 3 hardened workflow prompts, and `McpPathGuard` (`--allow-root`) / `SafeXmlLoader` security.',
      },
    ],
  },
  {
    version: '1.1.0',
    dateLabel: '2026-11-13',
    isLatest: true,
    headline: 'DI-Resolved DbContext Edges, Direct Service Calls & Faster Resolve Phases',
    summary:
      'Resolves handlers injecting DbContext abstractions through DI to their concrete DbContext, tracks direct method calls on injected services across diagrams, JSON, and MCP, and speeds up Resolve phases with byte-identical reports.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Handlers depending on a `DbContext` abstraction (such as `IDbContext`) resolve through DI registrations to the concrete `DbContext`, emitting `resolvedEdges` in JSON and drawing the handler → DbContext hop in flow diagrams, per-request sequences, and MCP `trace_request_impact`.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Direct service calls made by handlers on injected members (`repository.Add(...)`, `eventService.Publish(...)`) are extracted and resolved through DI registrations, appearing in JSON (`serviceCallEdges`), flow and sequence diagrams, and MCP `trace_request_impact`. Unresolvable calls are reported as unresolved rather than guessed.',
      },
      {
        tag: 'IMPROVED',
        category: 'Engine',
        text: 'Service-resolution and service-call analysis share a single type hierarchy and memoize type-name resolution, cutting Resolve phase time roughly by a third on the largest benchmark codebase with byte-identical output.',
      },
    ],
  },
  {
    version: '1.0.0',
    dateLabel: '2026-11-07',
    headline: 'Per-Request Sequence Diagrams, Verification MCP Tools & Noctua Console Identity',
    summary:
      'Introduces per-request sequence diagrams, read-only MCP claim verification and architecture-diff tools, standalone Mermaid export, complete design-doc report sections, and the lapis Noctua console identity with ASCII mode.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Per-request sequence diagrams in Markdown and HTML reports (endpoint → mediator → pipeline behaviors in registered order → handler → DbContext → published notifications), each captioned with what it is built from.',
      },
      {
        tag: 'ADDED',
        category: 'MCP',
        text: 'Expanded read-only MCP suite with `verify_claim` (`supported`, `not supported`, or `not determinable` with evidence), `trace_request_impact`, `diff_architecture`, `trace_slice` (`format: "json"`), and `check_architecture` filtering and `groupBy: "project"`.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Standalone Mermaid export (`--export-mermaid <directory>`) writes every report diagram as a `.mmd` file, and `--export-svg` now includes `sequence-<Request>.svg` per handled request.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: '`--ascii` / `--unicode` flags (or `CQRSLENS_ASCII=1`) switch terminal box-drawing and bars to single-width ASCII for CJK terminal fonts; `--help` honors surrounding display flags and groups options by category.',
      },
      {
        tag: 'IMPROVED',
        category: 'Outputs',
        text: 'Console identity rebuilt with the Noctua owl lockup, stepped-pixel wordmark, single-column lapis summary card, light-terminal `COLORFGBG` adaptation, and full report sections (Configuration & Conventions, Validation Coverage, API Endpoints, Data Model, and Findings clustering).',
      },
    ],
  },
  {
    version: '0.9.0',
    dateLabel: '2026-11-02',
    headline: 'Flow Diagrams, Behavior Chains & Standalone SVG Export',
    summary:
      'The reporting release: flow and behavior-chain diagrams now visualize dispatch data the scanner already collected, CQRS maps can be split by feature or project, and every diagram can be exported as its own SVG. JSON output is unchanged from 0.8.0.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Endpoint → request → handler → DbContext flow diagrams in Markdown and HTML, rendered as Mermaid or inline SVG. Unresolved dispatches are counted in the caption, never drawn as guessed edges.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Pipeline behavior-chain visual showing the behaviors around a request in the order they were found in source.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'CQRS map splitting via `--cqrs-map-split count|feature|unsplit` or the `cqrsMapSplit` config key. The flag overrides the config file; unknown values fail with an error.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Standalone SVG export with `--export-svg <directory>`: one complete .svg per diagram, additive to the primary report, with no PNG output.',
      },
      {
        tag: 'IMPROVED',
        category: 'Outputs',
        text: 'Report diagrams now carry captions explaining what to look at, and labels use full request and handler names instead of shortened forms.',
      },
    ],
  },
  {
    version: '0.8.0',
    dateLabel: '2026-10-31',
    headline: 'MCP Server, Reachability Checks & Deep Vertical-Slice Tracing',
    summary:
      'First NuGet release since 0.6.0, including the 0.7.0 diff work. Adds a live Model Context Protocol server, dispatch call-site tracking, notifications, reachability checks, deep slice tracing, and a token-packed agent report.',
    changes: [
      {
        tag: 'ADDED',
        category: 'MCP',
        text: 'Built-in MCP server (`cqrslens <path> --mcp`) speaking JSON-RPC 2.0 over stdio with `get_architecture_dna`, `trace_slice`, `trace_entity_impact`, and `check_architecture`.',
      },
      {
        tag: 'ADDED',
        category: 'Rules',
        text: '`UnreachableRequest` and `UnpublishedNotification` warning checks backed by production `Send()` and `Publish()` call-site tracking. Test-project dispatches do not count as reachable.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Deep vertical-slice tracing across controllers, minimal APIs, and FastEndpoints, plus token-packed `--format agent` output for LLM context windows.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Notification and domain-event discovery with fan-out diagrams, expanded rules, and an interactive HTML CQRS explorer with per-request inspector cards.',
      },
      {
        tag: 'IMPROVED',
        category: 'Engine',
        text: 'Added per-phase profiling and shared source workspaces, reduced synthetic-scan memory and time through source masking and prechecks, and hardened long-line handling.',
      },
      {
        tag: 'FIXED',
        category: 'Rules',
        text: 'Open-generic request wrappers no longer produce false MultipleHandlers errors, OrphanValidator no longer fires without a CQRS request model, and guessed layer models now produce warnings instead of errors.',
      },
    ],
  },
  {
    version: '0.7.0',
    dateLabel: '2026-10-25',
    headline: 'Architecture Diffing, Sticky PR Diffs & Mediator/Wolverine Conventions',
    summary:
      'Adds report-to-report architecture diffing, a GitHub Action that posts a sticky pull-request comment, and automatic conventions for martinothamar/Mediator and Wolverine.',
    changes: [
      {
        tag: 'ADDED',
        category: 'CI',
        text: 'Architecture diffing via `--diff <PATH_OR_JSON>` and `--diff-output`, tracking project, request, handler, validator, behavior, DbContext, and finding changes.',
      },
      {
        tag: 'ADDED',
        category: 'CI',
        text: 'GitHub Action pull-request comments with `comment-pr`, `diff-base`, `diff-output`, and `github-token` inputs, plus automatic base-branch worktree comparison.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Automatic martinothamar/Mediator conventions for `ICommand`, `IQuery`, `IStream*` requests and their handlers, without custom markers.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Wolverine conventions for `*Handler` and `*Consumer` classes with `Handle`, `HandleAsync`, `Consume`, or `ConsumeAsync` methods.',
      },
      {
        tag: 'IMPROVED',
        category: 'Outputs',
        text: 'Detected conventions are listed in the Markdown report header and the JSON `conventions` field.',
      },
    ],
  },
  {
    version: '0.6.0',
    dateLabel: '2026-10-25',
    headline: 'EF Core ER Diagrams, Pre-rendered SVG & Deterministic JSON',
    summary:
      'Adds first-class EF Core entity-relationship modeling, zero-JavaScript inline SVG reports, schema-versioned JSON output, and console artwork with watermarks.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'EF Core `DbContext` ER diagrams derived from `DbSet<T>` roots, navigation properties, data annotations, and Fluent API configuration.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Pre-rendered SVG diagrams with `--render svg` for offline HTML reports with no browser-side Mermaid dependency.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Schema-versioned `--format json` output covering projects, requests, handlers, validators, behaviors, DbContexts, findings, and diagnostics.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Console ASCII artwork, TrueColor gradients, progress, and custom watermarks for terminal, Markdown, HTML, and JSON output.',
      },
      {
        tag: 'IMPROVED',
        category: 'Engine',
        text: 'Expanded MSBuild `<Using>` evaluation, per-project global using scopes, and Roslyn base-class/generic-response propagation.',
      },
    ],
  },
  {
    version: '0.5.1',
    dateLabel: '2026-10-23',
    headline: 'Primary-Constructor DbContext Detection & Mermaid Hardening',
    summary:
      'A correctness patch: text mode now detects DbContext classes declared with a primary constructor, and Mermaid reports are hardened for GitHub rendering.',
    changes: [
      {
        tag: 'FIXED',
        category: 'Engine',
        text: 'Text mode missed DbContext classes declared with a primary constructor (e.g. `class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext`). These contexts and their DbSet properties are now detected, matching the Roslyn backend.',
      },
      {
        tag: 'IMPROVED',
        category: 'Outputs',
        text: 'Mermaid reports hardened for GitHub rendering: role-prefixed ASCII node ids, reserved-word handling, GitHub-safe label entities, and diagrams split at 15 requests grouped by project.',
      },
    ],
  },
  {
    version: '0.5.0',
    dateLabel: '2026-10-22',
    headline: 'FastEndpoints Validators, External Handler Wrappers & Module-Aware Linking',
    summary:
      'Broadens convention coverage to FastEndpoints validators and package-supplied handler wrappers, and resolves same-named contracts through namespaces and using directives.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'FastEndpoints `Validator<T>` roots are linked to CQRS requests, avoiding false CommandWithoutValidator warnings.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'External handler wrappers via `--handler-markers` and the `handlerMarkers` config key for interfaces supplied by packages.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Module-aware contract resolution through namespaces, global usings, and aliases, with genuine ambiguity reported as a diagnostic.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Source-declared request base classes such as `CommandBase` and `QueryBase<T>` are followed transitively with generic response substitution.',
      },
      {
        tag: 'IMPROVED',
        category: 'Engine',
        text: 'The public validation corpus records request and handler roots separately; the ardalis row links 23/23 handlers and recognizes 21 FastEndpoints validators while retaining 13 genuine warnings.',
      },
    ],
  },
  {
    version: '0.4.0',
    dateLabel: '2026-10-22',
    headline: 'Project Configuration, Baselines & CI-Native Outputs',
    summary:
      'Makes CqrsLens practical in existing repositories with `.cqrslens.json`, line-independent baselines, SARIF and job summaries, and broader runtime compatibility.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Engine',
        text: '`.cqrslens.json` configuration for analysis mode, custom markers, source include/exclude globs, project layers, and per-rule severities. Unknown keys and invalid values are usage errors.',
      },
      {
        tag: 'ADDED',
        category: 'CI',
        text: '`--write-baseline` and `--baseline` match findings by rule, target identity, and root-relative file, so `--strict` fails only on new errors.',
      },
      {
        tag: 'ADDED',
        category: 'CI',
        text: 'SARIF 2.1.0, Markdown job summaries, GitHub annotations, and `--ci-root` path rebasing for subfolder scans.',
      },
      {
        tag: 'ADDED',
        category: 'CI',
        text: 'The composite Action exposes config, baseline, SARIF, and annotation inputs; CI verifies the installed package on .NET 8, 9, and 10.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'A pinned public validation corpus with local runner and non-blocking report workflow, documented as informational rather than a release gate.',
      },
    ],
  },
  {
    version: '0.3.0',
    dateLabel: '2026-10-22',
    headline: 'Opt-In Roslyn Analysis, Traceable Results & Reproducible Reports',
    summary:
      'Adds the opt-in Roslyn backend alongside the default text scanner, source locations and structured diagnostics on every result, and byte-reproducible reports via --generated-at.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Opt-in Roslyn analysis (`--analysis roslyn`) that resolves real MediatR/FluentValidation/EF Core contracts and reports unresolved contracts; text mode stays the default and fallback.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Traceable analysis results: source locations on every request, handler, validator, behavior and DbContext, plus structured diagnostics rendered in Markdown and HTML reports.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Reproducible reports via `--generated-at`; timing is reported as 0 ms in this mode so golden files are byte-identical.',
      },
      {
        tag: 'FIXED',
        category: 'Engine',
        text: 'Test projects are classified as Tests (not production layers), duplicate project names no longer produce false layer violations, and DbContext/DbSet detection no longer misattributes DbSets across classes.',
      },
    ],
  },
  {
    version: '0.2.1',
    dateLabel: '2026-10-21',
    headline: 'Namespace-Safe Identities & Marker Resolution Fixes',
    summary:
      'A correctness patch for handler/validator identity and marker-interface resolution.',
    changes: [
      {
        tag: 'FIXED',
        category: 'Engine',
        text: 'Handler and validator identities stay fully-qualified after linking, so same-named types in different namespaces remain separate Mermaid nodes.',
      },
      {
        tag: 'FIXED',
        category: 'Engine',
        text: 'Generic `where` constraints are ignored when detecting implemented request shapes, and custom marker-interface inheritance resolves by namespace before falling back to a simple-name match.',
      },
      {
        tag: 'FIXED',
        category: 'CI',
        text: 'The GitHub Action pins the matching CqrsLens package version, so a tagged action does not silently install a later NuGet release.',
      },
    ],
  },
  {
    version: '0.2.0',
    dateLabel: '2026-10-21',
    headline: 'Custom Markers, Namespace-Aware Linking, HTML Output & First Checks',
    summary:
      'Adds custom marker interfaces, fully-qualified linking, multiple DbContexts per file, HTML reports, the first architecture checks with --strict, and the GitHub Action.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Custom marker interfaces: requests are followed through interface inheritance, and `--markers ICommand,IQuery,IMessage` names additional request roots for hierarchies that do not derive from IRequest.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Namespace-aware linking: requests, handlers and validators are keyed by fully-qualified name, so same-named requests in different namespaces no longer share handlers or validators.',
      },
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'HTML output (`--format md|html`): a single portable file with embedded CSS, summary stat cards, and Mermaid diagrams rendered in the browser from a pinned, SRI-checked CDN.',
      },
      {
        tag: 'ADDED',
        category: 'Rules',
        text: 'Architecture checks in every report — MissingHandler and LayerViolation errors, CommandWithoutValidator warnings — with `--strict` exiting with code 4 when any error is found.',
      },
      {
        tag: 'ADDED',
        category: 'CI',
        text: 'GitHub Action (`action.yml` at the repo root): a composite action that installs CqrsLens, scans, and uploads the report as a workflow artifact.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'Parallel scanning with deterministic, sorted output, and a timing footer at the end of every report.',
      },
    ],
  },
  {
    version: '0.1.0',
    dateLabel: '2026-10-21',
    headline: 'Zero-Build .NET Project Graph & ARCHITECTURE.md Mermaid Generator',
    summary:
      'First NuGet global tool release scanning `.csproj` and `.cs` files directly to emit Markdown architecture maps.',
    changes: [
      {
        tag: 'ADDED',
        category: 'Outputs',
        text: 'Single-command `ARCHITECTURE.md` generation with Mermaid project dependency DAGs and CQRS request/handler/validator tables.',
      },
      {
        tag: 'ADDED',
        category: 'Engine',
        text: 'MediatR request and handler discovery, FluentValidation links, pipeline behavior detection, and DbContext/DbSet inventory.',
      },
      {
        tag: 'ADDED',
        category: 'Rules',
        text: 'Core architecture checks for missing handlers, layer violations, and commands without validators, with `--strict` failing on errors.',
      },
    ],
  },
] as const;
