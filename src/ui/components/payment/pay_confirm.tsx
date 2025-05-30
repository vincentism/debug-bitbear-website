"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Button } from "@/src/ui/components/ui/button";
import {
  Order,
  PurchasedTicketDetail,
} from "../../../../app/(teshop)/teshop/transchat/tickets/checkout/@service";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { Label } from "@/src/ui/components/ui/label";
import { useToast } from "@/src/ui/components/ui/use-toast";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { Loader2 } from "lucide-react";
import { Plan } from "./plan";
import { useTranslation } from "react-i18next";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";

const usdtAddress = "TPNhjLrrqfYsQfF9ifW2DcP1dgNTajtNVy"; // trc20 usdt address
const usdtTONAddress = "UQDpXSLpQ00bEU6xC3Qj1UEjIFJr7yGHGjN3DKtmG1REGaZd"; // TON usdt address(tg钱包地址)
const xlayerAddress = "0xa541a6503741081c321eb702a1577afd8159ea77"; // xlayer usdt/usdc address

interface PaymentModalProps {
  product: string;
  variant: "new" | "renew";
  ticket?: PurchasedTicketDetail; // for renew
  plan: Plan;
  defaultPeriod?: string;
  children: React.ReactNode;
  onSuccess: () => void; // 支付完成后
  periodSelector: (onPeriodChange: (period: string) => void) => React.ReactNode;
  extraFields?: Record<string, any>; // 额外要提交到后端的数据
}

