import React, { useState } from 'react';
import { BRAND } from '../config/brand';
import { AGENT_RECIPES, CI_RECIPES, MCP_TOOLS, STABLE_TOOLS } from '../data/integrations';
import { Link } from '../lib/router';
import { PageMasthead } from '../components/layout/PageMasthead';
import { CodeBlock } from '../components/ui/CodeBlock';
import {
  AntigravityIcon,
  AzureDevOpsIcon,
  ChevronRightIcon,
  ClaudeIcon,
  CursorIcon,
  FileTextIcon,
  GitHubActionsIcon,
  GitLabIcon,
  VSCodeIcon,
} from '../components/ui/Icons';

type BrandIcon = React.FC<{ className?: string }>;

const AGENT_ICONS: Record<string, BrandIcon> = {
  'claude-code': ClaudeIcon,
  cursor: CursorIcon,
  vscode: VSCodeIcon,
  antigravity: AntigravityIcon,
  'static-agent-file': FileTextIcon,
};

const CI_ICONS: Record<string, BrandIcon> = {
  'github-actions': GitHubActionsIcon,
  'azure-devops': AzureDevOpsIcon,
  'gitlab-ci': GitLabIcon,
};

export const IntegrationsPage: React.FC = () => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>(AGENT_RECIPES[0].id);
  const [selectedToolName, setSelectedToolName] = useState<string>(MCP_TOOLS[0].name);
  const [selectedCiId, setSelectedCiId] = useState<string>(CI_RECIPES[0].id);

  const activeAgent =
    AGENT_RECIPES.find((a) => a.id === selectedAgentId) ?? AGENT_RECIPES[0];
  const activeTool =
    MCP_TOOLS.find((t) => t.name === selectedToolName) ?? MCP_TOOLS[0];
  const activeCi = CI_RECIPES.find((c) => c.id === selectedCiId) ?? CI_RECIPES[0];

  const ActiveAgentIcon = AGENT_ICONS[activeAgent.id] ?? FileTextIcon;
  const ActiveCiIcon = CI_ICONS[activeCi.id] ?? FileTextIcon;

  const handleAgentTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % AGENT_RECIPES.length
        : (idx - 1 + AGENT_RECIPES.length) % AGENT_RECIPES.length;
    setSelectedAgentId(AGENT_RECIPES[nextIdx].id);
    document.getElementById(`agent-tab-${AGENT_RECIPES[nextIdx].id}`)?.focus();
  };

  const handleCiTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % CI_RECIPES.length
        : (idx - 1 + CI_RECIPES.length) % CI_RECIPES.length;
    setSelectedCiId(CI_RECIPES[nextIdx].id);
    document.getElementById(`ci-tab-${CI_RECIPES[nextIdx].id}`)?.focus();
  };

  return (
    <>
      <PageMasthead
        pixelLines={['INTEGRATIONS']}
        srTitle={`MCP Coding Agents & CI/CD Integrations — ${BRAND.name}`}
        summary="Connect your editor to a local, read-only MCP server or add architecture checks to a CI workflow."
        aside={
          <Link to="/docs/exit-codes" className="link-quiet">
            <span>Exit Codes &amp; Baselines</span>
            <ChevronRightIcon className="size-3.5" />
          </Link>
        }
      />

      {/* Section 1: AI Coding Agent Setup Recipes */}
      <section
        id="mcp-editors"
        aria-labelledby="mcp-editors-heading"
        className="border-b border-[var(--color-border-subtle)] py-14 sm:py-18 md:py-22"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-[38rem]">
            <h2
              id="mcp-editors-heading"
              className="m-0 text-[clamp(1.65rem,2.9vw,2.35rem)] font-medium tracking-[-0.025em] leading-[1.16] text-balance text-[var(--color-text-primary)]"
            >
              Connect your AI coding agent in one configuration block.
            </h2>
            <p className="mt-3 mb-0 font-editorial-sans text-base leading-[1.6] text-pretty text-[var(--color-text-secondary)]">
              Running{' '}
              <code className="font-editorial-mono text-xs whitespace-nowrap">
                {BRAND.cliBinary} . --mcp
              </code>{' '}
              starts a zero-network stdio server directly inside your local workspace.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="AI coding agent editors"
            className="mt-8 grid grid-cols-2 border-t border-l border-[var(--color-border-strong)] sm:mt-10 sm:flex sm:flex-wrap sm:border-t-0 sm:border-b sm:border-l-0"
          >
            {AGENT_RECIPES.map((agent, idx) => {
              const selected = agent.id === activeAgent.id;
              const AgentIcon = AGENT_ICONS[agent.id] ?? FileTextIcon;
              const isLastOdd = idx === AGENT_RECIPES.length - 1;
              return (
                <button
                  key={agent.id}
                  id={`agent-tab-${agent.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`agent-panel-${agent.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedAgentId(agent.id)}
                  onKeyDown={(e) => handleAgentTabKeyDown(e, idx)}
                  className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 border-r border-b px-3 font-editorial-mono text-xs transition-colors duration-150 sm:shrink-0 sm:justify-start sm:border-r-0 sm:border-b-2 sm:px-4 sm:whitespace-nowrap md:px-5 ${
                    isLastOdd ? 'col-span-2 sm:col-span-1 ' : ''
                  }${
                    selected
                      ? 'border-r-[var(--color-border-strong)] border-b-[var(--color-text-primary)] bg-[var(--color-bg-elevated)] font-medium text-[var(--color-text-primary)] sm:bg-transparent'
                      : 'border-r-[var(--color-border-strong)] border-b-[var(--color-border-strong)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] sm:border-b-transparent'
                  }`}
                >
                  <AgentIcon className="size-[18px] shrink-0" />
                  <span>{agent.name}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`agent-panel-${activeAgent.id}`}
            role="tabpanel"
            aria-labelledby={`agent-tab-${activeAgent.id}`}
            className="grid grid-cols-1 border-x border-b border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] lg:grid-cols-12"
          >
            <div className="min-w-0 border-b border-[var(--color-border-subtle)] p-4 sm:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
              <code className="inline-block break-words [overflow-wrap:anywhere] rounded-[3px] bg-[var(--color-bg-sunken)] px-2 py-1 font-editorial-mono text-xs text-[var(--color-text-primary)]">
                {activeAgent.configPath}
              </code>
              <h3 className="mt-4 mb-0 flex items-center gap-2.5 font-editorial-sans text-lg font-medium text-balance text-[var(--color-text-primary)]">
                <ActiveAgentIcon className="size-5 shrink-0" />
                <span>{activeAgent.name} Setup</span>
              </h3>
              <p className="mt-2.5 mb-0 max-w-[30rem] font-editorial-sans text-sm leading-[1.6] text-[var(--color-text-secondary)]">
                {activeAgent.summary}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <CodeBlock
                label={`${activeAgent.name} · ${activeAgent.configPath}`}
                code={activeAgent.snippet}
                tone="inverse"
                className="border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: MCP tool inspector */}
      <section
        id="mcp-tools"
        aria-labelledby="mcp-tools-heading"
        className="border-b border-[var(--color-border-subtle)] py-14 sm:py-18 md:py-22"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-[38rem]">
            <h2
              id="mcp-tools-heading"
              className="m-0 text-[clamp(1.65rem,2.9vw,2.35rem)] font-medium tracking-[-0.025em] leading-[1.16] text-balance text-[var(--color-text-primary)]"
            >
              Which MCP tools can I use?
            </h2>
            <p className="mt-3 mb-0 font-editorial-sans text-base leading-[1.6] text-pretty text-[var(--color-text-secondary)]">
              NuGet v{BRAND.version} includes {STABLE_TOOLS.size} tools. The{' '}
              <a className="sample-link" href={BRAND.sourceGuide}>source build</a> includes all {MCP_TOOLS.length}.
              Select a tool to see its arguments and an illustrative response excerpt.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] sm:mt-10 lg:grid-cols-12">
            <label className="grid gap-2 p-4 lg:hidden">
              MCP tool
              <select className="min-h-11 w-full min-w-0 bg-[var(--color-bg-sunken)] px-2 font-editorial-mono text-xs"
                value={selectedToolName} onChange={(event) => setSelectedToolName(event.target.value)}>
                {MCP_TOOLS.map((tool) => <option key={tool.name} value={tool.name}>{tool.name}{STABLE_TOOLS.has(tool.name) ? '' : ' · Source'}</option>)}
              </select>
            </label>
            <div className="hidden min-w-0 border-r border-[var(--color-border-strong)] lg:col-span-4 lg:block">
              {MCP_TOOLS.map((tool, tIdx) => {
                const selected = tool.name === activeTool.name;
                const isLast = tIdx === MCP_TOOLS.length - 1;
                const isOddFinal = MCP_TOOLS.length % 2 === 1 && isLast;
                const cellBorders = [
                  !isLast ? 'border-b border-[var(--color-border-subtle)]' : '',
                  !isOddFinal && tIdx % 2 === 0
                    ? 'sm:border-r sm:border-[var(--color-border-subtle)] lg:border-r-0'
                    : '',
                  isOddFinal ? 'sm:col-span-2 lg:col-span-1' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <button
                    key={tool.name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedToolName(tool.name)}
                    className={`flex min-h-[48px] w-full min-w-0 cursor-pointer flex-col items-start gap-1.5 px-4 py-3.5 text-left transition-colors duration-150 sm:px-5 sm:py-4 ${cellBorders} ${
                      selected
                        ? 'bg-[var(--color-bg-sunken)]'
                        : 'bg-transparent hover:bg-[var(--color-bg-subtle)]'
                    }`}
                  >
                    <span className="break-words font-editorial-mono text-xs font-medium text-[var(--color-text-primary)] sm:text-[0.8125rem]">
                      {tool.name}
                      {!STABLE_TOOLS.has(tool.name) && <span className="ml-2 text-[var(--color-accent)] text-[.6875rem]">Source</span>}
                    </span>
                    <span className="font-editorial-sans text-xs leading-[1.45] text-[var(--color-text-secondary)]">
                      {tool.whenAgentCallsIt}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 lg:col-span-8 lg:sticky lg:top-20 lg:self-start">
              <div className="border-b border-[var(--color-border-subtle)] p-4 sm:p-7">
                <code className="block break-words font-editorial-mono text-xs font-medium text-[var(--color-text-primary)] sm:text-sm">
                  {activeTool.signature}
                </code>
                <p className="mt-2.5 mb-0 max-w-[66ch] font-editorial-sans text-sm leading-[1.6] text-pretty text-[var(--color-text-secondary)]">
                  {activeTool.purpose}{' '}
                  <strong className="text-[var(--color-accent)]">{STABLE_TOOLS.has(activeTool.name) ? 'Available on NuGet.' : 'Requires the source build.'}</strong>
                </p>
              </div>

              <CodeBlock
                label={`Example excerpt · ${activeTool.name}`}
                code={activeTool.sampleResponse}
                tone="inverse"
                wrap={activeTool.name !== 'trace_slice' && activeTool.name !== 'trace_entity_impact'}
                className="border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: CI/CD Pipeline Recipes */}
      <section
        id="ci-pipelines"
        aria-labelledby="ci-pipelines-heading"
        className="py-14 sm:py-18 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-[38rem]">
            <h2
              id="ci-pipelines-heading"
              className="m-0 text-[clamp(1.65rem,2.9vw,2.35rem)] font-medium tracking-[-0.025em] leading-[1.16] text-balance text-[var(--color-text-primary)]"
            >
              CI/CD pull-request guardrails &amp; SARIF code scanning.
            </h2>
            <p className="mt-3 mb-0 font-editorial-sans text-base leading-[1.6] text-pretty text-[var(--color-text-secondary)]">
              Run architecture verification as an independent fast-fail job before expensive test
              containers or NuGet restores even start.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="CI/CD platforms"
            className="mt-8 grid grid-cols-2 border-t border-l border-[var(--color-border-strong)] sm:mt-10 sm:flex sm:flex-wrap sm:border-t-0 sm:border-b sm:border-l-0"
          >
            {CI_RECIPES.map((ci, idx) => {
              const selected = ci.id === activeCi.id;
              const CiIcon = CI_ICONS[ci.id] ?? FileTextIcon;
              const isLastOdd = CI_RECIPES.length % 2 === 1 && idx === CI_RECIPES.length - 1;
              return (
                <button
                  key={ci.id}
                  id={`ci-tab-${ci.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`ci-panel-${ci.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedCiId(ci.id)}
                  onKeyDown={(e) => handleCiTabKeyDown(e, idx)}
                  className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 border-r border-b px-3 font-editorial-mono text-xs transition-colors duration-150 sm:shrink-0 sm:justify-start sm:border-r-0 sm:border-b-2 sm:px-5 sm:whitespace-nowrap ${
                    isLastOdd ? 'col-span-2 sm:col-span-1 ' : ''
                  }${
                    selected
                      ? 'border-r-[var(--color-border-strong)] border-b-[var(--color-text-primary)] bg-[var(--color-bg-elevated)] font-medium text-[var(--color-text-primary)] sm:bg-transparent'
                      : 'border-r-[var(--color-border-strong)] border-b-[var(--color-border-strong)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] sm:border-b-transparent'
                  }`}
                >
                  <CiIcon className="size-[18px] shrink-0" />
                  <span>{ci.name}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`ci-panel-${activeCi.id}`}
            role="tabpanel"
            aria-labelledby={`ci-tab-${activeCi.id}`}
            className="grid grid-cols-1 border-x border-b border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] lg:grid-cols-12"
          >
            <div className="min-w-0 border-b border-[var(--color-border-subtle)] p-4 sm:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
              <code className="inline-block break-words [overflow-wrap:anywhere] rounded-[3px] bg-[var(--color-bg-sunken)] px-2 py-1 font-editorial-mono text-xs text-[var(--color-text-primary)]">
                {activeCi.configPath}
              </code>
              <h3 className="mt-4 mb-0 flex items-center gap-2.5 font-editorial-sans text-lg font-medium text-balance text-[var(--color-text-primary)]">
                <ActiveCiIcon className="size-5 shrink-0" />
                <span>{activeCi.name}</span>
              </h3>
              <ul className="mt-4 mb-0 list-none space-y-2.5 p-0">
                {activeCi.highlights.map((item) => (
                  <li
                    key={item}
                    className="border-l border-[var(--color-border-strong)] pl-3 font-editorial-sans text-sm leading-[1.55] text-[var(--color-text-secondary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <CodeBlock
                label={activeCi.configPath}
                code={activeCi.snippet}
                tone="inverse"
                className="border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default IntegrationsPage;
