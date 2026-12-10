export const siteUrl = 'https://www.tensr.xyz';

export const github = {
  owner: 'tensr-xyz',
  repo: 'tensr-landing-ui',
  branch: 'main',
} as const;

/** Public profiles for Organization.sameAs (footer LinkedIn + X + GitHub org). */
export const socialLinks = [
  'https://www.linkedin.com/company/tensr-xyz',
  'https://x.com/TensrXYZ',
  'https://github.com/tensr-xyz',
] as const;

export function githubDocsUrl(filePath: string) {
  return `https://github.com/${github.owner}/${github.repo}/blob/${github.branch}/content/docs/${filePath}`;
}

export function pageCanonical(path: string) {
  if (path === '/' || path === '') return siteUrl;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
