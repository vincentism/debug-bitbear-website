"use client";

import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import ThemeIcon from "./togger";
import LoginButton from "@/src/ui/LoginButton";
import { LangProps } from "@/src/types/props";
import "@/lib/i18n/i18n";
import { getDictionary } from "@/lib/i18n/dictionary";

interface Props extends LangProps {}

export default function Navbar({ params }: Props) {
  const { lang } = use(params);
  console.info("Navbar current lang:", lang);
  const dictionary = getDictionary(lang);

  const navBarLinks = [
    // {
    //   name: dictionary?.navbar.home,
    //   url: "/",
    // },
    {
      name: "TransChat Bot",
      url: "/product/transchat",
    },
    {
      name: "YourCopilot",
      url: "/product/yourcopilot",
    },
    // {
    //   name: dictionary.product.ai.reports.name,
    //   url: "/app/reports",
    // },
  ];

  const BrandLogo = () => {
    return (
      <>
        <img alt="" src="/favicon.png" className="h-auto md:w-16 w-12"></img>
      </>
    );
  };

  return (
    <>
      <header className="sticky inset-x-0 top-4 z-50 flex w-full flex-wrap text-sm md:flex-nowrap md:justify-start max-w-4xl lg:container px-2 mx-auto mt-4">
        <nav
          className="relative mx-2 w-full rounded-[36px] border px-4 py-3 backdrop-blur-md dark:border-neutral-700/40 dark:bg-neutral-800/80 dark:backdrop-blur-md md:flex md:items-center md:justify-between md:px-6 md:py-0 lg:px-8 xl:mx-auto shadow-md border-gray-200 bg-slate-50 "
          aria-label="Global"
        >
          <div className="flex items-center justify-between">
            <Link
              className="flex-none rounded-lg text-xl font-bold outline-none ring-zinc-500 focus-visible:ring dark:ring-zinc-200 dark:focus:outline-none"
              href={"/"}
              aria-label="Brand"
            >
              <BrandLogo />
            </Link>
            <div className="ml-auto mr-5 md:hidden">
              <ThemeIcon links={navBarLinks} />
            </div>
          </div>
          <div
            id="navbar-collapse-with-animation" // 与 togger.tsx 中的js联动
            className="hs-collapse hidden grow basis-full overflow-hidden transition-all duration-300 md:block"
          >
            <div className="mt-5 flex flex-col gap-x-0 gap-y-4 md:mt-0 md:flex-row md:items-center md:justify-end md:gap-x-4 lg:gap-x-7 md:gap-y-0 md:ps-7">
              {navBarLinks.map((link) => (
                <Link
                  key={"navbar-" + link.url}
                  href={link.url}
                  className={
                    "rounded-lg text-base font-medium text-neutral-600 outline-none ring-zinc-500 hover:text-neutral-500 focus-visible:ring dark:text-neutral-400 dark:ring-zinc-200 dark:hover:text-neutral-500 dark:focus:outline-none md:py-3 md:text-sm 2xl:text-base"
                  }
                >
                  {link.name}
                </Link>
              ))}

              {/* <LoginButton /> */}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
