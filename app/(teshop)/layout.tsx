"use client";

import { Toaster } from "@/src/ui/components/ui/toaster";
import Script from "next/script";
import "../globals.css";
import "./teshop.css";
import { GoogleAnalytics } from "@/src/ui/components/insights";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
      ></meta>
      <head></head>
      <body>
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
          onLoad={() => {
            console.info("telegram web app in onLoad()");
            if (window.Telegram) {
              window.Telegram.WebApp.ready();
              window.Telegram.WebApp.disableVerticalSwipes();
              window.Telegram.WebApp.expand();
              console.log("Telegram Web App ready");
            }
          }}
        />
        <Script id="window-on-load">
          {` window.addEventListener("load", function () {
              console.log("all ready load.");
              window.Telegram.WebApp.ready();
              window.Telegram.WebApp.disableVerticalSwipes();
              window.Telegram.WebApp.expand();
              console.log("Telegram Web App ready.");
            });`}
        </Script>
        <main>{children}</main>
        <Toaster />
        <GoogleAnalytics id="G-5LLE14W192" />
      </body>
    </html>
  );
}
