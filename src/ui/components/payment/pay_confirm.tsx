/* eslint-disable @next/next/no-img-element */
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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui/components/ui/select";

type UsdtAddress = {
  label: string;
  address: string;
  icon: string;
};

const usdtIcon = "/assets/cryptocurrency/tether.svg";

const usdtNetworks: UsdtAddress[] = [
  {
    label: "Tron(TRC20)",
    address: "TPNhjLrrqfYsQfF9ifW2DcP1dgNTajtNVy",
    icon: "/assets/cryptocurrency/tron.svg",
  },
  {
    label: "Ethereum",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/ethereum.svg",
  },
  {
    label: "TON",
    address: "UQAZaGkcyMVkcDhi1oWq0FdtXoNCcEke4VvpmSMib36C0acr",
    icon: "/assets/cryptocurrency/ton.svg",
  },
  {
    label: "X Layer",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/xlayer.svg",
  },
  {
    label: "Arbitrum One",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/arbitrum-one.svg",
  },
  {
    label: "Avalanche C-Chain",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/avalanche.svg",
  },
  {
    label: "Optimism",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/optimism.svg",
  },
  {
    label: "Polygon",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/polygon.svg",
  },
  {
    label: "Solana",
    address: "GbDCacPXudfooPqkC4k8C1rZuLdSED158F1ugAvUhJ62",
    icon: "/assets/cryptocurrency/solana.svg",
  },
  {
    label: "OKT Chain",
    address: "0xa541a6503741081c321eb702a1577afd8159ea77",
    icon: "/assets/cryptocurrency/xlayer.svg",
  },
];

interface PaymentModalProps {
  product: string;
  variant: "new" | "renew";
  ticket?: PurchasedTicketDetail; // for renew
  plan: Plan;
  defaultSku?: string;
  children: React.ReactNode;
  onSuccess: () => void; // 支付完成后
  skuSelector: (onSkuChange: (sku: string) => void) => React.ReactNode;
  extraFields?: Record<string, any>; // 额外要提交到后端的数据
  beforeOpen?: () => boolean | Promise<boolean>;
}

