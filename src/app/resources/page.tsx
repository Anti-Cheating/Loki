import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { PageScrollReveal } from '@/components/layout/PageScrollReveal';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { getAllArticles, articleImage } from '@/lib/resources';

export const metadata: Metadata = {
  title: 'Resources | Trueyy Interview Integrity',
  description: 'Plain, useful reading on interview integrity and modern remote hiring. Guides on detecting AI-assisted answers, GDPR compliance, and running a fair process.',
  alternates: { canonical: 'https://www.trueyy.com/resources' },
  openGraph: {
    title: 'Resources | Trueyy Interview Integrity',
    description: 'Plain, useful reading on interview integrity and modern remote hiring. Guides on detecting AI-assisted answers, GDPR compliance, and running a fair process.',
    url: 'https://www.trueyy.com/resources',
    siteName: 'Trueyy',
    type: 'website',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/opengraph-image'],
    title: 'Resources | Trueyy',
    description: 'Guides on detecting AI cheating, GDPR compliance, and running a fair remote interview process.',
  },
};

export default async function ResourcesPage() {
  const posts = await getAllArticles();

  // Always feature the latest published article. getAllArticles() returns
  // posts sorted newest-first (by date), so posts[0] is the most recent —
  // each new blog we publish auto-promotes to the highlight.
  const featured = posts[0];
  const gridPosts = posts.slice(1);

  const articleListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Trueyy Resources — Interview Integrity Guides',
    itemListElement: posts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Article',
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        author: { '@type': 'Organization', name: p.author },
        publisher: { '@type': 'Organization', name: 'Trueyy', url: 'https://www.trueyy.com' },
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleListSchema) }} />
      <BreadcrumbJsonLd items={[{ name: 'Home', href: '/' }, { name: 'Resources', href: '/resources' }]} />
      <Navbar />
      <main id="main-content">
        <section className="page-hero">
          <div className="wrap">
            <p className="crumb reveal"><Link href="/">Home</Link> / <span>Resources</span></p>
            <span className="kicker reveal">Resources</span>
            <h1 className="display reveal" data-d="1">
              Hire fair. <span className="tx-gradient">Stay sharp.</span>
            </h1>
            <p className="lead reveal" data-d="2" style={{ marginTop: '22px' }}>
              Plain, useful reading on interview integrity and modern remote hiring. No fluff, no scare tactics, just what is actually changing and what you can do about it.
            </p>
          </div>
        </section>

        <section className="section--tight">
          <div className="wrap">
            <article className="post-feature reveal">
              <img className={`post-thumb${featured?.image ? '' : ' post-thumb--cover'}`} src={featured ? articleImage(featured.slug, featured.image) : undefined} alt={featured?.title} width={1672} height={941} loading="lazy" />
              <div className="post-body">
                <span className="post-cat">{featured?.category}</span>
                <h3>{featured?.title}</h3>
                <p className="muted">{featured?.excerpt}</p>
                <p className="post-meta">{featured?.readTime}</p>
                <Link className="btn btn--ghost" style={{ marginTop: '22px', alignSelf: 'flex-start' }} href={`/resources/${featured?.slug}`}>
                  Read the article <span className="arw">&rarr;</span>
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="section--tight">
          <div className="wrap">
            <div className="post-grid">
              {gridPosts.map((p, i) => (
                <Link key={p.slug} className="post-card reveal" href={`/resources/${p.slug}`} data-d={String((i % 3) + 1)}>
                  <img className={`post-thumb${p.image ? '' : ' post-thumb--cover'}`} src={articleImage(p.slug, p.image)} alt={p.title} width={1672} height={941} loading="lazy" />
                  <div className="post-body">
                    <span className="post-cat">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <p className="post-meta">{p.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="cta-band reveal">
              <div className="glow" />
              <h2 className="h2" style={{ marginBottom: '16px' }}>Want this in your inbox?</h2>
              <p className="lead" style={{ margin: '0 auto 28px' }}>
                One useful note a month on interview integrity and hiring. No spam, easy to leave anytime.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageScrollReveal />
    </>
  );
}
