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

type Period = "biannually" | "annually" | "quarterly";

type Props = {
  params: {
    product: string;
  };
};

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

export default function TelegramPremium() {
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
  const plan = plans?.data.filter((plan) => plan.label === "premium")[0];
  const displayPlans = [
    { name: "一年", ...plan.annually },
    { name: "六个月", ...plan.biannually },
    { name: "三个月", ...plan.quarterly },
  ];

  function onSubmit(values: z.infer<typeof formSchema>) {
    // console.log(values);
  }

  const referralId = GetReferralId();

  const PeriodSelector = ({ onPeriodChange }) => {
    const [period, setPeriod] = useState<Period>("annually");

    useEffect(() => {
      onPeriodChange(period);
    }, [period]);

    return (
      <div className="space-y-4">
        <span>选择周期：</span>
        <RadioGroup
          value={period}
          onValueChange={(value) => setPeriod(value as Period)}
        >
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="annually" id="annually" />
              <Label htmlFor="annually">一年</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="biannually" id="biannually" />
              <Label htmlFor="biannually">六个月</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="quarterly" id="quarterly" />
              <Label htmlFor="quarterly">三个月</Label>
            </div>
          </div>
        </RadioGroup>
      </div>
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto ">
      <h2 className="text-2xl font-bold text-center mb-4">Telegram Premium</h2>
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
                      <span className="block text-red-500">
                        如果您或他人已开通 Premium，无法重复续订。
                      </span>
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Card>
          <PaymentModal
            plan={plan}
            variant="new"
            defaultPeriod="annually"
            product="TinyTelegramStore"
            onSuccess={() => {
              router.push(`/teshop/tinystore/buy`);
            }}
            periodSelector={(onPeriodChange) => (
              <PeriodSelector onPeriodChange={onPeriodChange} />
            )}
            extraFields={{
              username: form.getValues("username"),
              ...(referralId ? { referral_id: `${referralId}` } : {}),
            }}
          >
            <Button
              type="submit"
              className="w-full rounded-lg h-12 text-base font-medium bg-primary hover:bg-primary/90"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                const user = window.Telegram.WebApp.initDataUnsafe.user;
                if (
                  user?.username === form.getValues("username") &&
                  user?.is_premium
                ) {
                  toast({
                    title: "提示",
                    description: "您已开通 Premium，无法重复续订。",
                  });
                  e.preventDefault();
                }
              }}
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
