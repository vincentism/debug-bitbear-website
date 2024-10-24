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
import { AlertCircle, Ban, Check, ChevronLeft, Star } from "lucide-react";
import Loading from "./@loading";
import { Badge } from "@/src/ui/components/ui/badge";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";

import { usePlans, Plan } from "./@service";
import PaymentModal from "./@pay_confirm";
import { Button } from "@/src/ui/components/ui/button";
import PeriodSelector from "./@period";

export default function CheckoutPage() {
  const router = useRouter();
  const { plans, isLoading, error: httpError } = usePlans();

  if (httpError) {
    console.log("httpError", httpError);
    return <div>failed to load</div>;
  }
  if (isLoading || !plans) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline">购买套餐</span>
        </h1>
      </div>

      <Alert className="bg-blue-100 border-blue-400 text-blue-900">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>可使用的支付方式</AlertTitle>
        <AlertDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary">USDT</Badge>
            <Badge variant="secondary">信用卡</Badge>
            <Badge variant="secondary">支付宝</Badge>
            <Badge variant="secondary">微信支付</Badge>
          </div>
        </AlertDescription>
      </Alert>

      {plans.data.map((plan) => (
        <Card key={plan.label} className="mt-4 relative">
          {plan.label === "openai" && (
            <Badge className="absolute top-2 right-2 bg-green-500 text-white">
              最受欢迎!!
            </Badge>
          )}
          {plan.label === "openai-large" && (
            <Badge className="absolute top-2 right-2 bg-red-500 text-white">
              最具性价比!!
            </Badge>
          )}
          {plan.label === "openai-ultra" && (
            <Badge className="absolute top-2 right-2 bg-yellow-500 text-white">
              土豪特供!!
            </Badge>
          )}

          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <CardDescription>
              <span className="text-2xl font-bold">${plan.monthly.usd}</span>/
              每月
              <div className={"mt-1"}>
                <span className="text-sm">${plan.annually.usd}</span>/ 每年
                <Badge className="!normal-case mb-4 ml-2" variant="outline">
                  <span className="text-[10px] text-green-600 font-semibold">
                    -20%OFF
                  </span>
                </Badge>
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                可绑定群组: &nbsp;{plan.features.max_group}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                翻译效果: &nbsp;
                {[...Array(plan.features.quality)].map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 inline-block text-yellow-400"
                  />
                ))}
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                无翻译次数限制
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                变更群组
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                {plan.features.tts ? (
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                ) : (
                  <Ban className="h-4 w-4 mr-2 text-red-500" />
                )}
                语音翻译
              </li>
              {/*
              <li className="flex items-center text-gray-600 text-sm">
                <Check className="h-4 w-4 mr-2 text-green-500" />
                上下文记忆
              </li>
              <li className="flex items-center text-gray-600 text-sm">
                <Ban className="h-4 w-4 mr-2 text-red-500" />
                配置群聊上下文(提高翻译精准度)
              </li> */}
            </ul>
          </CardContent>
          <CardFooter>
            <PaymentModal
              plan={plan}
              variant="new"
              product="TransChat"
              onSuccess={() => {
                router.push(`/teshop/transchat/tickets`);
              }}
              periodSelector={(onPeriodChange) => (
                <PeriodSelector onPeriodChange={onPeriodChange} />
              )}
            >
              <Button className="w-full">购买</Button>
            </PaymentModal>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
