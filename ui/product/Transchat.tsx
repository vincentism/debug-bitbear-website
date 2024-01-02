import React from "react";

import i18n from "@/lib/i18n/i18n";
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

export default function TransChat() {
  const languages = Object.values(
    i18n.t(`product.bot.translate.lang`, { returnObjects: true })
  );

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
              {i18n.t("product.bot.translate.name")} (bot)
            </h1>
            <div color="muted" className="mt-4 text-sm">
              {i18n.t("product.bot.translate.description")}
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
                {i18n.t("product.bot.translate.plans.normal.name")}
              </div>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {i18n.t("product.bot.translate.plans.openai.name")}
              </div>
              <div className={"flex items-center"}>
                <AiFillCheckCircle
                  size={"18"}
                  color={"green"}
                  className={"mr-1"}
                />
                {i18n.t("product.bot.translate.voice_description")}
              </div>
            </div>
            <div
              className={"mt-2 grid grid-cols-3 gap-3 content-end justify-end"}
            >
              <div></div>
              <div></div>
              <Button className={" w-full"} size="sm" variant="default">
                <Link href={"/user"}>{i18n.t("payment.buy")}</Link>
              </Button>
            </div>
            <div className="grid content-end justify-end mt-2">
              <h3 className={"font-semibold text-gray-500"}>
                {i18n.t("product.bot.translate.display_price.monthly")}{" "}
                {i18n.t("product.bot.translate.display_price.annually")}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
