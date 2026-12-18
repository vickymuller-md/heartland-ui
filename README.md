# @heartland/ui

Shared header, footer, logo, and design tokens for the HEARTLAND Protocol network of sites.

## Release candidate 0.3.0-rc.1

This candidate adds an implementation resources link to the default network menu and footer. It keeps eight site identifiers and separates research archives from educational tools. Install the GitHub tag `v0.3.0-rc.1` for this candidate. Custom navigation and vendored copies are reviewed separately.

### Review in isolation

From the package root, copy the source and lockfile into a temporary directory. This leaves any existing `dist/` intact. The build emits both entry points before the rendering tests run.

```bash
review="$(mktemp -d)"
cp -R src tests README.md package.json package-lock.json tsconfig.json tsup.config.ts "$review/"
(
  set -e
  cd "$review"
  npm ci --ignore-scripts --no-audit --no-fund
  npm run typecheck
  npm run build
  npm test
  npm pack --ignore-scripts --dry-run
)
```

For visual review, run `npm pack --ignore-scripts` in the built temporary copy and install that local tarball in a disposable consumer copy. Check the default menu, a custom menu, the footer, scroll access on a narrow screen and the resource destination. Pin each consumer to its approved GitHub tag or commit.

## Usage

### Next.js 16 / React 19

In your root layout (`app/layout.tsx`):

```tsx
import { Masthead, Colophon } from '@heartland/ui';
import '@heartland/ui/css/theme.css';

const siteVersion = process.env.NEXT_PUBLIC_SITE_VERSION;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Masthead currentSite="app" cta={{ label: 'Sign in', href: '/login' }} />
        <main>{children}</main>
        <Colophon currentSite="app" version={siteVersion} />
      </body>
    </html>
  );
}
```

### Tailwind v4

Import the theme once in your `globals.css` (alongside `@import "tailwindcss"`):

```css
@import 'tailwindcss';
@import '@heartland/ui/css/theme.css';
```

This exposes the HEARTLAND palette as `bg-terminal`, `text-cool`, `border-grid`, etc.

## The 8 sites

```ts
import { HEARTLAND_NETWORK, HEARTLAND_EXTERNAL_LINKS, findSite } from '@heartland/ui/tokens/network';

const resourceLink = HEARTLAND_EXTERNAL_LINKS.resources;
```

| id | URL | Purpose |
|-|-|-|
| `home` | https://heartlandprotocol.org | Umbrella domain / protocol overview |
| `app` | https://app.heartlandprotocol.org | Clinical implementation companion with fictional examples |
| `scoring` | https://scoring.heartlandprotocol.org | Proposed point score and calculator. Zod checks inputs. Clinical prediction remains unvalidated. |
| `guide` | https://guide.heartlandprotocol.org | Offline pocket reference |
| `atlas` | https://atlas.heartlandprotocol.org | US cardiology access atlas |
| `redcap` | https://redcap.heartlandprotocol.org | REDCap instruments |
| `synthetic` | https://synthetic.heartlandprotocol.org | Synthetic HF cohort generator |
| `fhir` | https://fhir.heartlandprotocol.org | FHIR Implementation Guide |

[Implementation resources](https://heartlandprotocol.org/implementation#resources) is a page on the home site. The `resources` link keeps the eight existing site IDs intact. Custom `navItems` replace the default menu. Use the shared link explicitly there when needed.

The archive keys identify specific records. `toolkitV341` links to the [v3.4.1 archive](https://doi.org/10.5281/zenodo.23076249). The existing `zenodo` key continues to identify the [earlier v3.3 archive](https://doi.org/10.5281/zenodo.19101219). The OSF project record and Cureus article are separate references. None of these records identifies this UI candidate.

## Masthead props

| Prop | Type | Notes |
|-|-|-|
| `currentSite` | `HeartlandSiteId` | **Required.** Identifies the site for wordmark + active state. |
| `navItems` | `MastheadNavItem[]` | Optional center nav. Omit to get the default network switcher. |
| `cta` | `MastheadCta` | Optional primary action on the right. |
| `wordmark` | `ReactNode` | Override the wordmark text. Defaults to `Heartland · <shortLabel>`. |
| `homeHref` | `string` | Override the logo-click target. |

## Colophon props

| Prop | Type | Notes |
|-|-|-|
| `currentSite` | `HeartlandSiteId` | **Required.** |
| `extraBlocks` | `ColophonBlock[]` | Site-specific blocks (Package, Platform) shown before Research + Network. |
| `description` | `ReactNode` | Override the brand paragraph. |
| `legal` | `ReactNode` | Override the clinical/legal microcopy. |
| `version` | `string` | Version of the consuming site shown in the copyright bar. |
| `archive` | `ColophonLink` | Separate software archive with its own version label and link. |

## Adding a new subdomain

Update the identifier union, network list and tests together. Review package and lockfile versions before preparing a release. Each consumer needs a separate upgrade after release. A vendored copy needs a separate refresh.

## Software preservation

Software Heritage snapshot (archived 2026-08-25): [`swh:1:snp:b9946c447fd60f657f0755bf028e1878f6e40874`](https://archive.softwareheritage.org/swh:1:snp:b9946c447fd60f657f0755bf028e1878f6e40874/)

The identifier refers only to the historical snapshot captured on that date. Archival confers no endorsement or clinical validation.

## License

The UI code is licensed under MIT. © Vicky Muller Ferreira, MD. Check each linked publication, dataset or tool for its own license and reuse terms.
