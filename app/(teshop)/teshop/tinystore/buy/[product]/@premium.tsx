"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "@/src/ui/components/ui/button";
import { Input } from "@/src/ui/components/ui/input";
import { Label } from "@/src/ui/components/ui/label";
import { Card } from "@/src/ui/components/ui/card";
import { useState } from "react";

type Props = {
  params: {
    product: string;
  };
};

export default function TelegramPremium() {
  const [username, setUsername] = useState("");

  const handleSubmit = async () => {
    try {
      // 处理提交逻辑
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } finally {
      //
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      {/* 用户名输入框 */}
      <Card className="p-4 space-y-3">
        <div className="space-y-2">
          <Label htmlFor="username" className="text-sm text-muted-foreground">
            用户名
          </Label>
          <Input
            id="username"
            placeholder="请输入用户名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="rounded-lg border-input/50 bg-background"
          />
        </div>
      </Card>

      {/* 提交按钮 */}
      <Button
        onClick={handleSubmit}
        className="w-full rounded-lg h-12 text-base font-medium bg-primary hover:bg-primary/90"
      >
        确认下单
      </Button>
    </div>
  );
}
