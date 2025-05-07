"use client";

import Link from "next/link";
import { Button } from "@/src/ui/components/ui/button";
import { AlertCircle, ChevronRight, Plus } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { useRouter } from "next/navigation";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { ticketExpired, usePurchasedTickets } from "./checkout/@service";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

// 购买的套餐列表
export default function TicketsPage() {
  const router = useRouter();
  const { t } = useTranslation();

  const { tickets, isLoading, error: httpError } = usePurchasedTickets();
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{t("transchat.plans.plans")}</h1>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            router.push("/teshop/transchat/tickets/checkout");
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> {t("transchat.plans.buy")}
        </Button>
      </div>

      {!isLoading && tickets?.length === 0 && (
        <Alert className="mb-6 border border-green-500 bg-green-100 text-green-800">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{t("confirm.tip")}</AlertTitle>
          <AlertDescription>
            {t("transchat.plans.no_plans", {
              button_name: t("transchat.plans.buy"),
            })}
          </AlertDescription>
        </Alert>
      )}

      <ul className="space-y-4">
        {tickets?.map((ticket) => (
          <li key={ticket.label}>
            <Link
              prefetch={true}
              href={`/teshop/transchat/tickets/${ticket.id}`}
              className="flex items-center p-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex-grow ml-4">
                <span className="text-lg">{ticket.name}</span>
                <p
                  className={cn(
                    "text-sm",
                    ticketExpired(ticket) ? "text-red-500" : "text-gray-400"
                  )}
                >
                  {t("transchat.plans.expired_date", { date: ticket.expire })}
                </p>
                <p className="text-sm text-gray-400">
                  {t("transchat.plans.usage_info", {
                    used: ticket.usage.used,
                    total: ticket.usage.total,
                  })}
                </p>
              </div>
              <ChevronRight className="h-6 w-6 inline" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
