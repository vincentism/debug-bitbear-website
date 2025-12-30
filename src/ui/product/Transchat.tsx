import React from "react";
import { AiFillCheckCircle } from "react-icons/ai";
import Link from "next/link";

import { getDictionary } from "@/lib/i18n/dictionary";
import { Button } from "@/src/ui/components/ui/button";

interface Props {
  lang: string;
}

export default async function TransChat(props: Props) {
  const dictionary = await getDictionary(props.lang);
  const languages =
    dictionary && Object.values(dictionary?.product.bot.translate.lang);
  const chromePreview = dictionary?.product.bot.translate.chrome_preview;

  return (
    <div className={""}>
      <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-semibold">
            {chromePreview?.badge}
          </span>
          <span className="font-semibold">{chromePreview?.title}</span>
        </div>
        <p className="mt-2">{chromePreview?.description}</p>
      </div>
      <div
        className={
          "shadow-lg hover:shadow-2xl border-2 transition duration-300 ease-in-out bg-local overflow-hidden w-full md:h-96 xs:h-auto p-8 bg-white rounded-md mt-4"
        }
      >
        <div className="md:flex">
          <div className="md:flex-1">
            <img
              className="-mt-5 md:w-auto object-cover"
              src="/assets/transchat-preview.webp"
              alt="translate bot"
              width={500}
              height={500}
            />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold">
              {dictionary?.product.bot.translate.name} (bot)
            </h1>
            <div color="muted" className="mt-4 text-sm">
              {dictionary?.product.bot.translate.description}
            </div>
            <div className={"mt-2"}>
              <select className="select select-bordered select-xs w-full max-w-xs p-2 px-2 border">
                {languages
                  ?.filter((_, index) => index != 0)
                  .map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
              </select>
            </div>
            <div className={"mt-2 text-sm"}>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {dictionary?.product.bot.translate.plans.normal.name}
              </div>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {dictionary?.product.bot.translate.plans.openai.name}
              </div>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {dictionary?.product.bot.translate.voice_description}
              </div>
            </div>
            {/* <div className="mt-4">
              <h3 className={"font-semibold text-gray-500"}>
                {dictionary?.product.bot.translate.display_price.monthly}{" "}
                {dictionary?.product.bot.translate.display_price.annually}
              </h3>
            </div> */}
            <div
              className={"mt-4 grid grid-cols-3 gap-3 content-end justify-end"}
            >
              <Button asChild>
                <Link href={"/product/transchat"}>
                  {dictionary?.payment.detail}
                </Link>
              </Button>

              <div>
                <Button asChild variant={"outline"}>
                  <Link href={"https://t.me/TransChat_bot?startapp"}>
                    {dictionary?.payment.open_bot} <sup> Telegram</sup>
                  </Link>
                </Button>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
