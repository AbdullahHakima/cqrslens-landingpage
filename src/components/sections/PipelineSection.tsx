import React from 'react';
import { Link } from '../../lib/router';
import { ArrowUpRightIcon } from '../ui/Icons';

const steps = [
  ['Read project references', 'Noctua follows references in .csproj files to draw the project graph and identify layers.'],
  ['Scan the source', 'It reads C# files directly, skipping build output and Git metadata.'],
  ['Find requests', 'The scanner looks for commands, queries and notifications using known or custom conventions.'],
  ['Match handlers', 'Namespaces and generic arguments help connect requests to their handlers and validators.'],
  ['Trace data access', 'The report links requests to DbContexts and shows the entities and relationships it can resolve.'],
  ['Review the results', 'Read the diagrams in Markdown or HTML, export JSON, or send findings to CI as SARIF.'],
] as const;

export const PipelineSection: React.FC = () => (
  <section id="pipeline" aria-labelledby="pipeline-heading" className="pipeline cv-auto">
    <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-24">
      <div>
        <h2 id="pipeline-heading">How the scan works</h2>
        <p>Even if a solution won’t compile, you can still inspect its dependencies.
          Noctua reads the code locally and leaves your source files untouched.</p>
        <p>The default text scanner is a good first pass. Switch to <code>--analysis roslyn</code> for
          projects that rely on aliases, inheritance or complex generics.</p>
        <Link to="/docs/analysis-engines" className="link-quiet">
          Compare scanners <ArrowUpRightIcon />
        </Link>
      </div>
      <ol>
        {steps.map(([name, description], i) => (
          <li key={name}>
            <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{name}</h3><p>{description}</p></div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
