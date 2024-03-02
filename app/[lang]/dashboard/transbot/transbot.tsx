import React, { useEffect, useState } from "react";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  CardBody,
  IconButton,
} from "@chakra-ui/react";
import { Trans } from "react-i18next";
import { AiFillCheckCircle } from "react-icons/ai";

import { useActiveTab } from "@/src/state/userTabs";
import { useTitle } from "@/src/ui/utils/head";
import BuyBotDialog from "./BuyBotDialog";
import i18n from "@/lib/i18n/i18n";
import { Result, useAxios } from "@/src/ui/utils/useAxios";

import { TicketSetting } from "./TicketSetting";
import RenewDialog from "./RenewDialog";
import BindDialog from "./BindDialog";
import { Product, Ticket, TicketBind } from "@/src/ui/components/product/types";
import { AddIcon } from "@chakra-ui/icons";

export default function Transbot() {
  useTitle(i18n.t("user.products.bot"));

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const { setTab } = useActiveTab();
  setTab("bot");

  const axios = useAxios();
  useEffect(() => {
    axios().then(function (ax) {
      ax.get<Result<Ticket[]>>(`/api/trade/tickets`).then((res) => {
        setTickets(res.data.data);
      });
    });
  }, []);

  const products: Product[] = [
    {
      id: "TransChat",
      name: i18n.t("product.bot.translate.name"),
      description: i18n.t("product.bot.translate.description"),
      platforms: ["telegram"],
      plans: {
        normal: {
          label: i18n.t("product.bot.translate.plans.normal.label"),
          name: i18n.t("product.bot.translate.plans.normal.name"),
          description: i18n.t("product.bot.translate.plans.normal.description"),
          logo: i18n.t("product.bot.translate.plans.normal.logo"),
          monthly: i18n.t("product.bot.translate.plans.normal.monthly"),
          annually: i18n.t("product.bot.translate.plans.normal.annually"),
          display: "product.bot.translate.plans.normal.format",
          doller_monthly: i18n.t("product.bot.translate.plans.normal.monthly", {
            lng: "en",
          }),
          doller_annually: i18n.t(
            "product.bot.translate.plans.normal.annually",
            { lng: "en" }
          ),
        },
        openai: {
          label: i18n.t("product.bot.translate.plans.openai.label"),
          name: i18n.t("product.bot.translate.plans.openai.name"),
          description: i18n.t("product.bot.translate.plans.openai.description"),
          logo: i18n.t("product.bot.translate.plans.openai.logo"),
          display: "product.bot.translate.plans.openai.format",
          monthly: i18n.t("product.bot.translate.plans.openai.monthly"),
          annually: i18n.t("product.bot.translate.plans.openai.annually"),
          doller_monthly: i18n.t("product.bot.translate.plans.openai.monthly", {
            lng: "en",
          }),
          doller_annually: i18n.t(
            "product.bot.translate.plans.openai.annually",
            { lng: "en" }
          ),
        },
      },
      periods: [
        {
          key: "monthly",
          display: i18n.t("product.common.monthly"),
        },
        {
          key: "annually",
          display: i18n.t("product.common.annually"),
          discount: (
            <Badge
              colorScheme="green"
              variant="outline"
              className={"mb-3 ml-1"}
            >
              {i18n.t("product.common.annual_discount")}
            </Badge>
          ),
        },
      ],
      price_display: (
        <div className="mb-4">
          {i18n.t("product.bot.translate.display_price.monthly")} or{" "}
          {i18n.t("product.bot.translate.display_price.annually")}
        </div>
      ),
      actions: {
        buy: function (product: Product) {
          return (
            <>
              <BuyBotDialog
                key={"buy-" + product.id}
                title={`${i18n.t("product.common.buy")} 「${i18n.t(
                  "product.bot.translate.name"
                )}」`}
                product={product}
              ></BuyBotDialog>
            </>
          );
        },
        bind: function (product: Product, bind: TicketBind) {
          return (
            <>
              <BindDialog
                key={"bind-" + product.id}
                title={`${i18n.t("product.common.bind")} 「${i18n.t(
                  "product.bot.translate.name"
                )}」`}
                bind={bind}
              ></BindDialog>
            </>
          );
        },
        renew: function (product: Product, ticket: Ticket) {
          return (
            <>
              <RenewDialog
                key={"renew-" + product.id}
                ticket={ticket}
                product={product}
              ></RenewDialog>
            </>
          );
        },
        addition: function (
          product: Product,
          ticket: Ticket,
          onClick?: () => void,
          disabled?: boolean
        ) {
          return (
            <>
              <ButtonGroup size="sm" isAttached variant="outline">
                <Button isDisabled>
                  {ticket.binds?.length | 0} / {ticket.plan.limit.max_group}{" "}
                  Groups
                </Button>
                <IconButton
                  isDisabled={disabled}
                  variant="outline"
                  colorScheme="blue"
                  aria-label="addition binding"
                  icon={<AddIcon />}
                  size={"sm"}
                  onClick={onClick}
                />
              </ButtonGroup>
            </>
          );
        },
      },
    },
  ];

  return (
    <>
      <div className="mt-4"></div>
      {products.map((product) => (
        <>
          <Card>
            <CardBody className="p-4">
              <div className={""}>
                <div>
                  <h1 className=" font-bold text-lg">
                    <img
                      src={"/logos/telegram.svg"}
                      className={" h-8 inline mr-2"}
                    />
                    {i18n.t("product.bot.translate.name")}
                  </h1>
                  <div className="mt-4 text-sm">
                    <Trans>{i18n.t("product.bot.translate.description")}</Trans>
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
                </div>
                <div className="mt-4 flex justify-between">
                  <div className="text-sm text-gray-500"></div>
                  {product.actions.buy(product)}
                </div>
              </div>
            </CardBody>
          </Card>

          {tickets.map((ticket) => (
            <TicketSetting
              key={"ticket-" + ticket.id}
              ticket={ticket}
              product={product}
              onDelete={(ticketID) => {
                setTickets(tickets.filter((t) => t.id != ticketID));
              }}
            />
          ))}
        </>
      ))}
    </>
  );
}
