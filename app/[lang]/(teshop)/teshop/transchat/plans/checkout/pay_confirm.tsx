"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Button } from "@/src/ui/components/ui/button";
import { Plan } from "./@service";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { Label } from "@/src/ui/components/ui/label";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { Badge } from "@/src/ui/components/ui/badge";

const usdtAddress = "TXUZGeGWXfT2AEMrawvUXmGTVaw5GtwR2E";

export default function PaymentModal({ plan }: { plan: Plan }) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [planType, setPlanType] = useState<"monthly" | "annually">("monthly");
  const [paymentMethod, setPaymentMethod] = useState<
    "usdt" | "creditcard" | "alipay"
  >("usdt");

  const handlePurchase = (plan: Plan) => {
    // 这里实现购买逻辑
    console.log("购买计划:", plan);
    // 可以添加更多的购买逻辑，比如调用API等
  };

  function handleSubmitOrder() {
    console.log("提交订单");
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" onClick={() => handlePurchase(plan)}>
          购买
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>支付确认</DialogTitle>
          <DialogDescription>请选择支付方式并完成付款</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex justify-between items-center">
            <span>选择付款周期：</span>
            <RadioGroup
              value={planType}
              onValueChange={(value) =>
                setPlanType(value as "monthly" | "annually")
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
          <div className="flex flex-col space-y-2">
            <span>选择支付方式：</span>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(value) =>
                setPaymentMethod(value as "usdt" | "creditcard" | "alipay")
              }
            >
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="usdt" id="usdt" />
                  <Label htmlFor="usdt">USDT</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="creditcard" id="creditcard" />
                  <Label htmlFor="creditcard">
                    信用卡/Paypal/Apple Pay/Wechat pay
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="alipay" id="alipay" />
                  <Label htmlFor="alipay">支付宝(PC端)</Label>
                </div>
              </div>
            </RadioGroup>
          </div>
          {paymentMethod === "usdt" && (
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="text-sm text-gray-600 mb-2">
                USDT(Tron)钱包地址：(点击复制)
              </p>
              <p
                className="font-mono text-xs break-all cursor-pointer"
                onClick={() => {
                  toast({
                    duration: 1000,
                    description: "USDT钱包地址已复制到剪贴板",
                  });
                  navigator.clipboard.writeText(usdtAddress);
                }}
              >
                {usdtAddress}
              </p>
            </div>
          )}
          <div className="flex items-center justify-end">
            {paymentMethod === "alipay" ? (
              <span className="text-sm font-bold">
                总计 ¥{plan[planType].rmb}
              </span>
            ) : paymentMethod === "usdt" ? (
              <span className="text-sm font-bold">
                总计 {plan[planType].usd} U
              </span>
            ) : (
              <span className="text-sm font-bold">
                总计 ${plan[planType].usd}
              </span>
            )}
          </div>
        </div>
        <Button className="w-full" onClick={handleSubmitOrder}>
          提交
        </Button>
      </DialogContent>
    </Dialog>
  );
}