export function PaymentModal({
  product,
  ticket,
  variant,
  plan,
  defaultSku,
  children,
  onSuccess,
  skuSelector,
  extraFields,
  beforeOpen,
}: PaymentModalProps) {
  const { t } = useTranslation();
  const axios = useAxios();
  const { toast } = useToast();
  const [sku, setSku] = useState<string>(defaultSku || "monthly");
  const [paymentMethod, setPaymentMethod] = useState<
    "usdt" | "lemonsqueezy" | "alipay"
  >("usdt");
  const [isOpen, setIsOpen] = useState(false);
  const [uniquifier, setUniquifier] = useState<string>("");
  const [expiredAt, setExpiredAt] = useState<number>(0);
  const [outTradeNo, setOutTradeNo] = useState<string | null>(null); // 订单
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [usdtNetwork, setUsdtNetwork] = useState<UsdtAddress>(usdtNetworks[0]);

  const open = useRef(false);
  const dialogContentRef = useRef<HTMLDivElement | null>(null);
  const submitBottomRef = useRef<HTMLDivElement | null>(null);
  const intervalId = useRef(null);
  const lastPickUniquifierKey = useRef<string | null>(null);
  const skuDetail = plan.sku.find((s) => s.label === sku);

  useEffect(() => {
    setIsSubmitting(false);
    if (intervalId.current) {
      clearInterval(intervalId.current);
      console.info("stop order status check.. ", intervalId);
    }
    if (paymentMethod !== "usdt" || !skuDetail) {
      lastPickUniquifierKey.current = null;
      return;
    }
    const requestKey = `${paymentMethod}-${sku}-${skuDetail.usd}`;
    if (lastPickUniquifierKey.current === requestKey) {
      return;
    }
    lastPickUniquifierKey.current = requestKey;
    const actualAmount = skuDetail.usd;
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
  }, [paymentMethod, sku, skuDetail?.usd]);

  useEffect(() => {
    if (!isSubmitting) {
      return;
    }
    const scrollToBottom = () => {
      const content = dialogContentRef.current;
      if (content) {
        content.scrollTop = content.scrollHeight;
      }
      submitBottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    };

    const rafId = window.requestAnimationFrame(scrollToBottom);
    const timerA = window.setTimeout(scrollToBottom, 80);
    const timerB = window.setTimeout(scrollToBottom, 180);
    scrollToBottom();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerA);
      window.clearTimeout(timerB);
    };
  }, [isSubmitting]);

  const submitOrder = (
    plan: Plan,
    paymentMethod: "usdt" | "lemonsqueezy" | "alipay",
    sku: string // monthly or annually or some other
  ) => {
    const url =
      variant === "new"
        ? "/api/trade/buy"
        : `/api/trade/tickets/${ticket?.id}/renew`;
    const params = {
      product: product,
      plan: plan.label,
      period: sku,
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
    console.log("submit order.. ", plan, paymentMethod, sku);
    try {
      const { data } = await submitOrder(plan, paymentMethod, sku);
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

  const handleDialogOpenChange = (o: boolean) => {
    open.current = o;
    setIsOpen(o);
    setIsSubmitting(false);
  };

  const handleTriggerClick = async (e: React.MouseEvent<HTMLElement>) => {
    if (!beforeOpen) {
      return;
    }
    e.preventDefault();
    try {
      const canOpen = await beforeOpen();
      if (canOpen) {
        handleDialogOpenChange(true);
      }
    } catch (error) {
      console.error("beforeOpen failed", error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogOpenChange}>
      <DialogTrigger asChild onClick={handleTriggerClick}>
        {children}
      </DialogTrigger>
      <DialogContent
        ref={dialogContentRef}
        className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle>{t("payment_conform.title")}</DialogTitle>
          <DialogDescription>
            {t("payment_conform.description")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 text-sm">
          <Card className="w-full shadow-md">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
            </CardHeader>
          </Card>

          {skuSelector((sku) => setSku(sku))}

          <div className="flex flex-col space-y-2">
            <span>{t("payment_conform.select_payment_method")}</span>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(value) =>
                setPaymentMethod(value as "usdt" | "lemonsqueezy" | "alipay")
              }
            >
              <div className="flex flex-col space-y-4">
                {/* <div className="flex items-center space-x-2">
                  <RadioGroupItem value="lemonsqueezy" id="lemonsqueezy" />
                  <Label htmlFor="lemonsqueezy">
                    {t("payment_conform.lemonsqueezy_label")}
                  </Label>
                 </div> */}
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="usdt" id="usdt" />
                  <Label htmlFor="usdt">
                    {t("payment_conform.usdt_label")}
                    <img
                      src={usdtIcon}
                      alt="usdt"
                      className="w-5 h-5 ml-1 inline mb-1"
                    />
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
                  amount: skuDetail.rmb,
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
                {t("payment_conform.total_usd", { amount: skuDetail.usd })}
              </span>
            )}
          </div>
          {isSubmitting && paymentMethod === "usdt" && (
            <>
              <div className="p-4 rounded-md border-4">
                <div className="text-sm font-bold text-gray-600 mb-2">
                  选择USDT网络地址:
                </div>
                <Select
                  defaultValue={usdtNetwork.label}
                  onValueChange={(value) =>
                    setUsdtNetwork(usdtNetworks.find((n) => n.label === value))
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择网络" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {usdtNetworks.map((network) => (
                        <SelectItem key={network.label} value={network.label}>
                          <div className="flex items-center space-x-2">
                            <img
                              src={network.icon}
                              alt={network.label}
                              className="w-4 h-4"
                            />
                            <span className="text-sm ml-2 text-gray-600">
                              {network.label}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <div className="mt-2">
                  <p className="text-sm text-gray-600 mb-2 ">
                    {t("payment_conform.network_address_tip")}
                  </p>
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() => handleCopyAddress(usdtNetwork.address)}
                  >
                    {usdtNetwork.address}
                  </p>
                </div>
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
          <div ref={submitBottomRef} />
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
