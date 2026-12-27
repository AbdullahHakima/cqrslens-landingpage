import React, { useState } from 'react';
import { Link } from '../../lib/router';
import { ArrowUpRightIcon } from '../ui/Icons';
import { BRAND } from '../../config/brand';
import { BreakablePath } from '../ui/InlineCodeText';

type WorkbenchTab = 'slice' | 'topology' | 'mcp' | 'ci';

interface SliceTrace {
  id: string;
  name: string;
  kind: 'Command' | 'Query';
  project: string;
  endpoint: string;
  requestLoc: string;
  responseType: string;
  validator: string | null;
  validatorLoc: string | null;
  behaviors: string[];
  handler: string;
  handlerLoc: string;
  dbSets: string[];
  publishedEvents: string[];
  finding: { rule: string; severity: 'warning' | 'pass'; message: string };
}

const SLICES: readonly SliceTrace[] = [
  {
    id: 'create-todo-item',
    name: 'CreateTodoItemCommand',
    kind: 'Command',
    project: 'Application',
    endpoint: 'POST /api/TodoItems (inferred) · Web.Endpoints.TodoItems.CreateTodoItem',
    requestLoc: 'src/Application/TodoItems/Commands/CreateTodoItem/CreateTodoItem.cs',
    responseType: 'int',
    validator: 'CreateTodoItemCommandValidator',
    validatorLoc:
      'src/Application/TodoItems/Commands/CreateTodoItem/CreateTodoItemCommandValidator.cs',
    behaviors: ['4 registered behaviors: UnhandledException -> Authorization -> Validation -> Performance'],
    handler: 'CreateTodoItemCommandHandler',
    handlerLoc: 'src/Application/TodoItems/Commands/CreateTodoItem/CreateTodoItem.cs',
    dbSets: ['ApplicationDbContext.TodoItems (TodoItem)'],
    publishedEvents: ['TodoItemCreatedEvent'],
    finding: {
      rule: 'NO FINDINGS',
      severity: 'pass',
      message:
        'Endpoint route inferred; handler, validator, and 4 registered pipeline behaviors linked for this slice.',
    },
  },
  {
    id: 'get-todos',
    name: 'GetTodosQuery',
    kind: 'Query',
    project: 'Application',
    endpoint: 'GET /api/TodoLists (inferred) · Web.Endpoints.TodoLists.GetTodoLists',
    requestLoc: 'src/Application/TodoLists/Queries/GetTodos/GetTodos.cs',
    responseType: 'TodosVm',
    validator: null,
    validatorLoc: null,
    behaviors: ['4 registered behaviors: UnhandledException -> Authorization -> Validation -> Performance'],
    handler: 'GetTodosQueryHandler',
    handlerLoc: 'src/Application/TodoLists/Queries/GetTodos/GetTodos.cs',
    dbSets: ['ApplicationDbContext.TodoLists (TodoList)'],
    publishedEvents: [],
    finding: {
      rule: 'NO FINDINGS',
      severity: 'pass',
      message: 'Query handler linked; no validator is required for a read-only query by default.',
    },
  },
  {
    id: 'create-meeting',
    name: 'CreateMeetingCommand',
    kind: 'Command',
    project: 'CompanyName.MyMeetings.Modules.Meetings.Application',
    endpoint: 'POST /api/meetings/meetings  (MeetingsController.cs:52)',
    requestLoc: 'Meetings/CreateMeeting/CreateMeetingCommand.cs:5',
    responseType: 'Guid',
    validator: null,
    validatorLoc: null,
    behaviors: ['No pipeline behaviors registered'],
    handler: 'CreateMeetingCommandHandler',
    handlerLoc: 'Meetings/CreateMeeting/CreateMeetingCommandHandler.cs:8',
    dbSets: ['MeetingsContext.Meetings (Meeting)', 'MeetingsContext.MeetingGroups (MeetingGroup)'],
    publishedEvents: [
      'MeetingCreatedDomainEvent -> MeetingCreatedEventHandler',
      'MemberCreatedNotification -> MemberCratedNotificationHandler',
    ],
    finding: {
      rule: 'CommandWithoutValidator',
      severity: 'warning',
      message: 'Custom CommandBase marker resolved; no validator is linked to this command.',
    },
  },
  {
    id: 'add-todo-item',
    name: 'AddTodoItem',
    kind: 'Command',
    project: 'AspNetCoreSample.Application',
    endpoint: 'POST /api/todos  (TodoApi.cs:25-30; mapped local)',
    requestLoc: 'Todos/AddTodoItem.cs:17',
    responseType: 'TodoItem',
    validator: 'AddTodoItemValidator',
    validatorLoc: 'Todos/AddTodoItem.cs:8',
    behaviors: ['9 sample behaviors recorded globally in scan order'],
    handler: 'TodoItemCommandHandler',
    handlerLoc: 'Todos/AddTodoItem.cs:32',
    dbSets: ['ITodoItemRepository (no DbContext discovered)'],
    publishedEvents: [],
    finding: {
      rule: 'UnreachableRequest',
      severity: 'warning',
      message:
        'Handler and validator linked; Send(addTodo) passes a mapped local, so no production call site is proven.',
    },
  },
];

