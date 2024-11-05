"use client";

import React from "react";
import { useRouter } from "next/navigation";
import CurrentCommission from "./@current_commission";
import RelatedGroup from "./@related_group";
import { useAxios } from "@/src/ui/utils/useAxios";
import { useProductDetail } from "@/src/ui/components/product/products";

export default function Page() {
  const { detail } = useProductDetail("TinyTelegramStore");

  return (
    <div className="container mx-auto px-4 py-8 text-gray-200">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold relative italic ">
          🎉 躺赚{detail?.commission ? detail.commission * 100 : 0}%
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

      <CurrentCommission />
      <RelatedGroup />
    </div>
  );
}
