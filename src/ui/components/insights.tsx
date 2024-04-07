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
      {/* cloudflare insights */}
      <script
        defer
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token": "58f34c2803b249e7a010b8bc64951c9d"}'
      ></script>

      {/* lemonsqueezy payment */}
      <script src="https://assets.lemonsqueezy.com/lemon.js" defer></script>
    </>
  );
}
