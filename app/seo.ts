export const siteConfig = {
  name: 'Kye Gomez',
  title: 'Kye Gomez | Founder & CEO of Swarms, AI Keynote Speaker',
  description:
    'Kye Gomez is the founder & CEO of Swarms, multi-agent AI infrastructure used at 40% of the Fortune 500. AI keynote speaker. Featured in Forbes.',
  url: 'https://kyegomez.com',
  ogImage: '/og?title=Kye%20Gomez',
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
