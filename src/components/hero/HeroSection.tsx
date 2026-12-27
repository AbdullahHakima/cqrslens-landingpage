import poster from '../../assets/owl-perched.webp';
import React, { Suspense, useRef, useState } from 'react';
import { BRAND } from '../../config/brand';
import { Link } from '../../lib/router';
import type { OwlHeroCanvasHandle } from './OwlHeroCanvas';
import { ArrowUpRightIcon, SonarPulseIcon } from '../ui/Icons';
import { InstallCommandButton } from '../ui/InstallCommandButton';
import { ProjectStats } from '../ui/ProjectStats';

// A missing WebGL chunk should leave the poster and the rest of the site usable.
const OwlHeroCanvas = React.lazy(() =>
  import('./OwlHeroCanvas').catch(() => ({ default: React.forwardRef<OwlHeroCanvasHandle>(() => null) }))
);

const Plot: React.FC = () => (
  <svg className="owl-plot" viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="300" cy="300" r="254" />
    <circle cx="300" cy="300" r="221" strokeDasharray="2 7" />
    <circle cx="300" cy="300" r="159" />
    <path d="M0 300H600M300 0V600" strokeDasharray="4 8" />
    {Array.from({ length: 72 }, (_, i) => (
      <path key={i} transform={`rotate(${i * 5} 300 300)`}
        d={i % 9 === 0 ? 'M300 32V48' : 'M300 40V45'} />
    ))}
    <g className="plot-nodes" strokeWidth="2">
      <path d="M39 300h14m-7 -7v14M547 300h14m-7 -7v14M293 46h14m-7 -7v14M293 554h14m-7 -7v14"/>
    </g>
  </svg>
);

export const HeroSection: React.FC = () => {
  const owlRef = useRef<OwlHeroCanvasHandle>(null);
  const [inspectingCta, setInspectingCta] = useState(false);
  const [ready, setReady] = useState(false);

  return (
    <section id="top" aria-labelledby="hero-heading" className="home-hero">
      <div className="hero-grid">
        <div className="hero-intro">
          <h1 id="hero-heading">Map your <span>.NET</span>{' '}<br />architecture<span className="hero-stop">.</span></h1>
          <p>{BRAND.heroSummary}</p>
        </div>

        <div className="owl-stage">
          <Plot />
          {!ready && <img className="owl-poster" src={poster} alt="" width="800" height="800" fetchPriority="high" />}
          <Suspense fallback={null}>
            <OwlHeroCanvas ref={owlRef} inspectingCta={inspectingCta} onReady={setReady} />
          </Suspense>
          {ready && (
            <button type="button" className="owl-pulse" onClick={() => owlRef.current?.triggerScan()}
              aria-label="Play the owl’s sonar pulse" title="Play the owl’s sonar pulse">
              <SonarPulseIcon className="size-5" />
            </button>
          )}
        </div>

        <div className="hero-actions">
          <div className="hero-links">
            <Link to="/quickstart" className="btn-primary" onMouseEnter={() => setInspectingCta(true)}
              onMouseLeave={() => setInspectingCta(false)} onFocus={() => setInspectingCta(true)}
              onBlur={() => setInspectingCta(false)}>
              Get started <ArrowUpRightIcon className="size-4 rotate-45" />
            </Link>
            <Link to="#workbench" className="link-quiet">
              Explore a sample <ArrowUpRightIcon className="size-4 rotate-[135deg]" />
            </Link>
          </div>
          <InstallCommandButton onHoverChange={setInspectingCta} />
        </div>
      </div>
      <div className="hero-colophon">
        <div className="release-links">
          <a href={BRAND.nugetUrl} target="_blank" rel="noopener noreferrer">
            NuGet v{BRAND.version}<ArrowUpRightIcon />
          </a>
          <span>.NET 8+</span>
          <a href={BRAND.githubLicenseUrl} target="_blank" rel="noopener noreferrer">
            {BRAND.license} license<ArrowUpRightIcon />
          </a>
        </div>
        <div className="hidden md:block"><ProjectStats /></div>
      </div>
    </section>
  );
};
