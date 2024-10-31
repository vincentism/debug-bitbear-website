"use client";

import Script from "next/script";

interface GoogleAnalyticsProps {
  id: string;
}
export const GoogleAnalytics = ({ id }: GoogleAnalyticsProps) => {
  return (
    <>
      <Script
        id="google-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="lazyOnload"
      />
      <Script
        id="google-as"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', '${id}');`,
        }}
      />
    </>
  );
};

export function WebsiteInsights() {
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

      <GoogleAnalytics id="G-YH3QVGBDT8" />

      {/* clarity */}
      <Script
        id="clarity"
        dangerouslySetInnerHTML={{
          __html: `(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "mg2ka1n5c6");`,
        }}
      ></Script>
    </>
  );
}
