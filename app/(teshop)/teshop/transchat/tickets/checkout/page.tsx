"use client";

import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { AlertCircle, Ban, Check, ChevronLeft, Info, Star } from "lucide-react";
import Loading from "./@loading";
import { Badge } from "@/src/ui/components/ui/badge";

import {
  convertPlan,
  PaymentModal,
  Plan,
  usePlans,
} from "@/src/ui/components/payment";
import { Button } from "@/src/ui/components/ui/button";
import PeriodSelector from "./@period";
import PaymentsAlert from "@/src/ui/components/payment/payments_alert";
import { useTranslation } from "react-i18next";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/ui/components/ui/popover";
import GoBack from "@/src/ui/components/navbar/GoBack";

export default function CheckoutPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { plans, isLoading, error: httpError } = usePlans("TransChat");

  if (httpError) {
    console.log("httpError", httpError);
    return <div>failed to load</div>;
  }
  if (isLoading || !plans) {
    return <Loading />;
  }
  const filteredPlans = plans.data.filter((plan) => {
    return plan.label !== "normal";
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <GoBack title={t("transchat.plans.buy_title")} />

      <PaymentsAlert />

      {filteredPlans.map((plan) => (
        <Card key={plan.label} className="mt-4 relative">
          {plan.label === "openai" && (
            <Badge className="absolute top-2 right-2 bg-green-500 text-white">
              {t("transchat.plans.badge.most_popular")}
            </Badge>
          )}
          {plan.label === "openai-large" && (
            <Badge className="absolute top-2 right-2 bg-red-500 text-white">
              {t("transchat.plans.badge.best_value")}
            </Badge>
          )}
          {plan.label === "openai-ultra" && (
            <Badge className="absolute top-2 right-2 bg-yellow-500 text-white">
              {t("transchat.plans.badge.best_choice")}
            </Badge>
          )}
          {plan.label === "openai-mega" && (
            <Badge className="absolute top-2 right-2 bg-blue-500 text-white">
              {t("transchat.plans.badge.big_size")}
            </Badge>
          )}
          {plan.label === "openai-zetta" && (
            <Badge className="absolute top-2 right-2 bg-purple-500 text-white">
              {t("transchat.plans.badge.big_bomb")}
            </Badge>
          )}

          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <CardDescription>
              <span className="text-2xl font-bold">${plan.monthly.usd}</span>/
              {t("transchat.plans.month")}
              <span className={"mt-1"}>
                <span className="text-sm"> - ${plan.annually.usd}</span>/
                {t("transchat.plans.year")}
                <Badge className="!normal-case ml-1" variant="outline">
                  <span className="text-[10px] text-green-600 font-semibold">
                    -17%OFF
                  </span>
                </Badge>
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.features.quality == 5 ? (
                <li className="flex items-center text-gray-600 text-sm font-bold">
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                  {t("transchat.plans.detail.model")}: &nbsp;
                  {t("transchat.plans.detail.model_name_gpt41")}
                </li>
              ) : (
                <li className="flex items-center text-gray-600 text-sm ">
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                  {t("transchat.plans.detail.model")}: &nbsp;
                  {t("transchat.plans.detail.model_name_normal")}
                </li>
              )}
              <li className="flex items-center text-gray-600 text-sm font-bold">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                {t("transchat.plans.detail.bound_groups_number")}: &nbsp;
                {plan.features.max_group}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                {t("transchat.plans.detail.max_langs")}: &nbsp;
                {plan.features.max_langs}
                <Popover>
                  <PopoverTrigger>
                    <Info className="h-4 w-4 ml-1 text-gray-500" />
                  </PopoverTrigger>
                  <PopoverContent className="bg-black text-white" side="top">
                    {t("transchat.plans.detail.max_langs_tip")}
                  </PopoverContent>
                </Popover>
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                {t("transchat.plans.detail.translation_effect")}: &nbsp;
                {[...Array(plan.features.quality)].map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 inline-block text-yellow-400"
                  />
                ))}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                {t("transchat.plans.detail.unlimited_translation")}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                {t("transchat.plans.detail.no_ads")}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                {plan.features.tts ? (
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                ) : (
                  <Ban className="h-4 w-4 mr-2 text-red-500" />
                )}
                {t("transchat.plans.detail.voice_translation")}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                {plan.features.custom_translator ? (
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                ) : (
                  <Ban className="h-4 w-4 mr-2 text-red-500" />
                )}
                {t("transchat.plans.detail.custom_translator")}
                <Popover>
                  <PopoverTrigger>
                    <Info className="h-4 w-4 ml-1 text-gray-500" />
                  </PopoverTrigger>
                  <PopoverContent className="bg-black text-white" side="top">
                    {t("transchat.plans.detail.custom_translator_tip")}
                  </PopoverContent>
                </Popover>
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                {plan.features.translate_perception ? (
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                ) : (
                  <Ban className="h-4 w-4 mr-2 text-red-500" />
                )}
                {t("transchat.plans.detail.translate_perception")}
                <Popover>
                  <PopoverTrigger>
                    <Info className="h-4 w-4 ml-1 text-gray-500" />
                  </PopoverTrigger>
                  <PopoverContent className="bg-black text-white" side="top">
                    {t("transchat.plans.detail.translate_perception_tip")}
                  </PopoverContent>
                </Popover>
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                {plan.features.custom_bot ? (
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                ) : (
                  <Ban className="h-4 w-4 mr-2 text-red-500" />
                )}
                {t("transchat.plans.detail.custom_bot")}
                <Popover>
                  <PopoverTrigger>
                    <Info className="h-4 w-4 ml-1 text-gray-500" />
                  </PopoverTrigger>
                  <PopoverContent className="bg-black text-white" side="top">
                    {t("transchat.plans.detail.custom_bot_tip")}
                  </PopoverContent>
                </Popover>
              </li>

              {/* <li className="flex items-center text-gray-600 text-sm">
                <Ban className="h-4 w-4 mr-2 text-red-500" />
                配置群聊上下文(提高翻译精准度)
              </li> */}
            </ul>
          </CardContent>
          <CardFooter>
            <PaymentModal
              plan={convertPlan(plan)}
              variant="new"
              product="TransChat"
              onSuccess={() => {
                router.push(`/teshop/transchat/tickets`);
              }}
              skuSelector={(onPeriodChange) => (
                <PeriodSelector onPeriodChange={onPeriodChange} />
              )}
            >
              <Button className="w-full">
                {t("transchat.plans.purchase")}
              </Button>
            </PaymentModal>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
