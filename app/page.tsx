import type { Metadata } from 'next';
import Link from 'next/link';
import { formatDate, getBlogPosts } from './blog/utils';
import { absoluteUrl, defaultOgImage, siteConfig } from './seo';

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: absoluteUrl('/'),
    type: 'profile',
    firstName: 'Kye',
    lastName: 'Gomez',
    username: 'KyeGomezB',
    images: [defaultOgImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [defaultOgImage.url],
  },
};

const SCHOLAR_URL = 'https://scholar.google.com/citations?user=THxlKAUAAAAJ&hl=en';
const scholarPaper = (id: string) =>
  `https://scholar.google.com/citations?view_op=view_citation&hl=en&user=THxlKAUAAAAJ&citation_for_view=THxlKAUAAAAJ:${id}`;

// Source: Google Scholar profile, newest first.
const papers: { title: string; authors: string; venue?: string; year: string; href: string; note?: string }[] = [
  {
    title:
      'The Gomez Character–Line Minimization Theorem: Existence, Bounds, and Uncomputability of Minimal Program Representations',
    authors: 'Kye Gomez',
    year: '2026',
    href: 'https://github.com/kyegomez/Gomez-Minimization-Paper/blob/main/paper.pdf',
  },
  {
    title: 'RouteHub: A Low-Overhead, SDK-Native LLM Gateway for Agentic Workloads',
    authors: 'Kye Gomez, Shryuk Grandhi',
    year: '2026',
    href: 'https://github.com/The-Swarm-Corporation/RouteHub/blob/main/docs/routehub.pdf',
  },
  {
    title: 'GraphWorkflow: A Low-Overhead Compile-Once Graph Execution Engine for Multi-Agent Systems',
    authors: 'Kye Gomez, Adi Chaudhary, Ayaan Gazali, Steve-Dusty',
    year: '2026',
    href: scholarPaper('qjMakFHDy7sC'),
  },
  {
    title: 'AgentRearrange: A General-Purpose Multi-Agent Orchestrator',
    authors: 'Kye Gomez, A. Chaudhary, K. Kuo',
    year: '2026',
    href: scholarPaper('u-x6o8ySG0sC'),
  },
  {
    title: 'OpenMythos: A Theoretical Reconstruction of the Claude Mythos Architecture',
    authors: 'Kye Gomez',
    venue: 'GitHub',
    year: '2026',
    href: scholarPaper('2osOgNQ5qMEC'),
    note: 'Featured in Forbes',
  },
  {
    title: 'A Theory on Value Creation',
    authors: 'Kye Gomez',
    venue: 'SSRN 4968016',
    year: '2024',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4968016',
  },
  {
    title: 'Tree of Thoughts',
    authors: 'Kye Gomez',
    year: '2023',
    href: scholarPaper('9yKSN-GCB0IC'),
  },
  {
    title: 'Multimodal-ToT',
    authors: 'Kye Gomez',
    year: '2023',
    href: scholarPaper('u5HHmVD_uO8C'),
  },
];

// Listed on Scholar without a publication year, so shown as projects.
const projects = [
  {
    title: 'attn_res: Implementation of Attention Residuals',
    href: scholarPaper('zYLM7Y9cAGgC'),
  },
];

const PRESS_EMAIL = siteConfig.pressEmail;

const engagements = [
  { role: 'Keynote speaker', event: 'Met Dhabi', detail: 'Abu Dhabi, UAE · December 10, 2025' },
  { role: 'Keynote speaker', event: 'AI Salon Miami', detail: '2026' },
  { role: 'Invited speaker', event: 'SuperAI', detail: '' },
  { role: 'Invited speaker', event: 'TOKEN2049', detail: '' },
];

const talkTopics = [
  'Swarms of Agents: How Enterprises Actually Use Multi-Agent AI',
  'Who Should Control AI? The Case for Open Source',
  'Builders, Not Degrees: Hiring for the AI Era',
];

