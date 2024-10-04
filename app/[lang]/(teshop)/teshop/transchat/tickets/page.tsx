"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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
import { PurchasedTicket, usePurchasedTickets } from "./checkout/@service";
import { cn } from "@/lib/utils";
import { Badge } from "@/src/ui/components/ui/badge";

// 购买的套餐列表
export default function TicketsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const { tickets, isLoading, error: httpError } = usePurchasedTickets();
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">加载中...</div>
    );
  }

  const expired = (ticket: PurchasedTicket) => {
    const expiredDate = new Date(ticket.expire);
    return expiredDate < new Date();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">我的套餐</h1>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            router.push("/teshop/transchat/tickets/checkout");
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> 购买套餐
        </Button>
      </div>

      {!isLoading && tickets.length === 0 && (
        <Alert className="mb-6 border border-green-500 bg-green-100 text-green-800">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>
            您还没有购买任何套餐。点击右上角的「购买套餐」按钮来添加新的套餐。
          </AlertDescription>
        </Alert>
      )}

      <ul className="space-y-4">
        {tickets.map((ticket) => (
          <li key={ticket.label}>
            <Link
              href={`/teshop/transchat/tickets/${ticket.id}`}
              className="flex items-center p-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex-grow ml-4">
                <span className="text-lg">{ticket.name}</span>
                <p
                  className={cn(
                    "text-sm",
                    expired(ticket) ? "text-red-500" : "text-gray-400"
                  )}
                >
                  到期日期: {ticket.expire}
                </p>
                <p className="text-sm text-gray-400">
                  已绑定群: {ticket.usage.used}/{ticket.usage.total}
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
