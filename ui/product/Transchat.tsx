import React from "react";

import { AiFillCheckCircle } from "react-icons/ai";
import { Button } from "@/ui/components/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/components/select";
import Link from "next/link";
import { Locale, getDictionary } from "@/lib/i18n/dictionary";

interface Props {
  lang: string;
}

export default async function TransChat(props: Props) {
  const dictionary = await getDictionary(props.lang);
  const languages = Object.values(dictionary.product.bot.translate.lang);

  return (
    <div className={""}>
      <div
        className={
          "shadow-lg hover:shadow-2xl border-2 transition duration-300 ease-in-out bg-local overflow-hidden w-full md:h-80 xs:h-auto p-8 bg-white rounded-md"
        }
      >
        <div className="md:flex">
          <div className="md:flex-1">
            <img
              className="-mt-5 md:w-auto object-cover"
              src="/assets/transchat-preview.webp"
              alt="translate bot"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold">
              {dictionary.product.bot.translate.name} (bot)
            </h1>
            <div color="muted" className="mt-4 text-sm">
              {dictionary.product.bot.translate.description}
            </div>
            <div className={"mt-2"}>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Languages" />
                </SelectTrigger>
                <SelectContent>
                  {languages
                    .filter((_, index) => index != 0)
                    .map((lang) => (
                      <SelectItem value={lang}>{lang}</SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className={"mt-2 text-sm"}>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {dictionary.product.bot.translate.plans.normal.name}
              </div>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {dictionary.product.bot.translate.plans.openai.name}
              </div>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {dictionary.product.bot.translate.voice_description}
              </div>
            </div>
            <div
              className={"mt-2 grid grid-cols-3 gap-3 content-end justify-end"}
            >
              <div></div>
              <div></div>
              <Button className={" w-full"} size="sm" variant="default">
                <Link href={"/user"}>{dictionary.payment.buy}</Link>
              </Button>
            </div>
            <div className="grid content-end justify-end mt-2">
              <h3 className={"font-semibold text-gray-500"}>
                {dictionary.product.bot.translate.display_price.monthly}{" "}
                {dictionary.product.bot.translate.display_price.annually}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
