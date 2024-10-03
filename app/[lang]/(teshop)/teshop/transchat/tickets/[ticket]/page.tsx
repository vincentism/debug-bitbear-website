"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/src/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  Unlink,
} from "lucide-react";
import Link from "next/link";
import ChoiceGroup from "./@choice_group";
import { usePlans, usePurchasedTicketTargets } from "../checkout/@service";
import { useAxios } from "@/src/ui/utils/useAxios";
import { toast } from "@/src/ui/components/ui/use-toast";
import PaymentModal from "../checkout/@pay_confirm";
import Loading from "./@loading";

export default function TicketDetailPage({
  params,
}: {
  params: { ticket: number };
}) {
  const router = useRouter();
  const axios = useAxios();

  const {
    plans: plansData,
    isLoading: isPlansLoading,
    error: plansHttpError,
  } = usePlans();

  const {
    ticket,
    isLoading,
    error: httpError,
    mutate,
  } = usePurchasedTicketTargets(params.ticket);

  if (isPlansLoading || isLoading) {
    return <Loading />;
  }

  const handleUnbindTicket = async (bind_target: string) => {
    try {
      await axios().then((ax) =>
        ax.post(`/api/trade/tickets/${ticket.id}/unbind/${bind_target}`)
      );
      toast({
        title: "解绑成功",
        variant: "success",
        duration: 2000,
      });
    } catch (error) {
      // 这里可以添加错误提示
      toast({
        title: "解绑失败",
        variant: "destructive",
        duration: 2000,
      });
    } finally {
      mutate();
    }
  };

  const handleChoice = async (
    choices: { bind_target: string; target_id: number }[]
  ) => {
    try {
      await Promise.all(
        choices.map(async (choice) => {
          const response = await axios().then((ax) =>
            ax.post(
              `/api/trade/tickets/${ticket.id}/bind/${choice.target_id}`,
              {
                product: "TransChat",
              }
            )
          );
        })
      );
    } catch (error) {
      console.error("绑定套餐失败", error);
      toast({
        title: "绑定套餐失败",
        description: error.response.data.msg,
        variant: "destructive",
      });
    } finally {
      // toast({
      //   title: "处理成功",
      //   variant: "success",
      //   duration: 2000,
      // });
      mutate();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block ">当前套餐</span>
        </h1>
      </div>
      <Card className="mb-6 bg-gradient-to-br from-white to-gray-100 shadow-lg border border-gray-200">
        <CardHeader className="bg-opacity-60 backdrop-filter backdrop-blur-sm">
          <CardTitle className="text-2xl font-bold text-gray-800">
            {ticket.name}
          </CardTitle>
          <CardDescription className="text-gray-600">
            <div>
              到期时间: {ticket.expire}
              <span className="ml-2 text-sm text-gray-700 font-medium">
                已绑定群:{" "}
                <span className="font-bold text-blue-600">
                  {ticket.usage.used}
                </span>
                /<span className="text-gray-500">{ticket.usage.total}</span>
              </span>
            </div>
            <div className="mt-4 float-end">
              <PaymentModal
                ticket={ticket}
                variant="renew"
                plan={plansData.data.find(
                  (plan) => plan.label === ticket.label
                )}
              >
                <Button variant="outline" className="" size="sm">
                  <RefreshCw className="mr-2 h-4 w-4" /> 续费
                </Button>
              </PaymentModal>
            </div>
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">绑定的群聊</h2>
        <ChoiceGroup onChoice={handleChoice}>
          <Button variant="outline" size="sm" onClick={() => {}}>
            <Plus className="h-4 w-4 mr-2" />
            绑定群
          </Button>
        </ChoiceGroup>
      </div>
      {ticket.detail.map((plan) => (
        <Card key={plan.bind_target} className="mb-4">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center flex-grow">
              <Link
                href={`/teshop/transchat/groups/${plan.id}`}
                className="flex items-center"
              >
                <img
                  src={plan.target_avatar}
                  alt={`${plan.target_name} avatar`}
                  className="rounded-full h-8 w-8 mr-2"
                />
                <span className="mr-2 truncate max-w-[180px]">
                  {plan.target_name}
                </span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleUnbindTicket(plan.bind_target)}
            >
              <Unlink className="h-4 w-4 mr-2" />
              退出
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
