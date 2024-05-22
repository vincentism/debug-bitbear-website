import "./globals.css";
import { Inter } from "next/font/google";
import Link from "next/link";
import { AiOutlineMail, AiFillTwitterCircle } from "react-icons/ai";

import { Locale, i18n } from "@/lib/i18n/dictionary";
import Insights from "@/src/ui/components/insights";
import Navbar from "@/src/ui/components/navbar/Navbar";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default function RootLayout({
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
        <link rel="icon" href="/favicon.png" sizes="any" />
      </head>
      <body className={inter.className}>
        <>
          <div className={"max-w-4xl lg:container px-2 mx-auto mt-4"}>
            <Navbar />
          </div>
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
                <Link href={"https://twitter.com/moli520"} target={"_blank"}>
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
