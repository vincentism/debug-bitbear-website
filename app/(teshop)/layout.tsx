"use client";

import { Toaster } from "@/src/ui/components/ui/toaster";
import Script from "next/script";
import "../globals.css";
import "./teshop.css";
import { GoogleAnalytics } from "@/src/ui/components/insights";
import { useTranslation } from "react-i18next";

import "@/lib/i18n/i18n"; // i18n的翻译初始化
import { useEffect } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { i18n } = useTranslation();

  useEffect(() => {
    i18n.changeLanguage(
      window.navigator.language.includes("zh") ? "zh" : "en",
      (err) => {
        if (err) console.error("i18n changeLanguage error:", err);
      }
    );
    console.info("Current language:", i18n.language);
  }, []);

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
