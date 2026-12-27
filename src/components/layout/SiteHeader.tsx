import React, { useEffect, useRef, useState } from 'react';
import { BRAND } from '../../config/brand';
import { ROUTES } from '../../config/routes';
import { Link, useRouter } from '../../lib/router';
import { BrandMark } from '../brand/BrandMark';
import { PixelWordmark } from '../brand/PixelWordmark';
import { ArrowUpRightIcon, ChevronDownIcon, CloseIcon, GitHubIcon, MenuIcon } from '../ui/Icons';

const routes = ROUTES.filter((r) => r.showInHeader);
const mainPaths = ['/features', '/examples', '/docs', '/integrations'];
const primary = mainPaths.map((path) => routes.find((r) => r.path === path)!);
const more = routes.filter((r) => !mainPaths.includes(r.path));

export const SiteHeader: React.FC = () => {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<'mobile' | 'more' | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const moreButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(null);

  useEffect(close, [pathname]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    if (sentinel.current) observer.observe(sentinel.current);
    const desktop = window.matchMedia('(min-width: 1024px)');
    desktop.addEventListener('change', close);
    return () => {
      desktop.removeEventListener('change', close);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const background = document.querySelectorAll<HTMLElement>('main, footer');
    if (open === 'mobile') {
      document.body.style.overflow = 'hidden';
      background.forEach((el) => { el.inert = true; });
    }
    const dismiss = (event: Event) => {
      if (open === 'more' && !dropdown.current?.contains(event.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      (open === 'mobile' ? mobileButton : moreButton).current?.focus();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      if (open === 'mobile') {
        document.body.style.overflow = previousOverflow;
        background.forEach((el) => { el.inert = false; });
      }
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  const active = (path: string) => pathname === path || (path === '/docs' && pathname.startsWith('/docs/'));
  const routeLink = ({ path, label }: typeof ROUTES[number]) => (
    <Link key={path} to={path} onClick={close} className="nav-link" aria-current={active(path) ? 'page' : undefined}>
      {label}
    </Link>
  );
  const github = (
    <a className="nav-link" href={BRAND.githubUrl} target="_blank" rel="noopener noreferrer" onClick={close}>
      <GitHubIcon className="size-[18px]" /> GitHub <ArrowUpRightIcon />
    </a>
  );

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute top-0 h-8 w-px" />
      {open === 'mobile' && <div aria-hidden="true" onClick={close}
        className="fixed inset-0 z-[calc(var(--z-header)-1)] bg-[var(--color-bg-inverse)]/60 backdrop-blur-[3px] lg:hidden" />}
      <header data-scrolled={scrolled} className="site-header fixed inset-x-0 top-0 z-[var(--z-header)] pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-18 sm:px-8 lg:px-12">
          <Link to="/" onClick={close} aria-label={BRAND.name + ' home'} className="inline-flex min-h-11 items-center gap-2.5">
            <BrandMark className="size-6 text-[var(--color-accent)] sm:size-7" />
            <PixelWordmark text="NOCTUA" className="h-[.8rem] sm:h-4" />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-9">
            {primary.map(routeLink)}
            <div ref={dropdown} className="relative">
              <button type="button" ref={moreButton} className="nav-link"
                aria-expanded={open === 'more'} aria-controls="more-links"
                onClick={() => setOpen(open === 'more' ? null : 'more')}>
                More <ChevronDownIcon className={open === 'more' ? 'size-3.5 rotate-180' : 'size-3.5'} />
              </button>
              <div id="more-links" className="nav-dropdown" hidden={open !== 'more'}>{more.map(routeLink)}</div>
            </div>
          </nav>
          <div className="flex items-center gap-1.5 lg:gap-6">
            <div className="hidden lg:block">{github}</div>
            <Link to="/quickstart" onClick={close} className="btn-primary nav-start"
              aria-current={pathname === '/quickstart' ? 'page' : undefined}>Quickstart</Link>
            <button ref={mobileButton} type="button" aria-expanded={open === 'mobile'}
              aria-controls="mobile-nav-panel" aria-label={open === 'mobile' ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}
              className="grid size-11 cursor-pointer place-items-center lg:hidden">
              {open === 'mobile' ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>
        <div id="mobile-nav-panel" hidden={open !== 'mobile'}
          className="site-header-panel max-h-[calc(100dvh-4.5rem-env(safe-area-inset-top))] overflow-auto px-5 pt-2 pb-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
            {ROUTES.map(routeLink)}
            {github}
          </nav>
        </div>
      </header>
    </>
  );
};