const press: { outlet: string; title: string; date?: string; href: string }[] = [
  {
    outlet: 'Forbes',
    title: "Did A 22-Year-Old Dropout Reverse-Engineer The World's Scariest AI?",
    date: 'May 2026',
    href: 'https://www.forbes.com/sites/craigsmith/2026/05/02/a-22-year-old-dropout-just-reverse-engineered-the-worlds-scariest-ai/',
  },
  {
    outlet: 'Decrypt',
    title: "Someone Built an Open-Source 'Theoretical Mythos' to Reverse-Engineer Anthropic's Most Dangerous AI",
    href: 'https://decrypt.co/366745/openmythos-claude-mythos-architecture-open-source-reconstruction',
  },
  {
    outlet: 'MarkTechPost',
    title: 'Meet OpenMythos: An Open-Source PyTorch Reconstruction of Claude Mythos',
    date: 'April 2026',
    href: 'https://www.marktechpost.com/2026/04/19/meet-openmythos-an-open-source-pytorch-reconstruction-of-claude-mythos-where-770m-parameters-match-a-1-3b-transformer/',
  },
  {
    outlet: 'Tech Regard',
    title:
      'A 22-year-old dropout reverse-engineered a feared AI model, exposing how fast open-source AI is catching up to Big Tech labs',
    href: 'https://techregard.com/a-22-year-old-dropout-reverse-engineered-a-feared-ai-model-exposing-how-fast-open-source-ai-is-catching-up-to-big-tech-labs/',
  },
  {
    outlet: 'Refresh Miami',
    title: '18-year-old Miamian Kye Gomez is developing AI to make life less boring',
    href: 'https://refreshmiami.com/news/18-year-old-miamian-kye-gomez-is-developing-ai-to-make-life-less-boring/',
  },
];

