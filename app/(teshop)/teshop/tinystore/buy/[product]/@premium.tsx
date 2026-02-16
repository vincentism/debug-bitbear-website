"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Button } from "@/src/ui/components/ui/button";
import { Card } from "@/src/ui/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PaymentModal,
  TelegramUsernameInput,
  usePlans,
} from "@/src/ui/components/payment";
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
import { useAxios } from "@/src/ui/utils/useAxios";
import { searchRecipient, TinystoreRecipient } from "./@service";

type Period = "biannually" | "annually" | "quarterly";

const periodMap = {
  annually: "一年",
  biannually: "六个月",
  quarterly: "三个月",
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
  const axios = useAxios();
  const [isSearchingRecipient, setIsSearchingRecipient] = useState(false);
  const [recipient, setRecipient] = useState<TinystoreRecipient | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  useEffect(() => {
    const username = window.Telegram.WebApp.initDataUnsafe.user?.username || "";
    form.setValue("username", username);
  }, [form]);

  const { plans, isLoading, error: httpError } = usePlans("TinyTelegramStore");
  if (isLoading || !!httpError) {
    console.log("httpError", httpError, isLoading);
    return <div>Loading...</div>;
  }

  // 转成map
  const premium = plans?.data.find((plan) => plan.label === "premium");

  const displayPlans =
    premium.sku.map((p) => ({
      name: periodMap[p.label],
      key: p.label,
      ...p,
    })) || [];

  const referralId = GetReferralId();
  const usernameValue = form.watch("username");

  const PeriodSelector = ({ onSkuChange }) => {
    const [sku, setSku] = useState<Period>("annually");

    useEffect(() => {
      onSkuChange(sku);
    }, [sku]);

    return (
      <div className="space-y-4">
        {recipient && (
          <div className="rounded-md border border-emerald-600/40 bg-emerald-600/10 p-3 mb-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-6 w-6">
                <AvatarImage src={recipient.photo} alt={recipient.name} />
                <AvatarFallback>
                  {recipient.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-gray-200">
                  赠送给 {recipient.name}
                </p>
              </div>
            </div>
          </div>
        )}
        <span>选择周期：</span>
        <RadioGroup
          value={sku}
          onValueChange={(value) => setSku(value as Period)}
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

  const beforeOpen = async () => {
    const rawUsername = form.getValues("username");
    const username = rawUsername.trim();

    if (username !== rawUsername) {
      form.setValue("username", username, {
        shouldDirty: true,
        shouldTouch: true,
      });
    }

    const isValid = await form.trigger("username");
    if (!isValid) {
      setRecipient(null);
      return false;
    }

    try {
      setIsSearchingRecipient(true);
      const found = await axios().then((ax) => searchRecipient(ax, username));
      setRecipient(found);
      form.clearErrors("username");
      return true;
    } catch (error) {
      setRecipient(null);
      form.setError("username", {
        type: "manual",
        message: "用户名校验失败，请确认后重试",
      });
      return false;
    } finally {
      setIsSearchingRecipient(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto ">
      <h2 className="text-2xl font-bold text-center mb-4">Telegram Premium</h2>
      {/* 用户名输入框 */}
      <Form {...form}>
        <form className="space-y-8">
          <Card className="p-4 space-y-3 bg-gray-800 border-none">
            <div className="space-y-2">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-300">用户名</FormLabel>
                    <FormControl>
                      <TelegramUsernameInput
                        {...field}
                        id="username"
                        placeholder="Telegram 用户名"
                        onChange={(event) => {
                          setRecipient(null);
                          form.clearErrors("username");
                          field.onChange(event);
                        }}
                        onClear={() => {
                          setRecipient(null);
                          form.clearErrors("username");
                          field.onChange("");
                          form.setFocus("username");
                        }}
                      />
                    </FormControl>
                    <FormDescription className="text-gray-300">
                      请输入自己或他人 Telegram 用户名
                      {/* <span className="block text-red-500">
                        如果您或他人已开通 Premium，无法重复续订。
                      </span> */}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Card>
          <PaymentModal
            plan={premium}
            variant="new"
            defaultSku="annually"
            product="TinyTelegramStore"
            onSuccess={() => {
              router.push(`/teshop/tinystore/buy`);
            }}
            skuSelector={(onSkuChange) => (
              <PeriodSelector onSkuChange={onSkuChange} />
            )}
            beforeOpen={beforeOpen}
            extraFields={{
              username: form.getValues("username").trim(),
              ...(referralId ? { referral_id: `${referralId}` } : {}),
            }}
          >
            <Button
              type="button"
              disabled={!usernameValue?.trim() || isSearchingRecipient}
              className="w-full rounded-lg h-12 text-base font-medium bg-primary hover:bg-primary/90"
            >
              {isSearchingRecipient ? "验证中..." : "提交"}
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
