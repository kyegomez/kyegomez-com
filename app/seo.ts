export const siteConfig = {
  name: 'Kye Gomez',
  title: 'Kye Gomez | Founder & CEO of Swarms, AI Keynote Speaker',
  description:
    'Kye Gomez is the founder & CEO of Swarms, multi-agent AI infrastructure used at 40% of the Fortune 500. AI keynote speaker. Featured in Forbes.',
  url: 'https://kyegomez.com',
  tagline: 'Founder & CEO of Swarms · AI Keynote Speaker',
  photo: '/kye-gomez-400.jpg',
  xHandle: '@KyeGomezB',
  pressEmail: 'kye@swarms.world',
  linkedin: 'https://www.linkedin.com/in/kye-gomez/',
  email: 'kye@swarms.world',
};

export function absoluteUrl(path = '') {
  if (!path) {
    return siteConfig.url;
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`;
}

type OgImageOptions = { title: string; subtitle?: string; kicker?: string };

/** Absolute URL of a generated 1200x630 social image for a page. */
export function ogImageUrl({ title, subtitle, kicker }: OgImageOptions) {
  const params = new URLSearchParams({ title });
  if (subtitle) params.set('subtitle', subtitle);
  if (kicker) params.set('kicker', kicker);
  return absoluteUrl(`/og?${params.toString()}`);
}

/** Open Graph image entry with the dimensions crawlers expect. */
export function ogImage(options: OgImageOptions & { alt?: string }) {
  return {
    url: ogImageUrl(options),
    width: 1200,
    height: 630,
    alt: options.alt ?? options.title,
  };
}

export const defaultOgImage = ogImage({
  title: siteConfig.name,
  subtitle: siteConfig.tagline,
  alt: 'Kye Gomez, Founder and CEO of Swarms',
});
