import { Html, Head, Main, NextScript } from "next/document";

export default function Document({ __NEXT_DATA__ }) {
  // The Chinese painting pages live under /zh; everything else is English.
  const lang = __NEXT_DATA__?.page?.startsWith('/zh') ? 'zh-Hans' : 'en';
  const isHome = __NEXT_DATA__?.page === '/';
  return (
    <Html lang={lang}>
      <Head>
        {/* viewport-fit=cover is required for env(safe-area-inset-*) to
            resolve to real values instead of silently defaulting to 0 --
            without it, the credits balance badge's safe-area positioning
            (see pages/RuHua.jsx) has no real inset to work with, since the
            WebView isn't rendering edge-to-edge in the first place. */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* Google Search Console ownership check for https://ruhua.vercel.app */}
        {/* Safari's "Open in App Store" banner on iPhone/iPad. It doesn't show
            inside the iOS app's own WebView. */}
        <meta name="apple-itunes-app" content="app-id=6788152543" />
        <meta name="google-site-verification" content="2Cf7GYcKx9vqraaAnRVBjYV-FJtNETyTnNhjs1aj82s" />
        {/* Pinterest website claim for the RuHua business account */}
        <meta name="p:domain_verify" content="fdc4b7fd4ab0d0aa59f34503312d718f" />
        {/* The homepage (/) is also the iOS app's start page. Inside the app
            (Capacitor's native bridge is injected at document start), or with
            ?app in the URL, mark <html> before first paint so the server-
            rendered homepage stays hidden; pages/index.jsx then shows the app. */}
        {isHome && (
          <>
            <script dangerouslySetInnerHTML={{ __html: "(function(){try{var c=window.Capacitor;if((c&&c.isNativePlatform&&c.isNativePlatform())||/[?&]app(=|&|$)/.test(location.search)){document.documentElement.classList.add('ruhua-app')}}catch(e){}})();" }} />
            <style dangerouslySetInnerHTML={{ __html: 'html.ruhua-app #landing{display:none}' }} />
          </>
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
