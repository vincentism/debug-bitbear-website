"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Products from "@/src/ui/components/product/products";
import Feedback from "@/src/ui/components/product/feedback";

export default function Page() {
  return (
    <div className="container mx-auto px-4 py-8 text-gray-100 space-y-2">
      <Alert className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>提示</AlertTitle>
        <AlertDescription>
          <div>更多功能正在完善中...</div>
          <div>您还希望使用USDT购买什么呢？联系我们！</div>
        </AlertDescription>
      </Alert>
      <Feedback />
      <Products hideProducts={["TinyStore"]} />
    </div>
  );
}
