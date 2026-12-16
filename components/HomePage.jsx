// The public homepage at https://ruhua.vercel.app/, rendered into the HTML at
// build time so search engines that don't run JavaScript (Bing, and ChatGPT
// search through it) can read it.
//
// The same URL is also what the iOS app loads (capacitor.config.json
// server.url), so pages/index.jsx swaps this page for the app inside the
// native app. Keep it out of the app's way: no analytics here (the privacy
// policy says / has none), and the root keeps id="landing" so the inline
// check in pages/index.jsx can hide it before first paint.
//
// Facts follow the App Store text (marketing-1.3/appstore-1.5-text.md) and the
// support page (components/SupportPage.jsx), which is checked against the app
// code. Painting and figure counts come from lib/paintings.js.

import Image from 'next/image';
import Link from 'next/link';
import { APP_STORE_URL } from '../lib/paintingPages';
import { Footer } from './PaintingSite';
import s from './PaintingSite.module.css';

export const FAQ = [
  ['What is RuHua?', (n, f) =>
    `RuHua (入画, "into the painting") is an iPhone and iPad app that puts your face into classical Chinese paintings. You take one selfie and pick a figure in one of ${n} paintings (${f} figures in all, from the Tang to the Qing dynasty). The app paints your face as a gongbi-style (fine-brush) portrait and sets it in that figure's place.`],
  ['Is RuHua free?', () =>
    'RuHua is free to download, and new users get 3 free portraits with no account to sign up for. After that you buy credits in packs of 5, 20 or 60; each portrait uses one credit, and a credit is only used when a portrait actually comes out.'],
  ['Does it work on iPad?', () =>
    'Yes. RuHua runs on iPhone and iPad, with a wider layout on iPad.'],
  ['Is there an Android version?', () =>
    'Not yet. RuHua is on iPhone and iPad only.'],
  ['Which paintings can I put myself in?', (n, f, paintings) =>
    `There are ${n} paintings and ${f} figures, including ${paintings.slice(0, 4).map(p => p.titleEn).join(', ')}, the Ming imperial portraits and Li Song's Skeleton Puppet Show. Front-facing, three-quarter and profile figures all work.`],
  ['How long does it take?', () =>
    'The first portrait from a new selfie takes about 20–30 seconds. Putting the same selfie into other paintings or figures is much quicker, because the portrait is kept and reused.'],
  ['What happens to my selfie?', () =>
    'Your selfie is sent to a third-party AI service, aimlapi.com, which keeps request data for up to 2 months only so results can be retrieved; it is not used for training. Requests to the Seedream model are processed in China. RuHua does not keep a copy of your selfie on its own servers. The privacy policy has the full details.'],
];

export function faqJsonLd(paintings) {
  const n = paintings.length;
  const f = paintings.reduce((sum, p) => sum + p.figureCount, 0);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'en',
    mainEntity: FAQ.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a(n, f, paintings) },
    })),
  };
}

