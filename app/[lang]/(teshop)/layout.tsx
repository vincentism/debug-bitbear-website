"use client";

import { Toaster } from "@/src/ui/components/ui/toaster";
import "../../globals.css";
import "./teshop.css";
import Script from "next/script";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head></head>
      <body>
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
          onLoad={() => {
            if (window.Telegram) {
              window.Telegram.WebApp.ready();
              console.log("Telegram Web App ready");
            }
          }}
        />
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
