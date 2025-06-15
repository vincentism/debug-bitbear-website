"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import TelegramPremium from "./@premium";
import TelegramStars from "./@starts";
import GoBack from "@/src/ui/components/navbar/GoBack";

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
      <GoBack title="购买" />
      <Product />
    </div>
  );
}