export default function HomePage({ paintings }) {
  const n = paintings.length;
  const f = paintings.reduce((sum, p) => sum + p.figureCount, 0);

  return (
    <div id="landing" className={s.page} lang="en">
      <div className={s.inner}>
        <nav className={s.nav}>
          <span className={s.brand}>入画 RuHua</span>
          <span>
            <Link href="/paintings">Paintings</Link> · <Link href="/support">Support</Link> · <a href="#zh" hrefLang="zh-Hans">中文</a>
          </span>
        </nav>

        <header className={s.header}>
          <h1>Put your face into a classical Chinese painting</h1>
          <p className={s.alt}>RuHua: Chinese Painting Selfie · 入画</p>
        </header>

        <div className={s.content}>
          <p>
            RuHua (入画, &ldquo;into the painting&rdquo;) turns one selfie into a gongbi (fine-brush)
            portrait and places you inside a classical Chinese painting as one of its figures.
            Your skin tone is matched to the painted figures and the aged silk, so you look like
            you were painted there. {n} paintings and {f} characters, from the Tang to the Qing dynasty.
          </p>
          <p><a className={s.button} href={APP_STORE_URL}>Download RuHua on the App Store</a></p>
          <p className={s.small}>Free to download · 3 free portraits, no account · iPhone and iPad</p>
          <p className={s.phBadge}>
            <a href="https://www.producthunt.com/products/ruhua?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ruhua" target="_blank" rel="noopener noreferrer">
              {/* External SVG from Product Hunt; plain img so it shows the live vote count. */}
              <img
                alt="RuHua · 入画 - Put your selfie inside a classical Chinese painting | Product Hunt"
                width="250"
                height="54"
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1340734&theme=light"
              />
            </a>
          </p>
        </div>

        <figure className={s.figure}>
          <Image
            src="/press/before-after.jpg"
            alt="A selfie, the gongbi-style portrait RuHua paints from it, and that portrait placed in Li Song's Skeleton Puppet Show"
            width={2000}
            height={1120}
            sizes="(max-width: 760px) 100vw, 720px"
          />
        </figure>

        <div className={s.content}>
          <h2>How it works</h2>
          <ol>
            <li>Pick a painting and a character.</li>
            <li>Take one front-facing selfie.</li>
            <li>RuHua paints your face as a gongbi portrait, hair pulled back, and sets it in that figure&rsquo;s place. The figure keeps its hairstyle and clothes from the painting.</li>
          </ol>

          <h2>Features</h2>
          <ul>
            <li>{n} classical Chinese paintings and {f} characters, from Tang court ladies to Ming emperors and empresses and snowy winter scenes.</li>
            <li>Front-facing, three-quarter and profile figures all work.</li>
            <li>Save the full scene, or a round or square avatar for social media.</li>
            <li>Every painting and figure comes with a short description in English and Chinese.</li>
            <li>A wider layout on iPad.</li>
          </ul>

          <h2>The paintings</h2>
          <ul className={s.paintingList}>
            {paintings.map(p => (
              <li key={p.slug}>
                <Link href={`/paintings/${p.slug}`}>{p.titleEn}</Link> ({p.titleZh}) · {p.dynastyEn}
              </li>
            ))}
          </ul>

          <h2>Privacy</h2>
          <p>
            No account or sign-up. Your selfie is sent to a third-party AI service only to paint the
            portrait, and RuHua does not keep a copy on its own servers. The AI service keeps request
            data for up to 2 months so results can be retrieved; it is not used for training. Your most
            recent selfie is cached on your device. Details are in the <Link href="/privacy">privacy policy</Link>.
          </p>

          <h2>Questions</h2>
          {FAQ.map(([q, a]) => (
            <section key={q}>
              <h3>{q}</h3>
              <p>{a(n, f, paintings)}</p>
            </section>
          ))}
          <p className={s.small}>More answers on the <Link href="/support">support page</Link>.</p>

          <section id="zh" lang="zh-Hans" className={s.cta}>
            <h2>入画：一张自拍，变成工笔画中人</h2>
            <p>
              入画会把你的自拍画成一幅工笔肖像，再放进一幅中国传世名画里，成为画中的一个人物。
              肤色会和画中人物、古绢底色自动匹配。共 {n} 幅名画、{f} 个人物，从唐代到清代；正脸、侧脸的人物都能入画。
            </p>
            <p>免费下载，新用户免费体验 3 次，不用注册账号。支持 iPhone 和 iPad。</p>
            <a className={s.button} href={APP_STORE_URL}>在 App Store 下载入画</a>
            <p className={s.small}>
              <Link href="/zh/paintings">全部画作介绍</Link> · <Link href="/zh/support">帮助与常见问题</Link> · <Link href="/privacy">隐私政策</Link>
            </p>
          </section>
        </div>
        <Footer />
      </div>
    </div>
  );
}
