"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function Page() {
  const router = useRouter();
  return (
    <div className="container mx-auto px-4 py-8 text-gray-200">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold relative italic ">
          躺赚10%
          <div className="absolute -bottom-2 left-[20%] w-[60%] h-[1px] bg-gray-200 transform -rotate-3"></div>
          <div className="absolute -bottom-0 left-[15%] w-[60%] h-[1px] bg-gray-200 transform -rotate-3"></div>
        </h1>
      </div>
    </div>
  );
}
