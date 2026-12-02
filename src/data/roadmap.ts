/**
 * Editable Architectural Roadmap for Noctua / CqrsLens.
 *
 * Organized by engineering readiness horizon rather than speculative calendar dates.
 * Edit items or issue links here as priorities evolve on github.com/AbdullahHakima/cqrslens.
 */

export type RoadmapHorizon = 'shipped' | 'next' | 'exploring';

export interface RoadmapItem {
  id: string;
  horizon: RoadmapHorizon;
  area: 'Engine' | 'Rules' | 'Agents & IDE' | 'Messaging' | 'Visualization';
  title: string;
  summary: string;
  deliverable: string;
}

export const ROADMAP_ITEMS: readonly RoadmapItem[] = [
  // On main (post-v1.1.0)
  {
    id: 'universal-dotnet-architecture',
    horizon: 'next',
    area: 'Engine',
    title: 'Universal .NET Architecture Styles, Direct Flows & CircularServiceDependency',
    summary:
      'Detects Layered, MVC, Minimal APIs, gRPC, Blazor, Razor, Workers, Event-Driven, Microservices, and CQRS styles; emits Direct Flows and Mediator-free Operation Sequences; and catches production DI constructor cycles.',
    deliverable: 'Landed on main (post-v1.1.0)',
  },
  {
    id: 'system-overview-and-datastores',
    horizon: 'next',
    area: 'Visualization',
    title: 'System Overview, C4 Landscape, Integration Flows & 10+ DataStores',
    summary:
      'Maps HTTP/gRPC/Blazor/Worker/Consumer entrypoints, Aspire & IntegrationEvent flows, `--view overview` / `--focus`, and universal persistence (`Linq2Db`, `Dapper`, `MongoDB`, `Redis`, `NHibernate`, `ADO.NET`, `Cosmos DB`, `Marten`/`RavenDB`).',
    deliverable: 'Landed on main (post-v1.1.0)',
  },
  {
    id: 'modeling-and-closed-loop-tdd',
    horizon: 'next',
    area: 'Agents & IDE',
    title: 'Architecture Proposals, Bidirectional Impact & Closed-Loop TDD (14 MCP Tools)',
    summary:
      'Adds `--proposal`, `--impact`, `--draft-slice`, `--slice-design`, `--tdd-check` with `.trx` verification across CQRS and universal targets, plus 14 read-only MCP tools, 3 prompts, and `McpPathGuard` confinement.',
    deliverable: 'Landed on main (post-v1.1.0)',
  },

  // Shipped Foundation (through v1.1.0)
  {
    id: 'di-resolved-and-service-calls',
    horizon: 'shipped',
    area: 'Engine',
    title: 'DI-Resolved DbContext Edges & Direct Service-Call Tracking',
    summary:
      'Handlers injecting DbContext abstractions resolve through DI registrations to concrete contexts, and direct method calls on injected services emit `serviceCallEdges` JSON, flow and sequence steps, and MCP `trace_request_impact` edges.',
    deliverable: 'Shipped in v1.1.0',
  },
  {
    id: 'per-request-sequence-diagrams',
    horizon: 'shipped',
    area: 'Visualization',
    title: 'Per-Request Sequence Diagrams & Standalone Mermaid Export',
    summary:
      'Generates endpoint → mediator → registered behaviors → handler → service calls / DbContext → notifications sequence diagrams per handled request, plus `--export-mermaid <dir>` and sequence SVGs in `--export-svg`.',
    deliverable: 'Shipped in v1.0.0',
  },
  {
    id: 'agent-verification-mcp-suite',
    horizon: 'shipped',
    area: 'Agents & IDE',
    title: '7-Tool Read-Only MCP Layer & Claim Verification',
    summary:
      'Adds fail-closed `verify_claim`, `trace_request_impact`, `diff_architecture`, structured `trace_slice`, and filtered/project-grouped `check_architecture` alongside the Noctua console identity and `--ascii` mode.',
    deliverable: 'Shipped in v1.0.0',
  },
  {
    id: 'flow-behavior-diagrams',
    horizon: 'shipped',
    area: 'Visualization',
    title: 'Endpoint Flow & Pipeline Behavior-Chain Diagrams',
    summary:
      'Markdown and HTML reports now draw endpoint → request → handler → DbContext flows plus a behavior-chain view in source scan order, with unresolved dispatches counted rather than guessed.',
    deliverable: 'Shipped in v0.9.0',
  },
  {
    id: 'standalone-svg-export',
    horizon: 'shipped',
    area: 'Visualization',
    title: 'Standalone SVG Export & Feature-Split CQRS Maps',
    summary:
      '`--export-svg <dir>` writes one complete .svg per diagram, while `--cqrs-map-split feature|unsplit|count` controls how large CQRS maps are divided.',
    deliverable: 'Shipped in v0.9.0',
  },
  {
    id: 'mcp-stdio-server',
    horizon: 'shipped',
    area: 'Agents & IDE',
    title: 'Built-in MCP Server & Token-Packed Agent Format',
    summary:
      'Live stdio Model Context Protocol server (`--mcp`) originally launched with 4 tools (expanded to 7 in v1.0.0) plus `--format agent` single-file DNA export.',
    deliverable: 'Shipped in v0.8.0',
  },
  {
    id: 'zero-js-svg-html',
    horizon: 'shipped',
    area: 'Visualization',
    title: 'Zero-JS Offline SVG Architecture Explorer',
    summary:
      'Self-contained `ARCHITECTURE.html` (`--render svg`) that opens cleanly inside strict enterprise CI artifacts and air-gapped browsers.',
    deliverable: 'Shipped in v0.6.0',
  },
  {
    id: 'incremental-baselines-sarif',
    horizon: 'shipped',
    area: 'Rules',
    title: 'Line-Independent Legacy Baselines, PR Diffs & SARIF',
    summary:
      'Adopt `--strict` checks incrementally on legacy codebases via `--write-baseline` and `--baseline` (v0.4.0), sticky PR architecture diff comments (v0.7.0), and GitHub Code Scanning SARIF (v0.4.0).',
    deliverable: 'Shipped in v0.4.0 – v0.7.0',
  },

  // Ideas, not planned yet — mirrors the "Ideas, not planned yet" section of
  // ROADMAP.md in the CqrsLens repository. Nothing here is scheduled or promised.
  {
    id: 'fsharp-project-support',
    horizon: 'exploring',
    area: 'Engine',
    title: 'F# Project Support',
    summary:
      'The one idea recorded in the project roadmap today: extend static cartography beyond C# to F# projects. Not planned yet — no design, no schedule.',
    deliverable: 'Idea — not planned yet',
  },
] as const;
