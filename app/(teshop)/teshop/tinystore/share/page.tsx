"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { AlertCircle, ChevronRight, Plus } from "lucide-react";

export default function Page() {
  const router = useRouter();
  return (
    <div className="container mx-auto px-4 py-8 text-gray-200">
      <div className="fixed bottom-24 right-6">
        <button
          className="w-10 h-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg flex items-center justify-center text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          onClick={() => router.push("/teshop/tinystore/share/groups")}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold relative italic ">
          🎉 躺赚10%
          <div className="absolute -bottom-2 left-[20%] w-[60%] h-[1px] bg-gray-200 transform -rotate-3"></div>
          <div className="absolute -bottom-0 left-[15%] w-[60%] h-[1px] bg-gray-200 transform -rotate-3"></div>
        </h1>
      </div>

      {/* 提示 */}
      <div className="mt-4">
        <div className="border-dashed border rounded-lg p-2 px-4 flex justify-between items-center">
          <div className="space-x-2">
            <p className="text-sm text-gray-400">
              将机器人添加到群组中，成交即返佣10%！！ <br />满 100 USDT
              即可提现！
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="border rounded-lg p-2 px-4 flex justify-between items-center hover:bg-gray-800/50 cursor-pointer">
          <div className="space-y-1">
            <h2 className="text-sm text-gray-400">当前佣金</h2>
            <p className="text-2xl font-bold">¥ 0.00</p>
          </div>
          <div className="text-gray-400 flex items-center gap-2">
            <div className="flex flex-col items-end gap-1 text-xs text-gray-400">
              <span className="cursor-pointer ">提现</span>
              <span className="cursor-pointer ">佣金</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="mt-4 text-center text-sm text-gray-400">
        当前无任何群组，请先添加群组
      </div>
    </div>
  );
}
