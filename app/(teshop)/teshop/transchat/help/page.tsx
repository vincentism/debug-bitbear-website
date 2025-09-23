"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Migrate from "./migrate";
import { Button } from "@/src/ui/components/ui/button";
import Products from "@/src/ui/components/product/products";
import Feedback from "@/src/ui/components/product/feedback";

export default function Page() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-2">
      <Alert className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>从 www.bitbear.net 迁移到此</AlertTitle>
        <AlertDescription>
          <hr className="my-3" />
          <Migrate>
            <Button>开始迁移</Button>
          </Migrate>
        </AlertDescription>
      </Alert>
      {/* <Alert className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>提示</AlertTitle>
        <AlertDescription>更多功能正在完善中...</AlertDescription>
      </Alert> */}
      <Feedback />
      <Products hideProducts={["TransChat"]} />
    </div>
  );
}
