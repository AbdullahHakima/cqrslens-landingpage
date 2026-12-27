# Product Context

## Product
- **Official Product Name:** `Noctua` (*Athene noctua* — Little Owl), centralized in `src/config/brand.ts`.
- **Codename / Package / CLI Binary:** `cqrslens` (`CqrsLens` on NuGet, `cqrslens` executable, `https://github.com/AbdullahHakima/cqrslens`) — kept stable for backwards compatibility.
- **Website:** `https://noctua-map.pages.dev`
- **Tagline:** Map your .NET architecture.
- **Package / CLI:** `dotnet tool install -g CqrsLens` (`v1.1.0` on NuGet).

## Audience
- Senior .NET backend engineers, software architects, tech leads inheriting unfamiliar .NET codebases (Layered / N-Tier, MVC, Minimal APIs, gRPC, Blazor, Workers, Clean Architecture, Event-Driven, Microservices, MediatR / Mediator / Wolverine), and engineering teams wiring AI coding agents (`--mcp`, `--format agent`), closed-loop TDD checks, and strict CI architecture gates (`--strict`, `--diff`, SARIF).

## Core Value Proposition
1. **Zero-Build Static Analysis:** Reads `.csproj` and `.cs` source files directly without `dotnet restore` or `dotnet build` — mapping incomplete or broken solutions without waiting for a compiler.
2. **Universal .NET & Vertical-Slice Cartography:** Automatically detects `architectureStyles`, C4 System Landscape, `SystemEntrypoints` (HTTP, gRPC, Blazor, Razor Pages, Workers, Consumers), cross-service `IntegrationFlows`, universal `DataStores` (EF Core, EF6, Linq2Db, Dapper, MongoDB, NHibernate, ADO.NET, Redis, Cosmos DB, Marten/RavenDB), Clean Architecture layers, Direct Flows & Operation Sequences, plus full CQRS vertical slices, pipeline behavior chains, and Domain Event fan-outs.
3. **Canonical Offline Reports, Modeling & MCP:** Outputs `ARCHITECTURE.md` (Mermaid), interactive or zero-JS offline `ARCHITECTURE.html` (`--render svg` / `--render interactive`), deterministic `ARCHITECTURE.json`, `--view overview`, `--focus`, `--proposal`, `--impact`, `--draft-slice`, `--slice-design`, `--tdd-check`, `--format agent`, standalone SVG/Mermaid diagrams, and a read-only Model Context Protocol server with seven tools in v1.1.0 and 16 in the source build (`--mcp`).
4. **Deterministic CI Guardrails:** 11 static architecture checks in v1.1.0 and 12 in the source build (`MissingHandler`, `MultipleHandlers`, `LayerViolation`, `ApplicationLayerViolation`, `CircularProjectDependency`, `CircularServiceDependency`, `CommandWithoutValidator`, `OrphanValidator`, `OrphanNotification`, `UnreachableRequest`, `UnpublishedNotification`, `AmbiguousProjectName`) with baselines, PR sticky diffs, and SARIF 2.1.0 export (`--sarif FILE`). Layer rules warn by default and become errors only when a layer model is asserted; explicit rule configuration always wins.

## Aesthetic & Brand Direction
- **Hero Centerpiece:** Real-time 3D WebGL sculptural **Owl** rendered through a custom 3-regime horizontal scanline + pixel-block halftone GLSL post-processing shader (inspired by Kate Loseva's *Pixel AI Agent Hero* editorial craft).
- **Why the Owl:** Sees the entire structural map silently in complete darkness without disturbing the codebase (zero-build static analysis), combining bird's-eye layer topology with pinpoint focus on a single vertical slice.
- **Visual Tone:** Tactile Swiss architectural monograph meets retro-digital bitmap printmaking. Warm drafting vellum paper, deep carbon ink, bespoke pixel display wordmarks, crisp monospace editorial copy, hairline structural drafting grids, and purposeful spring-driven motion. Zero generic SaaS gradients, zero Inter-everywhere defaults, zero nested card-in-card slop.
