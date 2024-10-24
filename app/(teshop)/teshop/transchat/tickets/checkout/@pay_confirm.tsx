"use client";

import { useRouter } from "next/navigation";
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
import { Order, Plan, PurchasedTicketDetail } from "./@service";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { Label } from "@/src/ui/components/ui/label";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { Badge } from "@/src/ui/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { Loader2 } from "lucide-react";

const usdtAddress = "TXUZGeGWXfT2AEMrawvUXmGTVaw5GtwR2E";

interface PaymentModalProps {
  product: string;
  variant: "new" | "renew";
  ticket?: PurchasedTicketDetail; // for renew
  plan: Plan;
  children: React.ReactNode;
  onSuccess: () => void; // 支付完成后
}

export default function PaymentModal({
  product,
  ticket,
  variant,
  plan,
  children,
  onSuccess,
}: PaymentModalProps) {
  const axios = useAxios();
  const { toast } = useToast();
  const [period, setPeriod] = useState<"monthly" | "annually">("monthly");
  const [paymentMethod, setPaymentMethod] = useState<
    "usdt" | "lemonsqueezy" | "alipay"
  >("lemonsqueezy");
  const [uniquifier, setUniquifier] = useState<string>("");
  const [expiredAt, setExpiredAt] = useState<number>(0);
  const [outTradeNo, setOutTradeNo] = useState<string | null>(null); // 订单
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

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
    period: "monthly" | "annually"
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
            description: "订单已完成",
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
        console.log("提交订单成功", data);
      }
    } catch (error) {
      setIsSubmitting(false);
      console.error("提交订单失败", error);
    }
  }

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
          <DialogTitle>支付确认</DialogTitle>
          <DialogDescription>请选择支付方式并完成付款</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2 text-sm">
          <Card className="w-full shadow-md">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
          </Card>

          {/* ----------- */}

          <div className="flex justify-between items-center">
            <span>选择付款周期：</span>
            <RadioGroup
              value={period}
              onValueChange={(value) =>
                setPeriod(value as "monthly" | "annually")
              }
            >
              <div className="flex space-x-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="monthly" id="monthly" />
                  <Label htmlFor="monthly">月付</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="annually" id="annually" />
                  <Label htmlFor="annually">年付</Label>
                  <div className="flex items-center space-x-2">
                    <Badge className="!normal-case mb-4" variant="outline">
                      <span className="text-[10px] text-green-600 font-semibold">
                        -20%OFF
                      </span>
                    </Badge>
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* ----------- */}

          <div className="flex flex-col space-y-2">
            <span>选择支付方式：</span>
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
                    信用卡/Paypal/Apple Pay/支付宝/微信
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="usdt" id="usdt" />
                  <Label htmlFor="usdt">USDT (Tron)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="alipay" id="alipay" />
                  <Label htmlFor="alipay">支付宝 (PC端)</Label>
                </div>
              </div>
            </RadioGroup>
          </div>
          <div className="flex items-center justify-end">
            {paymentMethod === "alipay" ? (
              <span className="text-sm font-bold">
                总计: ¥{plan[period].rmb}
              </span>
            ) : paymentMethod === "usdt" ? (
              <div>
                <span className="text-sm font-bold">
                  {/* 总计 {plan[period].usd} U */}
                  总计: {uniquifier} U
                </span>
              </div>
            ) : (
              <span className="text-sm font-bold">
                总计: ${plan[period].usd}
              </span>
            )}
          </div>
          {isSubmitting && paymentMethod === "usdt" && (
            <>
              <div className="bg-gray-100 p-4 rounded-md">
                <p className="text-sm text-gray-600 mb-2">
                  USDT(Tron)钱包地址：(点击复制)
                </p>
                <p
                  className="font-mono text-xs break-all cursor-pointer"
                  onClick={() => {
                    toast({
                      duration: 2000,
                      description: "已复制到剪贴板",
                      variant: "success",
                    });
                    navigator.clipboard.writeText(usdtAddress);
                  }}
                >
                  {usdtAddress}
                </p>
              </div>
              <div className="text-[12px] text-red-600 bg-red-100 p-2 rounded-md border border-red-300 shadow-sm">
                USDT支付请【精确到小数点】便于自动化完成购物流程。
                <br />
                有效期30分钟，请在有效期内完成支付。
                <p className="">
                  订单有效期：{new Date(expiredAt * 1000).toLocaleString()}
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
          {isSubmitting ? "待确认..." : "提交订单"}
          {isSubmitting && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
