import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { AiOutlineMail, AiFillTwitterCircle } from "react-icons/ai";

import { Locale, i18n } from "@/lib/i18n/dictionary";
import Insights from "@/src/ui/components/insights";
import Navbar from "@/src/ui/components/navbar/Navbar";
import { Title } from "@/src/types/constant";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export const metadata: Metadata = {
  title: {
    template: `%s | ${Title}`,
    default: Title,
  },
  description:
    "BitBear Studio is dedicated to developing fun software and services for users worldwide.",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "zh-CN": "/zh-CN",
    },
  },
  icons: {
    icon: "/favicon.png",
  },
  keywords: ["ai", "openai", "telegram", "translator", "bot"],
  openGraph: {
    type: "website",
    locale: "zh-CN",
    determiner: "a",
    title: Title,
    emails: "admin@bitbear.net",
    siteName: Title,
    alternateLocale: "en_US",
    images: "https://assets.bitbear.net/bitbear-ogimage.jpg",
    url: "https://bitbear.net",
    countryName: Title,
  },
  twitter: {
    card: "summary_large_image",
    site: "@site",
    creator: "@creator",
    images: "https://assets.bitbear.net/bitbear-ogimage.jpg",
  },
  appleWebApp: {
    statusBarStyle: "black-translucent",
    capable: true,
    title: Title,
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
    url: true,
  },
  creator: Title,
  publisher: Title,
  // robots: {
  //   googleBot: {},
  // },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  generator: "Next.js",
  authors: {
    name: Title,
    url: "https://bitbear.net",
  },
  applicationName: Title,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const year = new Date();

  const CardIcon = ({ src, className }: { src: string; className?: any }) => {
    return <img src={src} className={cn("h-12", className)}></img>;
  };

  return (
    <html lang={params.lang} data-theme="light">
      <head>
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
      </head>
      <body className={inter.className}>
        <>
          <Navbar params={params} />
          <div className={"max-w-4xl px-2 lg:container mx-auto"}>
            <main className="flex flex-col justify-between">{children}</main>
          </div>
          <footer>
            <div
              className={
                "max-w-4xl px-4 lg:container mx-auto mt-9 text-center text-xs"
              }
            >
              <div className={"mt-2"}></div>
              <div className={"mt-2"}>
                <AiOutlineMail className={"inline"} />
                &nbsp;
                <Link href={"mailto:admin@bitbear.net"}>admin@bitbear.net</Link>
                &nbsp;&nbsp;&nbsp;
                <Link href={"https://t.me/bitbear_channel"} target={"_blank"}>
                  <img
                    src={"/logos/telegram.svg"}
                    width={"18"}
                    alt={"telegram"}
                    className={"inline-block mr-1"}
                  />
                  Telegram channel
                </Link>
                &nbsp;&nbsp;&nbsp;
                <Link href={"https://x.com/moli520"} target={"_blank"}>
                  <AiFillTwitterCircle
                    className={"inline-block mr-1"}
                    size={20}
                    color={"#1DA1F2"}
                  />
                  <span className={"font-bold"}>Twitter(𝕏)</span>
                </Link>
              </div>

              <div className="mt-2">
                <span color="muted">
                  Copyright © {year.getFullYear()} BitBear Studio
                </span>
              </div>

              <div className="mt-2 flex gap-1 content-start">
                <div className="grow"></div>
                <div className="grow-0">
                  <CardIcon src="/assets/alipay.png" />
                </div>
                <div className="grow-0">
                  <CardIcon src="/assets/mastercard.png" />
                </div>
                <div className="grow-0">
                  <CardIcon src="/assets/visacard.png" />
                </div>
                <div className="grow-0">
                  <CardIcon src="/assets/usdt.png" className={"h-8 mt-2"} />
                </div>
                <div className="grow"></div>
              </div>
            </div>
            <div></div>
          </footer>
        </>
      </body>
      <Insights />
    </html>
  );
}
