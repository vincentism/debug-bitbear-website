/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  Settings,
  Trash,
  Unlink,
} from "lucide-react";
import Link from "next/link";
import ChoiceGroup from "./@choice_group";
import {
  ticketExpired,
  ticketOwnSettings,
  useTicketDetail,
} from "../checkout/@service";
import { PaymentModal, usePlans } from "@/src/ui/components/payment";
import { useAxios } from "@/src/ui/utils/useAxios";
import { toast } from "@/src/ui/components/ui/use-toast";
import Loading from "./@loading";
import PeriodSelector from "../checkout/@period";
import { useTranslation } from "react-i18next";
import SettingsModal from "./@settings";
import { cn } from "@/lib/utils";

export default function TicketDetailPage({
  params,
}: {
  params: { ticket: number };
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const axios = useAxios();

  const {
    plans: plansData,
    isLoading: isPlansLoading,
    error: plansHttpError,
  } = usePlans("TransChat");

  const {
    ticket,
    isLoading,
    error: ticketHttpError,
    mutate,
  } = useTicketDetail(params.ticket);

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
      mutate();
    }
  };

  const handleDeleteTicket = async () => {
    try {
      await axios().then((ax) =>
        ax.delete(`/api/trade/tickets/${ticket.id}/remove`)
      );
      toast({
        title: "删除成功",
        variant: "success",
        duration: 2000,
      });
      router.push("/teshop/transchat/tickets");
    } catch (error) {
      toast({
        title: "删除失败",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block ">
            {t("transchat.plans.current_plan")}
          </span>
        </h1>
      </div>
      <Card className="mb-6 bg-gradient-to-br from-white to-gray-100 shadow-lg border border-gray-200">
        <CardHeader className="bg-opacity-60 backdrop-filter backdrop-blur-sm">
          <CardTitle className="text-2xl font-bold text-gray-800">
            {ticket.name}
          </CardTitle>
          <CardDescription className="text-gray-600">
            <div>
              {t("transchat.plans.expired_date", { date: ticket.expire })}
              <span className="ml-2 text-sm text-gray-700 font-medium">
                {t("transchat.plans.usage_info", {
                  used: ticket.usage.used,
                  total: ticket.usage.total,
                })}
              </span>
            </div>
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="mt-2 flex gap-2 justify-between">
        <div className="flex gap-2">
          {ticketExpired(ticket) && (
            <Button
              variant="destructive"
              className=""
              size="sm"
              onClick={handleDeleteTicket}
            >
              <Trash className="mr-1 h-4 w-4" /> {t("confirm.delete")}
            </Button>
          )}
          <PaymentModal
            ticket={ticket}
            variant="renew"
            plan={plansData.data.find((plan) => plan.label === ticket.label)}
            product="TransChat"
            onSuccess={() => {
              router.push(`/teshop/transchat/tickets`); // 重定向到 套餐页面
            }}
            periodSelector={(onPeriodChange) => (
              <PeriodSelector onPeriodChange={onPeriodChange} />
            )}
          >
            <Button variant="default" className="" size="sm">
              <RefreshCw className="mr-1 h-4 w-4" /> {t("payment.renew")}
            </Button>
          </PaymentModal>
        </div>

        {ticketOwnSettings(ticket) && (
          <div className={"flex gap-2"}>
            <SettingsModal>
              <Button
                variant="outline"
                className=""
                size="sm"
                disabled={ticketExpired(ticket)}
              >
                <Settings className="mr-1 h-4 w-4" />
                {t("product.common.settings")}
              </Button>
            </SettingsModal>
          </div>
        )}
      </div>

      <hr className="mt-4" />

      <div className="flex justify-between items-center mb-4 mt-2">
        <h2 className="text-xl font-semibold">
          {t("transchat.groups.bound_groups")}
        </h2>
        <ChoiceGroup onChoice={handleChoice}>
          <Button
            disabled={ticketExpired(ticket)}
            variant="outline"
            size="sm"
            onClick={() => {}}
          >
            <Plus className="h-4 w-4 mr-1" />
            {t("transchat.groups.bind_group")}
          </Button>
        </ChoiceGroup>
      </div>

      {ticket.detail.map((plan) => (
        <Card key={plan.bind_target} className="mb-4">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center flex-grow">
              <Link
                prefetch={true}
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
              {t("transchat.groups.unbind_group")}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
