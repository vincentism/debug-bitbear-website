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
import { PurchasedTicketDetail } from "../../../../app/(teshop)/teshop/transchat/tickets/checkout/@service";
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

type PaymentMethod =
  | "usdt"
  | "lemonsqueezy"
  | "alipay"
  | "wise"
  | "sepa_instant";

type SubmitOrderData = {
  redirect_url?: string;
  out_trade_no?: string;
};

const usdtIcon = "/assets/cryptocurrency/tether.svg";
const wiseIcon = "/assets/wise.svg";

const wiseTransferInfo = {
  wise_tag: "@38hcmyv",
  beneficiary: "LILIANG MO",
  iban: "BE68 9054 7793 1434",
  bic: "TRWIBEB1XXX",
  bank_name: "Wise",
  address: "Rue du Trône 100, 3rd floor, Brussels, 1050, Belgium",
};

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
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("usdt");
  const [isOpen, setIsOpen] = useState(false);
  const [uniquifier, setUniquifier] = useState<string>("");
  const [expiredAt, setExpiredAt] = useState<number>(0);
  const [, setOutTradeNo] = useState<string | null>(null); // 订单
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [usdtNetwork, setUsdtNetwork] = useState<UsdtAddress>(usdtNetworks[0]);

  const open = useRef(false);
  const dialogContentRef = useRef<HTMLDivElement | null>(null);
  const submitBottomRef = useRef<HTMLDivElement | null>(null);
  const orderStatusTimerId = useRef<number | null>(null);
  const lastPickUniquifierKey = useRef<string | null>(null);
  const skuDetail = plan.sku.find((s) => s.label === sku);
  const amountEUR = (skuDetail?.usd ? skuDetail.usd * 0.85 : 0).toFixed(2); // 按欧元兑换美元1.1计算

  const stopOrderStatusPolling = () => {
    if (orderStatusTimerId.current !== null) {
      window.clearTimeout(orderStatusTimerId.current);
      orderStatusTimerId.current = null;
      console.info("stop order status check.. ");
    }
  };

  useEffect(() => {
    setIsSubmitting(false);
    setOutTradeNo(null);
    stopOrderStatusPolling();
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
          },
        )
        .then((res) => {
          setUniquifier(res.data.data.amount);
          setExpiredAt(res.data.data.expired_at);
        }),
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

  useEffect(() => {
    return () => {
      open.current = false;
      stopOrderStatusPolling();
    };
  }, []);

  const submitOrder = (
    plan: Plan,
    paymentMethod: PaymentMethod,
    sku: string, // monthly or annually or some other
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
      .then((ax) => ax.post<Result<SubmitOrderData>>(url, params))
      .then((res) => res.data);
  };

  // 订单轮询
  const pollOrderStatus = (outTradeNo: string) => {
    stopOrderStatusPolling();

    const checkOrderStatus = async () => {
      if (!open.current) {
        stopOrderStatusPolling();
        return;
      }

      try {
        console.info(
          "check order status.. ",
          outTradeNo,
          orderStatusTimerId.current,
          open.current,
        );
        const { data } = await axios().then((ax) =>
          ax.get<Result<{ status: string }>>(
            `/api/goods/${product}/order_status`,
            {
              params: { out_trade_no: outTradeNo },
            },
          ),
        );

        if (!open.current) {
          console.info("stop order status check after close.. ", outTradeNo);
          stopOrderStatusPolling();
          return;
        }

        if (data.data.status === "paid") {
          stopOrderStatusPolling();
          toast({
            description: "Successfully paid!!",
            variant: "success",
            duration: 2000,
          });
          onSuccess?.();
          return;
        }
      } catch (error) {
        if (!open.current) {
          stopOrderStatusPolling();
          return;
        }
        console.error("检查订单状态失败", error);
      }

      if (!open.current) {
        stopOrderStatusPolling();
        return;
      }

      orderStatusTimerId.current = window.setTimeout(checkOrderStatus, 3000);
    };

    orderStatusTimerId.current = window.setTimeout(checkOrderStatus, 3000);
  };

  async function handleSubmitOrder() {
    console.log("submit order.. ", plan, paymentMethod, sku);
    stopOrderStatusPolling();
    try {
      const { data } = await submitOrder(plan, paymentMethod, sku);

      const hasRedirectUrl = Boolean(
        data?.redirect_url && data.redirect_url.length > 0,
      );
      const isWiseTransfer =
        paymentMethod === "wise" || paymentMethod === "sepa_instant";

      if (isWiseTransfer && open.current) {
        setIsSubmitting(true);
      } else if (hasRedirectUrl) {
        window.Telegram.WebApp.openLink(data.redirect_url as string);
      }

      // 启动订单状态轮询
      if (data?.out_trade_no && open.current) {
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
    if (!o) {
      stopOrderStatusPolling();
    }
    setIsOpen(o);
    setIsSubmitting(false);
    setOutTradeNo(null);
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
                setPaymentMethod(value as PaymentMethod)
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
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="wise" id="wise" />
                  <Label htmlFor="wise">
                    {/* {t("payment_conform.wise_label")} */}
                    <img
                      src={wiseIcon}
                      alt="wise"
                      className="h-3 ml-1 inline mb-1 "
                    />
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sepa_instant" id="sepa_instant" />
                  <Label htmlFor="sepa_instant">
                    {t("payment_conform.sepa_instant_label")}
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
            ) : ["usdt"].includes(paymentMethod) ? (
              <span className="text-sm font-bold">
                {t("payment_conform.total_usdt", { amount: uniquifier })}
              </span>
            ) : ["sepa_instant"].includes(paymentMethod) ? (
              <span className="text-sm font-bold">
                {t("payment_conform.total_eur", { amount: amountEUR })}
              </span>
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
          {isSubmitting && paymentMethod === "wise" && (
            <>
              <div className="p-4 rounded-md border-4">
                <div className="text-sm font-bold text-gray-600 mb-2">
                  Wise tag(click to copy)
                </div>
                <div className="space-y-2">
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() => handleCopyAddress(wiseTransferInfo.wise_tag)}
                  >
                    {wiseTransferInfo.wise_tag}
                  </p>
                </div>
              </div>
            </>
          )}
          {isSubmitting && paymentMethod === "sepa_instant" && (
            <>
              <div className="p-4 rounded-md border-4">
                <div className="text-sm font-bold text-gray-600 mb-2">
                  {t("payment_conform.transfer_info_title")}
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-gray-600">
                    {t("payment_conform.beneficiary_label")}
                  </p>
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() =>
                      handleCopyAddress(wiseTransferInfo.beneficiary)
                    }
                  >
                    {wiseTransferInfo.beneficiary}
                  </p>
                  <p className="text-xs text-gray-600">
                    {t("payment_conform.iban_label")}
                  </p>
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() => handleCopyAddress(wiseTransferInfo.iban)}
                  >
                    {wiseTransferInfo.iban}
                  </p>
                  <p className="text-xs text-gray-600">
                    {t("payment_conform.bic_label")}
                  </p>
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() => handleCopyAddress(wiseTransferInfo.bic)}
                  >
                    {wiseTransferInfo.bic}
                  </p>
                  <p className="text-xs text-gray-600">
                    {t("payment_conform.bank_name_label")}
                  </p>
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() =>
                      handleCopyAddress(wiseTransferInfo.bank_name)
                    }
                  >
                    {wiseTransferInfo.bank_name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {t("payment_conform.address_label")}
                  </p>
                  <p
                    className="font-mono text-xs break-all cursor-pointer p-1 bg-gray-100 rounded-md text-gray-600"
                    onClick={() => handleCopyAddress(wiseTransferInfo.address)}
                  >
                    {wiseTransferInfo.address}
                  </p>
                </div>
              </div>
            </>
          )}
          {isSubmitting && ["wise", "sepa_instant"].includes(paymentMethod) && (
            <span className=" rounded-sm border-gray-100 p-1">
              {t("payment_conform.wise_notice")}!!
            </span>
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
