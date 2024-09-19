// 该组件主要是为了实现支付功能，包装支付的实现
// 避免重复实现支付的能力

import { Button, Divider, Tooltip } from "@chakra-ui/react";
import { Session } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import { useInterval } from "react-use";
import { AiFillAlipayCircle, AiFillCreditCard } from "react-icons/ai";

import i18n from "@/lib/i18n/i18n";
import DigitalCurrencyPane from "./digitalCurrencyPane";
import usdt from "/node_modules/cryptocurrency-icons/32/icon/usdt.png";
import { Plan, Product, Ticket } from "../product/types";
import { PriceDisplay } from "./PriceDisplay";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { useNotice } from "@/src/state/notice";
import { getSession } from "@/src/ui/utils/supabase";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

interface PayResponse {
  pay_url: string;
}

export enum paymentEnum {
  Alipay = "alipay",
  USDTC = "usdt-c",
  Lemonsqueezy = "lemonsqueezy",
}

export enum paymentActionEnum {
  Buy = "buy",
  Renew = "renew",
}

interface Props {
  paymentAction: paymentActionEnum; // 购买还是续费
  defaultPayment: paymentEnum; // 默认支付方式
  product: Product; // 产品
  plans: Plan[];
  selectedPlan: string; // 选择的套餐
  selectedPeriod: string; // 选择的周期
  ticket?: Ticket; // 续费时需要传入ticket
  onPayButtonClick?: () => void; // 点击支付按钮时的回调
}

export function Payment(props: Props) {
  const axios = useAxios();
  const { sendNotice } = useNotice();

  const [usdtChecked, setUsdtChecked] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(props.selectedPlan);
  const [selectedPeriod, setSelectedPeriod] = useState(props.selectedPeriod);

  const [isDigitalCurrency, SetIsDigitalCurrency] = React.useState(false); // 是否数字货币支付
  const [session, setSession] = React.useState<Session>(null);

  // 点击按钮之后临时禁用按钮
  const [temporaryDisable, setTemporaryDisable] = React.useState(false);
  useInterval(() => setTemporaryDisable(false), temporaryDisable ? 3000 : null);

  useEffect(() => {
    getSession().then((sess) => setSession(sess));
  }, []);

  useEffect(
    () => setSelectedPeriod(props.selectedPeriod),
    [props.selectedPeriod]
  );
  useEffect(() => setSelectedPlan(props.selectedPlan), [props.selectedPlan]);

  if (props.paymentAction === paymentActionEnum.Renew && !props.ticket) {
    throw new Error("Ticket is required for renew");
  }

  const paymentURL =
    props.paymentAction === paymentActionEnum.Buy
      ? "/api/trade/buy"
      : `/api/trade/tickets/${props.ticket.id}/renew`;

  const ticketParam = props.ticket ? `&ticket_id=${props.ticket.id}` : "";

  // 提交到后端
  const submit = (payment: string) => {
    axios().then((ax) => {
      ax.post<Result<PayResponse>>(paymentURL, {
        payment: payment,
        schema: `bot://TransChat?plan=${selectedPlan}&period=${selectedPeriod}&platform=telegram${ticketParam}`,
        subject: i18n.t("product.bot.translate.name"),
      })
        .then((resp) => {
          switch (payment) {
            case paymentEnum.Alipay:
              location.href = resp.data.data.pay_url;
              break;
            case paymentEnum.Lemonsqueezy:
              //@ts-ignore 通过js引入，忽略类型检查
              LemonSqueezy.Url.Open(resp.data.data.pay_url);
              break;
          }
        })
        .catch((err) => {
          sendNotice({
            title: err?.message || "Unknow Error",
            status: "error",
          });
        });
    });
  };

  const onPayButtonClick = () => {
    props.onPayButtonClick ? props.onPayButtonClick() : null;
  };

  return (
    <>
      <div className="flex items-center space-x-2">
        <Checkbox
          id="usdt-checkbox"
          defaultChecked={false}
          onCheckedChange={(ev) => {
            setUsdtChecked(ev as boolean);
            SetIsDigitalCurrency(ev as boolean);
          }}
        />
        <Label htmlFor="usdt-checkbox">
          {i18n.t("payment.digital_usdtc_label")}
        </Label>
      </div>

      <div hidden={!usdtChecked} className="m-1 p-1">
        <DigitalCurrencyPane />
      </div>

      <Divider className="mt-4 mb-4"></Divider>
      <PriceDisplay
        product={props.product}
        selectedPlan={selectedPlan}
        selectedPeriod={selectedPeriod}
        plans={props.plans}
      ></PriceDisplay>

      <div className={"grid grid-rows-3 gap-2 mt-4"}>
        <Button
          isDisabled={!isDigitalCurrency}
          leftIcon={<img src={usdt.src} className={"w-4 mr-1"} />}
          className={"!mr-2"}
          onClick={() => {
            onPayButtonClick();
            sendNotice({
              title: i18n.t("payment.notice.usdt_payment_success"),
              status: "success",
            });
            submit(paymentEnum.USDTC); // 数字货币支付
          }}
        >
          {i18n.t("payment.digital_usdtc_complated_label")}
        </Button>

        <Button
          isDisabled={temporaryDisable || isDigitalCurrency}
          leftIcon={<AiFillAlipayCircle />}
          onClick={() => {
            onPayButtonClick();
            setTemporaryDisable(true); // 临时禁用
            submit(paymentEnum.Alipay); // 目前仅支持支付宝
          }}
        >
          {i18n.t("payment.alipay_payment_label")}
        </Button>

        {/* <Tooltip label="Credit card / Alipay / WeChat">
          <Button
            isDisabled={
              temporaryDisable || isDigitalCurrency || session === null
            }
            onClick={() => {
              onPayButtonClick();
              setTemporaryDisable(true); // 临时禁用
              submit(paymentEnum.Lemonsqueezy);
            }}
            leftIcon={<AiFillCreditCard />}
            className="lemonsqueezy-button"
          >
            {i18n.t("payment.lemonsqueezy_label")}
          </Button>
        </Tooltip> */}
      </div>
    </>
  );
}
