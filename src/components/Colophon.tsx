import type { ReactNode } from 'react';
import { HeartLineMark } from './HeartLineMark';
import {
  HEARTLAND_EXTERNAL_LINKS,
  HEARTLAND_NETWORK,
  findSite,
  type HeartlandSiteId,
} from '../tokens/network';

export interface ColophonLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ColophonBlock {
  title: string;
  links: ColophonLink[];
}

export interface ColophonProps {
  currentSite: HeartlandSiteId;
  /**
   * Optional extra footer blocks shown before the shared "Research" + "Network"
   * blocks (e.g. per-site platform/package links).
   */
  extraBlocks?: ColophonBlock[];
  /** Optional description text shown under the wordmark. Defaults to a generic tagline. */
  description?: ReactNode;
  /** Override the educational use notice for this site. */
  legal?: ReactNode;
  /** Version label shown at the bottom right. E.g. "v3.2", "v1.0.2". */
  version?: string;
  /**
   * Optional archived record of the current site's software (e.g. the App's
   * Zenodo DOI). Rendered in the Research block so software identity is never
   * conflated with the Toolkit or the article.
   */
  archive?: ColophonLink;
}

const DEFAULT_DESCRIPTION =
  'HEARTLAND offers an implementation toolkit for rural heart failure teams. The article describes the framework. Its publication does not establish the accuracy of the proposed score or the effectiveness of the software.';

const DEFAULT_LEGAL =
  'Educational implementation-support resource for healthcare professionals. Use fictional information in public tools. These materials provide no medical advice or diagnosis and cannot replace clinical judgment. Any clinical use requires local review and authorization.';

/**
 * Colophon — uncluttered footer shared across every HEARTLAND site.
 * Editorial font across every surface, matching the canonical layout used
 * on synthetic.heartlandprotocol.org.
 */
export function Colophon({
  currentSite,
  extraBlocks = [],
  description = DEFAULT_DESCRIPTION,
  legal = DEFAULT_LEGAL,
  version,
  archive,
}: ColophonProps) {
  const site = findSite(currentSite);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-grid bg-terminal">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand block */}
          <div className="md:col-span-5">
            <a href={site.url} className="inline-flex items-center gap-2.5">
              <HeartLineMark className="h-7 w-7 text-alert" />
              <span className="font-editorial text-[18px] font-semibold tracking-tight text-cool">
                {currentSite === 'home' ? 'Heartland' : `Heartland · ${site.shortLabel}`}
              </span>
            </a>
            <p className="mt-4 max-w-md font-editorial text-[14.5px] leading-relaxed text-cool/70">
              {description}
            </p>
            <p className="mt-6 font-editorial text-[12.5px] leading-relaxed text-cool/80">
              {legal}
            </p>
          </div>

          {/* Extra site-specific blocks */}
          {extraBlocks.map((block) => (
            <FooterBlock key={block.title} title={block.title}>
              {block.links.map((l) => (
                <FooterLink
                  key={`${block.title}-${l.href}`}
                  href={l.href}
                  external={l.external}
                >
                  {l.label}
                </FooterLink>
              ))}
            </FooterBlock>
          ))}

          {/* Canonical Research block */}
          <FooterBlock title="Research">
            <FooterLink href={HEARTLAND_EXTERNAL_LINKS.cureus} external>
              Cureus article
            </FooterLink>
            <FooterLink href={HEARTLAND_EXTERNAL_LINKS.toolkitV341} external>
              Toolkit v3.4.1 archive (Zenodo)
            </FooterLink>
            <FooterLink href={HEARTLAND_EXTERNAL_LINKS.zenodo} external>
              Earlier toolkit v3.3 (Zenodo)
            </FooterLink>
            {archive && (
              <FooterLink href={archive.href} external={archive.external ?? true}>
                {archive.label}
              </FooterLink>
            )}
            <FooterLink href={HEARTLAND_EXTERNAL_LINKS.osf} external>
              OSF project record
            </FooterLink>
            <FooterLink href={HEARTLAND_EXTERNAL_LINKS.orcid} external>
              ORCID profile
            </FooterLink>
          </FooterBlock>

          {/* Network block -- always included */}
          <FooterBlock title="Network">
            <FooterLink href={HEARTLAND_EXTERNAL_LINKS.resources} external={currentSite !== 'home'}>
              Implementation resources
            </FooterLink>
            {HEARTLAND_NETWORK.map((entry) => (
              <FooterLink
                key={entry.id}
                href={entry.url}
                external={entry.id !== currentSite}
                current={entry.id === currentSite}
              >
                {entry.shortLabel}
              </FooterLink>
            ))}
          </FooterBlock>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-grid pt-6 font-editorial text-[12.5px] text-cool/80 md:flex-row md:items-center md:justify-between">
          <p>© {year} Vicky Muller Ferreira, MD · Check each resource for its license and reuse terms.</p>
          <p>
            {currentSite === 'home' ? 'HEARTLAND Protocol' : `Heartland · ${site.shortLabel}`}
            {version ? ` · ${version}` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="md:col-span-2">
      <p className="mb-4 font-editorial text-[12.5px] uppercase tracking-[0.18em] text-cool">
        {title}
      </p>
      <ul className="space-y-3 font-editorial text-[14.5px]">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external,
  current,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  current?: boolean;
}) {
  const externalAttrs = external
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {};
  return (
    <li>
      <a
        href={href}
        {...externalAttrs}
        aria-current={current ? 'page' : undefined}
        className={`inline-flex items-baseline gap-1 transition-colors hover:text-signal-deep hover:underline ${
          current ? 'text-cool' : 'text-cool/80'
        }`}
      >
        {children}
        {external && (
          <span className="text-[11px] text-cool/80" aria-hidden>
            ↗
          </span>
        )}
      </a>
    </li>
  );
}
