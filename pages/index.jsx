import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import { SITE_URL, OG_IMAGE, APP_JSON_LD, getPaintingPages } from '../lib/paintingPages';
import HomePage, { faqJsonLd } from '../components/HomePage';

// Disable SSR — the app uses browser APIs (camera, canvas)
const RuHua = dynamic(() => import('./RuHua'), { ssr: false });

// This URL serves two things:
// - In a browser (and to search engines): the homepage in components/HomePage.jsx,
//   rendered into the HTML at build time.
// - Inside the iOS app, which loads this URL (capacitor.config.json server.url):
//   the app itself. An inline script in pages/_document.js marks <html> with
//   "ruhua-app" before first paint so the homepage never flashes in the app,
//   and the effect below swaps it for the app. Adding ?app to the URL opens the
//   app in a browser too, for testing.
const TITLE = 'RuHua: Chinese Painting Selfie – Put Your Face in Ancient Chinese Art (iPhone, iPad)';
const DESCRIPTION = 'RuHua turns a selfie into a gongbi portrait inside classical Chinese paintings: 15 paintings, 55 characters, Tang to Qing. Hanfu avatar, free on iPhone and iPad.';

export function getStaticProps() {
  return {
    props: {
      paintings: getPaintingPages().map(p => ({
        slug: p.slug,
        titleEn: p.titleEn,
        titleZh: p.titleZh,
        dynastyEn: p.dynastyEn,
        figureCount: p.figures.length,
      })),
    },
  };
}

export default function Home({ paintings }) {
  const [inApp, setInApp] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains('ruhua-app')) {
      setInApp(true);
      return;
    }
    // Backstop in case the inline check ran before the native bridge was ready.
    let alive = true;
    import('@capacitor/core')
      .then(({ Capacitor }) => {
        if (alive && Capacitor.isNativePlatform()) {
          root.classList.add('ruhua-app');
          setInApp(true);
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={SITE_URL + '/'} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={SITE_URL + '/'} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_JSON_LD) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(paintings)) }} />
      </Head>
      {inApp ? <RuHua /> : <HomePage paintings={paintings} />}
    </>
  );
}
