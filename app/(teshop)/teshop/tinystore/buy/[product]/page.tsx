"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import TelegramPremium from "./@premium";
import TelegramStars from "./@starts";

type Props = {
  params: {
    product: "telegram-premium" | "telegram-stars";
  };
};

export default function Page({ params }: Props) {
  const router = useRouter();
  const product = params.product;

  const Product = () => {
    switch (product) {
      case "telegram-premium":
        return <TelegramPremium />;
      case "telegram-stars":
        return <TelegramStars />;
      default:
        return <div>产品不存在</div>;
    }
  };

  return (
    <div className="text-gray-100 container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block truncate ">购买</span>
        </h1>
      </div>

      <Product />
    </div>
  );
}
