"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import CurrentCommission from "../@current_commission";

export default function Page() {
  const router = useRouter();
  return (
    <div className="text-gray-100 container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block truncate ">佣金</span>
        </h1>
      </div>

      <CurrentCommission onlyCommission />
    </div>
  );
}
