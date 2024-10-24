"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

type Props = {
  params: {
    product: string;
  };
};

export default function TelegramPremium() {
  return (
    <div>
      <h1>Telegram Premium</h1>
    </div>
  );
}
