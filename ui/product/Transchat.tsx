import React from "react";

import {
  AvatarGroup,
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";

import { Trans } from "react-i18next";
import { Link } from "react-router-dom";

import i18n from "../../../i18n/i18n";
import { AiFillCaretDown, AiFillCheckCircle } from "react-icons/ai";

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
              <Trans>{i18n.t("product.bot.translate.description")}</Trans>
            </div>
            <div className={"mt-2"}>
              <Menu>
                <MenuButton
                  as={Button}
                  rightIcon={<AiFillCaretDown />}
                  size="xs"
                  variant="link"
                >
                  {i18n.t("product.bot.translate.supported_languages")}
                </MenuButton>
                <MenuList>
                  {languages
                    .filter((_, index) => index != 0)
                    .map((lang) => (
                      <MenuItem>{lang}</MenuItem>
                    ))}
                </MenuList>
              </Menu>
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
              <Link to={"/user"}>
                <Button
                  colorScheme="blue"
                  className={" w-full"}
                  variant="outline"
                  size="sm"
                >
                  {i18n.t("payment.buy")}
                </Button>
              </Link>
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
