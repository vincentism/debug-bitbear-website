"use client";

import "../../globals.css";
import Script from "next/script";
import Link from "next/link";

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
        />

        <main>{children}</main>

        <footer className="fixed bottom-0 left-0 w-full bg-background px-4 py-2 shadow-lg flex justify-around">
          <Link href="/groups">
            <a className="text-center">
              <div>群聊</div>
            </a>
          </Link>
          <Link href="/plans">
            <a className="text-center">
              <div>套餐</div>
            </a>
          </Link>
          <Link href="/help">
            <a className="text-center">
              <div>帮助</div>
            </a>
          </Link>
        </footer>
      </body>
    </html>
  );
}