export default function HomePage() {
  const latestPost = [...getBlogPosts()].sort((a, b) =>
    new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
  )[0];

  return (
    <div className="page-wrap">
      <section className="page-block">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfilePage',
              name: 'Kye Gomez',
              mainEntity: { '@id': `${siteConfig.url}/#person` },
              isPartOf: { '@id': `${siteConfig.url}/#website` },
              primaryImageOfPage: defaultOgImage.url,
              description: siteConfig.description,
              url: absoluteUrl('/'),
              about: ['AI', 'Multi-agent systems', 'Open-source software'],
            }),
          }}
        />
        <h1 className="page-title">Kye Gomez</h1>
        <p className="hero-tagline">Founder &amp; CEO of Swarms · AI Keynote Speaker · Featured in Forbes</p>
        <p className="page-subtitle">
          Founder &amp; CEO of Swarms Corporation, our mission to build and scale collective super intelligence. My
          research focuses on large-scale multi-agent systems, alternative model architectures and multi-modal models.
          I also founded Agora Labs, an AI research lab.
        </p>
        <p className="hero-reachout">
          Press &amp; speaking:{' '}
          <a href={`mailto:${PRESS_EMAIL}`} className="hero-reachout-link">
            {PRESS_EMAIL}
          </a>
        </p>
        <p className="hero-featured">
          <span>Featured in</span>
          <strong>Forbes</strong>
          <strong>Decrypt</strong>
          <strong>MarkTechPost</strong>
          <strong>Refresh Miami</strong>
        </p>
      </section>

      <section style={{ marginTop: '0.9rem' }}>
        <div className="home-rows">
          <article className="card home-row-card">
            <header className="section-head">
              <div>
                <h2 className="section-title">Experience</h2>
                <p className="section-desc">Companies I have founded</p>
              </div>
            </header>
            <div className="experience-stack">
              <div className="experience-item">
                <div className="experience-head">
                  <h3>Swarms.ai</h3>
                  <span className="experience-role">Founder &amp; CEO</span>
                </div>
                <p>Multi-agent AI research and infrastructure company building production-ready collaborative intelligence.</p>
                <p className="experience-proof">
                  Used by developers at 40% of the Fortune 500 · 800K+ developers · 53K+ GitHub stars · 2B+ agents
                  created
                </p>
                <div className="meta-row">
                  <a className="button subtle" href="https://swarms.ai" target="_blank" rel="noopener noreferrer">
                    Visit swarms.ai
                  </a>
                </div>
              </div>

              <div className="experience-item">
                <div className="experience-head">
                  <h3>Agora Labs</h3>
                  <span className="experience-role">Founder (previously)</span>
                </div>
                <p>AI research lab focused on alternative model architectures.</p>
                <div className="meta-row">
                  <a className="button subtle" href="https://agoralab.ai" target="_blank" rel="noopener noreferrer">
                    Visit agoralab.ai
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className="card home-row-card" id="speaking">
            <header className="section-head">
              <div>
                <h2 className="section-title">Speaking</h2>
                <p className="section-desc">
                  I speak about AI agents in production, open-source AI and what AI means for business and the economy.
                </p>
              </div>
            </header>
            <ul className="row-list">
              {engagements.map((item) => (
                <li key={item.event} className="row-item">
                  <span className="row-label">{item.role}</span>
                  <span className="research-body">
                    <span className="research-title">{item.event}</span>
                    {item.detail && <span className="research-meta">{item.detail}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="subsection-title">Talk topics</h3>
            <ul className="info-list">
              {talkTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <p className="section-cta">
              Book Kye for a keynote, panel or podcast:{' '}
              <a href={`mailto:${PRESS_EMAIL}`} className="hero-reachout-link">
                {PRESS_EMAIL}
              </a>
            </p>
          </article>

          <article className="card home-row-card" id="press">
            <header className="section-head">
              <div>
                <h2 className="section-title">Press</h2>
                <p className="section-desc">Coverage of my work in the media.</p>
              </div>
              <a className="button subtle" href={`mailto:${PRESS_EMAIL}`}>
                Press inquiries
              </a>
            </header>
            <ul className="row-list">
              {press.map((item, index) => (
                <li key={item.href}>
                  <a className="row-item row-link" href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className={index === 0 ? 'press-outlet press-outlet-lead' : 'press-outlet'}>
                      {item.outlet}
                    </span>
                    <span className="research-body">
                      <span className="research-title">{item.title}</span>
                      {item.date && <span className="research-meta">{item.date}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </article>

          <article className="card home-row-card" id="research">
            <header className="section-head">
              <div>
                <h2 className="section-title">My Research</h2>
                <p className="section-desc">
                  Papers on multi-agent systems, model architectures, and economics. Select any title to read it.
                </p>
              </div>
              <a className="button subtle" href={SCHOLAR_URL} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
            </header>
            <ul className="research-list">
              {papers.map((paper) => (
                <li key={paper.title}>
                  <a className="research-item" href={paper.href} target="_blank" rel="noopener noreferrer">
                    <span className="research-year">{paper.year}</span>
                    <span className="research-body">
                      <span className="research-title">{paper.title}</span>
                      <span className="research-meta">
                        {paper.authors}
                        {paper.venue ? ` · ${paper.venue}` : ''}
                        {paper.note ? <strong className="research-note"> · {paper.note}</strong> : null}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <h3 className="subsection-title">Projects</h3>
            <ul className="info-list">
              {projects.map((project) => (
                <li key={project.title}>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="hero-reachout-link">
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </article>

          <article className="card home-row-card">
            <header className="section-head">
              <div>
                <h2 className="section-title">Hobbies</h2>
                <p className="section-desc">What I spend my time on outside of research and building.</p>
              </div>
            </header>
            <ul className="info-list">
              <li>Reading (library of over 1200 books)</li>
              <li>Basketball</li>
              <li>MMA</li>
              <li>Economics</li>
              <li>Go</li>
              <li>DJing (acid techno)</li>
              <li>Hiking</li>
            </ul>
          </article>
        </div>
      </section>

      {latestPost && (
        <section style={{ marginTop: '0.9rem' }}>
          <Link className="latest-post-link" href={`/blog/${latestPost.slug}`}>
            <article className="card latest-post-card">
              <header className="section-head">
                <div>
                  <h2 className="section-title">Latest Post</h2>
                  <p className="section-desc">The most recent essay from my blog.</p>
                </div>
                <span className="latest-post-date">{formatDate(latestPost.metadata.publishedAt)}</span>
              </header>
              <h3 className="latest-post-title">{latestPost.metadata.title}</h3>
              {latestPost.metadata.summary && (
                <p className="latest-post-summary">{latestPost.metadata.summary}</p>
              )}
              <div className="latest-post-cta">Read the latest essay</div>
            </article>
          </Link>
        </section>
      )}
    </div>
  );
}
