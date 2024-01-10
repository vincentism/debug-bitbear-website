import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { AiFillHome, AiOutlineMail, AiFillTwitterCircle } from "react-icons/ai";

import LoginButton from "@/ui/LoginButton";
import Provider from "@/ui/Provider";
import { Locale, i18n } from "@/lib/i18n/dictionary";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export const metadata: Metadata = {
  title: "BitBear Studio",
  description:
    "BitBear Studio is dedicated to developing fun software and services for users worldwide.",
  icons: ["/favicon.png"],
};

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const year = new Date();

  return (
    <html lang={params.lang} data-theme="light">
      <body className={inter.className}>
        <>
          <div className={"max-w-4xl container px-2 mx-auto"}>
            <div className="items-center justify-between flex-col flex mt-8">
              <h1 className="text-5xl font-mono font-semibold">
                <Link href="/">BitBear🐻</Link>
              </h1>
              <hr />
            </div>
            <div
              className={
                "flex justify-between p-4 mt-8 rounded-md bg-slate-900"
              }
            >
              <div className=" bg-slate-900">
                <Link href="/">
                  <button className="btn btn-circle btn-outline">
                    <AiFillHome />
                  </button>
                </Link>
              </div>
              <div>
                <Provider>
                  <LoginButton />
                </Provider>
              </div>
            </div>
          </div>
          <div className={"max-w-4xl px-2 container mx-auto"}>
            <main className="flex flex-col justify-between">{children}</main>
          </div>
          <footer>
            <div
              className={
                "max-w-4xl px-4 container mx-auto mt-9 text-center text-xs"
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
            </div>
            <div></div>
          </footer>
        </>
      </body>
    </html>
  );
}
