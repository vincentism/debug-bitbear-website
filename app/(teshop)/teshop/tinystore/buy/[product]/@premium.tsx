"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "@/src/ui/components/ui/button";
import { Input } from "@/src/ui/components/ui/input";
import { Label } from "@/src/ui/components/ui/label";
import { Card } from "@/src/ui/components/ui/card";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/ui/components/ui/form";
import { useForm } from "react-hook-form";

type Props = {
  params: {
    product: string;
  };
};

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
});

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

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  return (
    <div className="p-4 max-w-md mx-auto text-gray-300">
      <h2 className="text-2xl font-bold text-center mb-4">Telegram Premium</h2>
      {/* 用户名输入框 */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="p-4 space-y-3 bg-gray-800 border-none">
            <div className="space-y-2">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>用户名</FormLabel>
                    <FormControl>
                      <Input
                        id="username"
                        placeholder="请输入自己或他人 Telegram 用户名"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="rounded-lg border-input/50 bg-background"
                      />
                    </FormControl>
                    <FormDescription>
                      This is your public display name.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Card>
          <Button
            type="submit"
            className="w-full rounded-lg h-12 text-base font-medium bg-primary hover:bg-primary/90"
          >
            提交订单
          </Button>
        </form>
      </Form>
    </div>
  );
}
