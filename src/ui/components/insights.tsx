import Script from "next/script";

export default function Insights() {
  return (
    <>
      {/* crisp */}
      <Script
        id="crisp-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.$crisp = []; 
    window.CRISP_WEBSITE_ID = "9b348948-dcbe-4fc2-80b4-cffd5db9c0db";`,
        }}
      />
      <Script
        id="crisp-chat"
        src="https://client.crisp.chat/l.js"
        strategy="lazyOnload"
      />

      {/* lemonsqueezy payment */}
      <script src="https://assets.lemonsqueezy.com/lemon.js" defer></script>

      {/* Google tag (gtag.js) */}
      <script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-YH3QVGBDT8"
      ></script>
      <Script
        id="google-as"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-YH3QVGBDT8');`,
        }}
      />
    </>
  );
}