const TABS: ReadonlyArray<{ id: WorkbenchTab; label: string; flag: string }> = [
  { id: 'slice', label: 'Request trace', flag: '--slice' },
  { id: 'topology', label: 'Project map', flag: 'ARCHITECTURE.md' },
  { id: 'mcp', label: 'MCP tools', flag: '--mcp' },
  { id: 'ci', label: 'CI checks', flag: '--diff --strict' },
];

export const ArchitectureWorkbench: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('slice');
  const [selectedSliceId, setSelectedSliceId] = useState<string>(SLICES[0].id);

  const activeSlice = SLICES.find((s) => s.id === selectedSliceId) ?? SLICES[0];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const nextIdx =
      e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 :
      e.key === 'ArrowRight'
        ? (idx + 1) % TABS.length
        : (idx - 1 + TABS.length) % TABS.length;
    setActiveTab(TABS[nextIdx].id);
    const btn = document.getElementById(`wb-tab-${TABS[nextIdx].id}`);
    btn?.focus();
  };

  return (
    <section
      id="workbench" tabIndex={-1}
      aria-labelledby="workbench-heading"
      className="border-t border-[var(--color-border-subtle)] py-14 sm:py-18 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <h2
              id="workbench-heading"
              className="m-0 text-[clamp(1.7rem,3.4vw,2.85rem)] font-medium tracking-[-0.025em] leading-[1.16] text-balance text-[var(--color-text-primary)]"
            >
              Follow a request through the code.
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:flex lg:items-end">
            <p className="m-0 max-w-[31rem] text-base leading-[1.6] text-pretty text-[var(--color-text-secondary)]">
              Select a command or query from a sample project. See where it enters, which handler runs
              and what data it touches. <Link className="sample-link" to="/examples">Browse all examples <ArrowUpRightIcon /></Link>
            </p>
          </div>
        </div>

        {/* Accessible Single-Baseline Tab Bar (2x2 Grid on Mobile, Single Row on sm+) */}
        <div
          role="tablist"
          aria-label="Architecture output modes"
          className="mt-8 grid grid-cols-2 border-t border-l border-[var(--color-border-strong)] sm:mt-12 sm:flex sm:flex-nowrap sm:border-t-0 sm:border-b sm:border-l-0"
        >
          {TABS.map((tab, idx) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`wb-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={selected ? `wb-panel-${tab.id}` : undefined}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 border-r border-b px-3 py-2.5 text-center font-editorial-sans text-xs transition-colors duration-150 sm:flex-1 sm:justify-center sm:border-r-0 sm:border-b-2 sm:px-5 sm:text-sm sm:whitespace-nowrap ${
                  selected
                    ? 'border-r-[var(--color-border-strong)] border-b-[var(--color-accent)] bg-[var(--color-bg-elevated)] font-medium text-[var(--color-accent)] sm:bg-transparent'
                    : 'border-r-[var(--color-border-strong)] border-b-[var(--color-border-strong)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] sm:border-b-transparent'
                }`}
              >
                <span>{tab.label}</span>
                <code className="hidden rounded-[3px] bg-[var(--color-bg-sunken)] px-1.5 py-0.5 font-editorial-mono text-[0.7rem] text-[var(--color-text-secondary)] xl:inline">
                  {tab.flag}
                </code>
              </button>
            );
          })}
        </div>

        {/* Workbench Surface */}
        <div className="border-x border-b border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)]">
          {activeTab === 'slice' && (
            <div
              id="wb-panel-slice"
              role="tabpanel" tabIndex={0}
              aria-labelledby="wb-tab-slice"
              className="grid grid-cols-1 [overflow-wrap:anywhere] lg:grid-cols-12"
            >
              {/* Left Slice Selector Ledger */}
              <div className="min-w-0 border-b border-[var(--color-border-subtle)] lg:col-span-4 lg:border-r lg:border-b-0">
                <label className="grid gap-2 p-4 text-sm sm:hidden">
                  Sample request
                  <select value={selectedSliceId} onChange={(event) => setSelectedSliceId(event.target.value)}
                    className="min-h-11 w-full min-w-0 bg-[var(--color-bg-sunken)] px-2 font-editorial-mono text-xs">
                    {SLICES.map((slice) => <option key={slice.id} value={slice.id}>{slice.name}</option>)}
                  </select>
                </label>
                <div className="hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] px-5 py-3 font-editorial-mono text-xs text-[var(--color-text-secondary)] sm:block">
                  Sample requests
                </div>
                <div className="hidden divide-[var(--color-border-subtle)] sm:grid sm:grid-cols-2 lg:grid-cols-1 lg:divide-y">
                  {SLICES.map((slice, sIdx) => {
                    const isCurrent = slice.id === activeSlice.id;
                    const tabletCellBorders =
                      (sIdx < 2 ? 'sm:border-b ' : '') +
                      (sIdx % 2 === 0 ? 'sm:border-r ' : '') +
                      'sm:border-[var(--color-border-subtle)] lg:border-r-0';
                    return (
                      <button
                        key={slice.id}
                        type="button"
                        aria-pressed={isCurrent}
                        onClick={() => setSelectedSliceId(slice.id)}
                        className={`flex min-h-[48px] w-full min-w-0 cursor-pointer flex-col items-start gap-1.5 px-4 py-3.5 text-left transition-colors duration-150 sm:px-5 sm:py-4 ${tabletCellBorders} ${
                          isCurrent
                            ? 'bg-[var(--color-bg-sunken)] shadow-[inset_3px_0_var(--color-accent)]'
                            : 'bg-transparent hover:bg-[var(--color-bg-subtle)]'
                        }`}
                      >
                        <div className="flex w-full min-w-0 items-center justify-between gap-2">
                          <span className="min-w-0 truncate font-editorial-mono text-xs font-medium text-[var(--color-text-primary)] sm:text-[0.8125rem]">
                            {slice.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-[3px] px-1.5 py-0.5 font-editorial-mono text-[0.6875rem] font-medium ${
                              slice.kind === 'Command'
                                ? 'bg-[var(--color-role-command-bg)] text-[var(--color-role-command-fg)]'
                                : 'bg-[var(--color-role-query-bg)] text-[var(--color-role-query-fg)]'
                            }`}
                          >
                            {slice.kind}
                          </span>
                        </div>
                        <span className="w-full truncate font-editorial-mono text-xs text-[var(--color-text-muted)]">
                          {slice.project} → {slice.responseType}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="trace-view lg:col-span-8">
                <div className="trace-title">
                  <div>
                    <h3 aria-live="polite">{activeSlice.name}</h3>
                    <BreakablePath path={activeSlice.requestLoc} />
                  </div>
                  <span data-finding={activeSlice.finding.severity}>
                    {activeSlice.finding.severity === 'pass' ? 'No findings' : 'Warning'}
                  </span>
                </div>
                <dl className="trace-steps">
                  <div><dt>Endpoint</dt><dd><BreakablePath path={activeSlice.endpoint} /></dd></div>
                  <div>
                    <dt>Validator</dt>
                    <dd>{activeSlice.validator ?? 'None linked'}
                      {activeSlice.validatorLoc && <small><BreakablePath path={activeSlice.validatorLoc} /></small>}
                    </dd>
                  </div>
                  <div><dt>Pipeline</dt><dd>{activeSlice.behaviors.join(' → ').replaceAll(' -> ', ' → ')}</dd></div>
                  <div>
                    <dt>Handler</dt>
                    <dd>{activeSlice.handler}<small><BreakablePath path={activeSlice.handlerLoc} /></small></dd>
                  </div>
                  <div><dt>EF Core</dt><dd>{activeSlice.dbSets.join(', ') || 'No linked DbSets'}</dd></div>
                  <div><dt>Events</dt><dd>{activeSlice.publishedEvents.join(', ').replaceAll(' -> ', ' → ') || 'None detected'}</dd></div>
                </dl>
                <p>
                  {activeSlice.finding.severity === 'warning' && <Link className="sample-link" to={`/rules#${activeSlice.finding.rule}`}>{activeSlice.finding.rule}</Link>}{' '}
                  {activeSlice.finding.message}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'topology' && (
            <div
              id="wb-panel-topology"
              role="tabpanel" tabIndex={0}
              aria-labelledby="wb-tab-topology"
              className="grid grid-cols-1 [overflow-wrap:anywhere] lg:grid-cols-12"
            >
              <div className="min-w-0 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inverse)] p-4 text-[var(--color-text-on-inverse)] sm:p-7 lg:col-span-6 lg:border-r lg:border-b-0">
                <div className="break-words [overflow-wrap:anywhere] font-editorial-mono text-xs text-[var(--color-text-on-inverse-muted)]">
                  $ {BRAND.cliBinary} samples/SampleShop --format html --render svg
                </div>
                <pre tabIndex={0} className="mt-4 overflow-x-auto font-editorial-mono text-[0.71875rem] leading-[1.65] text-[var(--color-text-on-inverse)] sm:text-xs">
{`SampleShop Architecture Summary
------------------------------------------------------
Projects                      4  (Api, App, Infra, Domain)
Requests (Commands/Queries)   4  (2 Commands, 2 Queries)
Handlers                      4  (100% linked)
Validators                    2  (FluentValidation)
Pipeline Behaviors            1  (LoggingBehavior)
EF Core DbContexts            1  (ShopDbContext · 4 entities)
Scanner                       text · source-only (no build)
Architecture Checks           0 errors, 4 warnings
------------------------------------------------------
Written: ARCHITECTURE.html (inline SVG)`}
                </pre>
                <p className="mt-4 mb-0 max-w-[34rem] font-editorial-sans text-[0.8125rem] leading-[1.55] text-[var(--color-text-on-inverse-muted)]">
                  The bundled SampleShop fixture intentionally contains no production dispatch
                  sites, so all four requests report UnreachableRequest.{' '}
                  <a href={BRAND.githubUrl + '/blob/main/docs/sample-output/ARCHITECTURE.md'} className="sample-link" target="_blank" rel="noopener noreferrer">Open the full report <ArrowUpRightIcon /></a>
                </p>
              </div>

              <div className="min-w-0 p-4 sm:p-7 lg:col-span-6">
                <div className="font-editorial-mono text-xs text-[var(--color-text-muted)]">
                  Compiled Offline SVG Layer Graph (--render svg)
                </div>
                <div tabIndex={0} className="mt-4 overflow-x-auto">
                  <svg
                    viewBox="0 0 520 230"
                    role="img"
                    aria-label="Clean Architecture dependency graph showing Api and Infrastructure pointing inward to Application and Domain"
                    className="block h-auto w-full max-w-[520px]"
                  >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    className="text-[var(--color-text-secondary)]"
                  >
                    {/* Api -> Application */}
                    <path d="M130 62 L210 104" />
                    {/* Api -> Infrastructure */}
                    <path d="M155 46 L310 46" />
                    {/* Infrastructure -> Application */}
                    <path d="M365 62 L290 104" />
                    {/* Infrastructure -> Domain */}
                    <path d="M390 62 L390 166" />
                    {/* Application -> Domain */}
                    <path d="M295 136 L345 168" />
                  </g>

                  {/* Api Node */}
                  <rect
                    x="35"
                    y="26"
                    width="120"
                    height="36"
                    fill="var(--color-bg-subtle)"
                    stroke="var(--color-text-primary)"
                    strokeWidth="1.4"
                  />
                  <text
                    x="95"
                    y="48"
                    textAnchor="middle"
                    className="fill-[var(--color-text-primary)] font-editorial-mono text-[11px]"
                  >
                    SampleShop.Api
                  </text>

                  {/* Infrastructure Node */}
                  <rect
                    x="310"
                    y="26"
                    width="175"
                    height="36"
                    fill="var(--color-bg-subtle)"
                    stroke="var(--color-text-primary)"
                    strokeWidth="1.4"
                  />
                  <text
                    x="397"
                    y="48"
                    textAnchor="middle"
                    className="fill-[var(--color-text-primary)] font-editorial-mono text-[11px]"
                  >
                    SampleShop.Infrastructure
                  </text>

                  {/* Application Node */}
                  <rect
                    x="165"
                    y="104"
                    width="165"
                    height="36"
                    fill="var(--color-role-command-bg)"
                    stroke="var(--color-role-command-fg)"
                    strokeWidth="1.5"
                  />
                  <text
                    x="247"
                    y="126"
                    textAnchor="middle"
                    className="fill-[var(--color-role-command-fg)] font-editorial-mono text-[11px] font-medium"
                  >
                    SampleShop.Application
                  </text>

                  {/* Domain Node */}
                  <rect
                    x="318"
                    y="168"
                    width="150"
                    height="36"
                    fill="var(--color-role-pass-bg)"
                    stroke="var(--color-role-pass-fg)"
                    strokeWidth="1.6"
                  />
                  <text
                    x="393"
                    y="190"
                    textAnchor="middle"
                    className="fill-[var(--color-role-pass-fg)] font-editorial-mono text-[11px] font-medium"
                  >
                    SampleShop.Domain
                  </text>
                  </svg>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mcp' && (
            <div
              id="wb-panel-mcp"
              role="tabpanel" tabIndex={0}
              aria-labelledby="wb-tab-mcp"
              className="grid grid-cols-1 [overflow-wrap:anywhere] lg:grid-cols-12"
            >
              <div className="min-w-0 border-b border-[var(--color-border-subtle)] p-4 sm:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
                <h3 className="m-0 font-editorial-sans text-lg font-medium text-[var(--color-text-primary)]">
                  Ask your editor about the code
                </h3>
                <p className="mt-2 mb-5 max-w-[30rem] font-editorial-sans text-sm leading-[1.6] text-[var(--color-text-secondary)]">
                  Run{' '}
                  <code className="font-editorial-mono text-xs whitespace-nowrap">
                    {BRAND.cliBinary} . --mcp
                  </code>{' '}
                  to let your editor query the local repository. The NuGet package provides {BRAND.stableToolCount} read-only tools.
                  The <a className="sample-link" href={BRAND.sourceGuide}>source build</a> provides {BRAND.sourceToolCount}, including the examples below.
                </p>
                <ul className="m-0 list-none space-y-2.5 p-0 text-sm">
                  <li className="border-l-2 border-[var(--color-text-primary)] pl-3">
                    <strong className="block font-editorial-mono text-xs text-[var(--color-text-primary)]">
                      get_data_model · get_workspace_topology
                    </strong>
                    <span className="font-editorial-sans text-[0.8125rem] text-[var(--color-text-secondary)]">
                      Inspect the entities in a DbContext or follow links between services across solutions.
                    </span>
                  </li>
                  <li className="border-l-2 border-[var(--color-border-strong)] pl-3">
                    <strong className="block font-editorial-mono text-xs text-[var(--color-text-primary)]">
                      trace_slice · trace_entity_impact · analyze_change_impact
                    </strong>
                    <span className="font-editorial-sans text-[0.8125rem] text-[var(--color-text-secondary)]">
                      Find the files and services affected by a change.
                    </span>
                  </li>
                  <li className="border-l-2 border-[var(--color-border-strong)] pl-3">
                    <strong className="block font-editorial-mono text-xs text-[var(--color-text-primary)]">
                      verify_claim · check_architecture · verify_tdd_cycle
                    </strong>
                    <span className="font-editorial-sans text-[0.8125rem] text-[var(--color-text-secondary)]">
                      Check an assumption against the source or inspect test results.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="min-w-0 bg-[var(--color-bg-inverse)] p-4 text-[var(--color-text-on-inverse)] sm:p-7 lg:col-span-7">
                <div className="font-editorial-mono text-xs text-[var(--color-text-on-inverse-muted)]">
                  mcp_config.json · stdio transport
                </div>
                <pre tabIndex={0} className="mt-4 overflow-x-auto font-editorial-mono text-[0.71875rem] leading-[1.65] sm:text-xs">
{`{
  "mcpServers": {
    "cqrslens": {
      "command": "cqrslens",
      "args": [".", "--mcp"]
    }
  }
}`}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'ci' && (
            <div
              id="wb-panel-ci"
              role="tabpanel" tabIndex={0}
              aria-labelledby="wb-tab-ci"
              className="grid grid-cols-1 [overflow-wrap:anywhere] lg:grid-cols-12"
            >
              <div className="min-w-0 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inverse)] p-4 text-[var(--color-text-on-inverse)] sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0">
                <div className="font-editorial-mono text-xs text-[var(--color-text-on-inverse-muted)]">
                  .github/workflows/architecture.yml
                </div>
                <pre tabIndex={0} className="mt-4 overflow-x-auto font-editorial-mono text-[0.71875rem] leading-[1.65] sm:text-xs">
{`- uses: AbdullahHakima/cqrslens@v${BRAND.version}
  with:
    path: src
    strict: 'true'
    baseline: cqrslens-baseline.json
    comment-pr: 'false'
    sarif-output: cqrslens-results.sarif`}
                </pre>
              </div>
              <div className="min-w-0 p-4 sm:p-7 lg:col-span-5">
                <h3 className="m-0 font-editorial-sans text-lg font-medium text-[var(--color-text-primary)]">
                  Catch new errors in pull requests
                </h3>
                <p className="mt-2.5 max-w-[30rem] font-editorial-sans text-sm leading-[1.6] text-[var(--color-text-secondary)]">
                  From your repository root, run <code>cqrslens src --write-baseline cqrslens-baseline.json</code> once.
                  Review and commit the baseline, then add this step after checkout.
                </p>
                <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                  With <code>--strict</code>, a new architecture error fails the check with exit code 4.
                  Existing baseline findings stay visible in the report. <Link className="sample-link" to="/integrations">See CI workflows</Link>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
