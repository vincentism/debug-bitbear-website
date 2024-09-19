import React, { useEffect, useState } from "react";
import { Button, ButtonGroup, IconButton } from "@chakra-ui/react";
import { Card, CardContent } from "@/src/ui/components/ui/card";

import useSWR, { Fetcher } from "swr";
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
import {
  Plan,
  Product,
  Ticket,
  TicketBind,
} from "@/src/ui/components/product/types";
import { AddIcon } from "@chakra-ui/icons";
import { Badge } from "@/src/ui/components/ui/badge";

export default function Transbot() {
  useTitle(i18n.t("product.bot.translate.name"));
  const axios = useAxios();

  const { setTab } = useActiveTab();
  setTab("bot");

  const {
    data: tickets,
    error: ticketsError,
    // isLoading: ticketIsLoading,
  } = useSWR<Result<Ticket[]>>("/api/trade/tickets", (url: string) =>
    axios()
      .then((ax) => ax.get<Result<Ticket[]>>(url))
      .then((res) => res.data)
  );

  const {
    data: plans,
    error: plansError,
    isLoading: plansIsLoading,
  } = useSWR<Result<Plan[]>>(`/api/goods/TransChat/plans`, (url: string) =>
    axios()
      .then((ax) => ax.get(url))
      .then((res) => res.data)
  );

  if (ticketsError) return <div>failed to load</div>;
  // if (ticketIsLoading) return <div>loading...</div>;
  if (plansError) return <div>failed to load</div>;
  if (plansIsLoading) return <div>loading...</div>;
  plans.data = plans.data.filter((plan) => plan.free);

  const products: Product[] = [
    {
      id: "TransChat",
      name: i18n.t("product.bot.translate.name"),
      description: i18n.t("product.bot.translate.description"),
      platforms: ["telegram"],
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
              variant="outline"
              className={"border-green-600 text-green-700 relative ml-1"}
            >
              {i18n.t("product.common.annual_discount")}
            </Badge>

            // <Badge
            //   colorScheme="green"
            //   variant="outline"
            //   className={"mb-3 ml-1"}
            // >
            //   {i18n.t("product.common.annual_discount")}
            // </Badge>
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
        buy: function (product: Product, plans: Plan[]) {
          return (
            <>
              <BuyBotDialog
                key={"buy-" + product.id}
                title={`${i18n.t("product.common.buy")} 「${i18n.t(
                  "product.bot.translate.name"
                )}」`}
                product={product}
                plans={plans}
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
        renew: function (product: Product, ticket: Ticket, plans: Plan[]) {
          return (
            <>
              <RenewDialog
                key={"renew-" + product.id}
                ticket={ticket}
                product={product}
                plans={plans}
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
          <Card className=" ">
            <CardContent className="p-4 shadow-sm">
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
                  {product.actions.buy(product, plans.data)}
                </div>
              </div>
            </CardContent>
          </Card>

          {tickets?.data.map((ticket) => (
            <TicketSetting
              key={"ticket-" + ticket.id}
              ticket={ticket}
              product={product}
              plans={plans.data}
              onDelete={(ticketID) => {}}
            />
          ))}
        </>
      ))}
    </>
  );
}
