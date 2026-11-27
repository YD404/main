import { withBase } from './url';
import type { BaseViewProps, NavLink } from '../components/MuiShell';

interface SiteRoute {
  path: string;
  navLabel: string;
  sitemapLabel?: string;
}

const SITE_ROUTES: SiteRoute[] = [
  { path: '/profile/', navLabel: 'プロフィール' },
  { path: '/links/', navLabel: 'Links' },
  { path: '/history/', navLabel: 'ログ' },
  { path: '/lifevideo/', navLabel: '影響作品', sitemapLabel: '人生に影響を与えた作品' },
];

export function getNavItems(): NavLink[] {
  return SITE_ROUTES.map(({ path, navLabel }) => ({
    href: withBase(path),
    label: navLabel,
  }));
}

export function getSitemapItems(): NavLink[] {
  return SITE_ROUTES.map(({ path, navLabel, sitemapLabel }) => ({
    href: withBase(path),
    label: sitemapLabel ?? navLabel,
  }));
}

export function getShellProps(currentPath: string): BaseViewProps {
  return {
    homeHref: withBase('/'),
    navItems: getNavItems(),
    currentPath,
  };
}
