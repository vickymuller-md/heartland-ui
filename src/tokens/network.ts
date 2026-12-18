/**
 * Canonical HEARTLAND network config.
 * Single source of truth for all cross-domain navigation and footer links.
 *
 * To add a new subdomain: append an entry here, bump @heartland/ui version,
 * then review consumer pins, custom links and vendored copies separately.
 */

export type HeartlandSiteId =
  | 'home'
  | 'app'
  | 'scoring'
  | 'guide'
  | 'atlas'
  | 'redcap'
  | 'synthetic'
  | 'fhir';

export interface HeartlandNetworkEntry {
  id: HeartlandSiteId;
  label: string;
  shortLabel: string;
  url: string;
  tagline: string;
}

export const HEARTLAND_NETWORK: readonly HeartlandNetworkEntry[] = [
  {
    id: 'home',
    label: 'The Protocol',
    shortLabel: 'Protocol',
    url: 'https://heartlandprotocol.org',
    tagline: 'Eight-module implementation framework for rural heart failure care.',
  },
  {
    id: 'app',
    label: 'Implementation App',
    shortLabel: 'App',
    url: 'https://app.heartlandprotocol.org',
    tagline: 'Clinical implementation companion with fictional cases for learning and workflow rehearsal.',
  },
  {
    id: 'scoring',
    label: 'Risk Score Explorer',
    shortLabel: 'Scoring',
    url: 'https://scoring.heartlandprotocol.org',
    tagline: 'Explore the proposed score with synthetic examples. It has not been validated against clinical outcomes.',
  },
  {
    id: 'guide',
    label: 'Pocket Guide',
    shortLabel: 'Guide',
    url: 'https://guide.heartlandprotocol.org',
    tagline: 'Educational reference cards for medication and escalation workflows.',
  },
  {
    id: 'atlas',
    label: 'Rural Cardiology Desert Atlas',
    shortLabel: 'Atlas',
    url: 'https://atlas.heartlandprotocol.org',
    tagline: 'Explore county-level indicators. Confirm local staffing and referral availability separately.',
  },
  {
    id: 'redcap',
    label: 'REDCap Template',
    shortLabel: 'REDCap',
    url: 'https://redcap.heartlandprotocol.org',
    tagline: 'Sample data collection instruments for local review and synthetic testing.',
  },
  {
    id: 'synthetic',
    label: 'Synthetic Cohort',
    shortLabel: 'Synthetic',
    url: 'https://synthetic.heartlandprotocol.org',
    tagline: 'Python generator for synthetic heart failure cohorts with rural variables.',
  },
  {
    id: 'fhir',
    label: 'FHIR IG',
    shortLabel: 'FHIR',
    url: 'https://fhir.heartlandprotocol.org',
    tagline: 'Explore FHIR profiles and synthetic examples for testing data exchange.',
  },
] as const;

/** Shared destinations. The original zenodo key stays tied to the V3.3 archive. */
export const HEARTLAND_EXTERNAL_LINKS = {
  resources: 'https://heartlandprotocol.org/implementation#resources',
  toolkitV341: 'https://doi.org/10.5281/zenodo.23076249',
  zenodo: 'https://doi.org/10.5281/zenodo.19101219',
  osf: 'https://doi.org/10.17605/OSF.IO/YUSGH',
  cureus: 'https://doi.org/10.7759/cureus.104817',
  // Legacy directory link only. The article is identified by the Cureus DOI.
  medrxiv: 'https://www.medrxiv.org/',
  orcid: 'https://orcid.org/0009-0009-1099-5690',
  email: 'mailto:vickymuller@heartlandprotocol.org',
  githubOrg: 'https://github.com/vickymuller-md',
} as const;

export function findSite(id: HeartlandSiteId): HeartlandNetworkEntry {
  const entry = HEARTLAND_NETWORK.find((s) => s.id === id);
  if (!entry) throw new Error(`Unknown HEARTLAND site id: ${id}`);
  return entry;
}
