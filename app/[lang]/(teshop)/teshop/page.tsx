import Script from "next/script";

export default function Page() {
  return (
    <>
      <h1>Hello, Home page!22</h1>
      <Script
        dangerouslySetInnerHTML={{
          __html: `Telegram.WebApp.MainButton.show();`,
        }}
      />
    </>
  );
}