export function PaymentModal({
  product,
  ticket,
  variant,
  plan,
  defaultPeriod,
  children,
  onSuccess,
  periodSelector,
  extraFields,
}: PaymentModalProps) {
  const { t } = useTranslation();
  const axios = useAxios();
  const { toast } = useToast();
  const [period, setPeriod] = useState<string>(defaultPeriod || "monthly");
  const [paymentMethod, setPaymentMethod] = useState<
    "usdt" | "lemonsqueezy" | "alipay"
  >("lemonsqueezy");
  const [uniquifier, setUniquifier] = useState<string>("");
  const [expiredAt, setExpiredAt] = useState<number>(0);
  const [outTradeNo, setOutTradeNo] = useState<string | null>(null); // 订单
  const [isSubmitting, setIsSubmitting] = useState(false);

  const open = useRef(false);
  const intervalId = useRef(null);

  useEffect(() => {
    setIsSubmitting(false);
    if (intervalId) {
      clearInterval(intervalId.current);
      console.info("stop order status check.. ", intervalId);
    }
    if (paymentMethod !== "usdt") {
      return;
    }
    const actualAmount = plan[period].usd;
    axios().then((ax) =>
      ax
        .post<Result<{ amount: string; expired_at: number }>>(
          `/api/goods/${product}/pick_usdt_uniquifier`,
          {
            product: product,
            source_amount: actualAmount,
          }
        )
        .then((res) => {
          setUniquifier(res.data.data.amount);
          setExpiredAt(res.data.data.expired_at);
        })
    );
  }, [paymentMethod, period]);

  const submitOrder = (
    plan: Plan,
    paymentMethod: "usdt" | "lemonsqueezy" | "alipay",
    period: string // monthly or annually or some other
  ) => {
    const url =
      variant === "new"
        ? "/api/trade/buy"
        : `/api/trade/tickets/${ticket?.id}/renew`;
    const params = {
      product: product,
      plan: plan.label,
      period: period,
      payment_method: paymentMethod,
      uniquifier: paymentMethod === "usdt" ? uniquifier : undefined,
      extra_fields: extraFields,
    };

    return axios()
      .then((ax) =>
        ax.post<Result<{ redirect_url: string; out_trade_no: string }>>(
          url,
          params
        )
      )
      .then((res) => res.data);
  };

  // 订单轮询
  const pollOrderStatus = (outTradeNo: string) => {
    intervalId.current = setInterval(async () => {
      try {
        console.info(
          "check order status.. ",
          outTradeNo,
          intervalId.current,
          open.current
        );
        const { data } = await axios().then((ax) =>
          ax.get<Result<{ status: string }>>(
            `/api/goods/${product}/order_status`,
            {
              params: { out_trade_no: outTradeNo },
            }
          )
        );

        if (!open.current) {
          console.info("stop order status check.. ", outTradeNo);
          clearInterval(intervalId.current);
          return;
        }

        if (data.data.status === "paid") {
          clearInterval(intervalId.current);
          toast({
            description: "Successfully paid!!",
            variant: "success",
            duration: 2000,
          });
          onSuccess?.();
        }
      } catch (error) {
        console.error("检查订单状态失败", error);
      }
    }, 3000); // 每3秒检查一次订单状态
  };

  async function handleSubmitOrder() {
    console.log("submit order.. ", plan, paymentMethod, period);
    try {
      const { data } = await submitOrder(plan, paymentMethod, period);
      if (paymentMethod === "usdt") {
        //
      }
      if (data?.redirect_url.length > 0) {
        window.Telegram.WebApp.openLink(data.redirect_url);
      }

      // 启动订单状态轮询
      if (data?.out_trade_no) {
        setIsSubmitting(true);
        setOutTradeNo(data.out_trade_no);
        pollOrderStatus(data.out_trade_no);
      }
    } catch (error) {
      setIsSubmitting(false);
    }
  }

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    toast({
      duration: 2000,
      description: t("notice.copied_to_clipboard"),
      variant: "success",
    });
  };

  return (
    <Dialog
      onOpenChange={(o) => {
        open.current = o;
        setIsSubmitting(false);
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("payment_conform.title")}</DialogTitle>
          <DialogDescription>
            {t("payment_conform.description")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2 text-sm">
          <Card className="w-full shadow-md">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>Plan</CardDescription>
            </CardHeader>
          </Card>

          {periodSelector((p) => setPeriod(p))}

          <div className="flex flex-col space-y-2">
            <span>{t("payment_conform.select_payment_method")}</span>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(value) =>
                setPaymentMethod(value as "usdt" | "lemonsqueezy" | "alipay")
              }
            >
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="lemonsqueezy" id="lemonsqueezy" />
                  <Label htmlFor="lemonsqueezy">
                    {t("payment_conform.lemonsqueezy_label")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="usdt" id="usdt" />
                  <Label htmlFor="usdt">
                    {t("payment_conform.usdt_label")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="alipay" id="alipay" />
                  <Label htmlFor="alipay">
                    {t("payment_conform.alipay_label")}
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>
          <div className="flex items-center justify-end">
            {paymentMethod === "alipay" ? (
              <span className="text-sm font-bold">
                {t("payment_conform.total_alipay", {
                  amount: plan[period].rmb,
                })}
              </span>
            ) : paymentMethod === "usdt" ? (
              <div>
                <span className="text-sm font-bold">
                  {t("payment_conform.total_usdt", { amount: uniquifier })}
                </span>
              </div>
            ) : (
              <span className="text-sm font-bold">
                {t("payment_conform.total_usd", { amount: plan[period].usd })}
              </span>
            )}
          </div>
          {isSubmitting && paymentMethod === "usdt" && (
            <>
              <div className="p-4 rounded-md border border-gray-200">
                <Tabs defaultValue="usdt" className="w-full">
                  <TabsList className="w-full">
                    <TabsTrigger value="usdt">Tron</TabsTrigger>
                    <TabsTrigger value="ton">TON</TabsTrigger>
                    <TabsTrigger value="xlayer">Ethereum/XLayer</TabsTrigger>
                  </TabsList>
                  <TabsContent value="usdt">
                    <p className="text-sm text-gray-600 mb-2">
                      {t("payment_conform.usdt_address_tip")}
                    </p>
                    <p
                      className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md"
                      onClick={() => handleCopyAddress(usdtAddress)}
                    >
                      {usdtAddress}
                    </p>
                  </TabsContent>
                  <TabsContent value="ton">
                    <p className="text-sm text-gray-600 mb-2">
                      {t("payment_conform.usdt_address_tip")}
                    </p>
                    <p
                      className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md"
                      onClick={() => handleCopyAddress(usdtTONAddress)}
                    >
                      {usdtTONAddress}
                    </p>
                  </TabsContent>
                  <TabsContent value="xlayer">
                    <p className="text-sm text-gray-600 mb-2">
                      {t("payment_conform.xlayer_address_tip")}
                    </p>
                    <p
                      className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md"
                      onClick={() => handleCopyAddress(xlayerAddress)}
                    >
                      {xlayerAddress}
                    </p>
                  </TabsContent>
                </Tabs>
              </div>
              <div className="text-[12px] text-red-600 bg-red-100 p-2 rounded-md border border-red-300 shadow-sm">
                {t("payment_conform.usdt_notice_1")}
                <br />
                {t("payment_conform.usdt_notice_2")}
                <p className="">
                  {t("payment_conform.order_expire_time", {
                    time: new Date(expiredAt * 1000).toLocaleString(),
                  })}
                </p>
              </div>
            </>
          )}
        </div>
        <Button
          className="w-full"
          onClick={handleSubmitOrder}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? t("payment_conform.confirming")
            : t("payment_conform.submit_order")}
          {isSubmitting && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
