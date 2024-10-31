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
    <div className="container mx-auto px-4 py-8">
      <Alert className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>提示</AlertTitle>
        <AlertDescription>更多功能正在完善中...</AlertDescription>
      </Alert>
    </div>
  );
}
