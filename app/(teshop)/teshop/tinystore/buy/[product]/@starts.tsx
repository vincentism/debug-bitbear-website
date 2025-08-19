"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button } from "@/src/ui/components/ui/button";
import { Input } from "@/src/ui/components/ui/input";
import { Card } from "@/src/ui/components/ui/card";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaymentModal, usePlans } from "@/src/ui/components/payment";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { Label } from "@/src/ui/components/ui/label";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/ui/components/ui/form";
import { useForm } from "react-hook-form";
import { GetReferralId } from "@/src/ui/components/product/referral";
import { toast } from "@/src/ui/components/ui/use-toast";

type QuantityType = "qty50" | "qty500" | "qty5000";

const formSchema = z.object({
  username: z
    .string()
    .min(5, {
      message: "Username 至少5个字符",
    })
    .max(32, {
      message: "Username 最多32个字符",
    }),
});

export default function TelegramStars() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  useEffect(() => {
    const username = window.Telegram.WebApp.initDataUnsafe.user.username;
    form.setValue("username", username);
  }, []);

  const { plans, isLoading, error: httpError } = usePlans("TinyTelegramStore");
  if (isLoading || !!httpError) {
    console.log("httpError", httpError, isLoading);
    return <div>Loading...</div>;
  }
  const plan = plans?.data.find((p) => p.label === "stars");
  const displayPlans =
    plan?.sku.map((sku) => ({
      name:
        sku.label === "qty5000"
          ? "5000 Stars"
          : sku.label === "qty500"
          ? "500 Stars"
          : "50 Stars",
      key: sku.label,
      ...sku,
    })) || [];

  function onSubmit(values: z.infer<typeof formSchema>) {
    // console.log(values);
  }

  const referralId = GetReferralId();

  const QuantitySelector = ({ onSkuChange }) => {
    const [sku, setSku] = useState<QuantityType>("qty5000");

    useEffect(() => {
      onSkuChange(sku);
    }, [sku]);

    return (
      <div className="space-y-4">
        <span>选择数量：</span>
        <RadioGroup
          value={sku}
          onValueChange={(value) => setSku(value as QuantityType)}
        >
          <div className="space-y-2">
            {displayPlans.map((plan) => (
              <div key={plan.key} className="flex items-center space-x-2">
                <RadioGroupItem value={plan.key} id={plan.key} />
                <Label htmlFor={plan.key}>{plan.name}</Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </div>
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto ">
      <h2 className="text-2xl font-bold text-center mb-4">Telegram Stars</h2>
      {/* 用户名输入框 */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="p-4 space-y-3 bg-gray-800 border-none">
            <div className="space-y-2">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-300">用户名</FormLabel>
                    <FormControl>
                      <Input
                        id="username"
                        placeholder="Telegram 用户名"
                        className="rounded-lg border-input/50 bg-background"
                        type="text"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription className="text-gray-300">
                      请输入自己或他人 Telegram 用户名
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Card>
          <PaymentModal
            plan={plan}
            defaultSku="qty5000"
            variant="new"
            product="TinyTelegramStore"
            onSuccess={() => {
              router.push(`/teshop/tinystore/buy`);
            }}
            skuSelector={(onSkuChange) => (
              <QuantitySelector onSkuChange={onSkuChange} />
            )}
            extraFields={{
              username: form.getValues("username"),
              ...(referralId ? { referral_id: `${referralId}` } : {}),
            }}
          >
            <Button
              type="submit"
              className="w-full rounded-lg h-12 text-base font-medium bg-primary hover:bg-primary/90"
            >
              提交
            </Button>
          </PaymentModal>

          <div className="space-y-4">
            <Card className="p-4 space-y-2 bg-gray-800 border-none text-sm">
              {displayPlans.map((plan) => (
                <div
                  key={plan.variant_id}
                  className="flex justify-between text-gray-300"
                >
                  <span>{plan.name}</span>
                  <span>${plan.usd}</span>
                </div>
              ))}
            </Card>
          </div>
        </form>
      </Form>
    </div>
  );
}
