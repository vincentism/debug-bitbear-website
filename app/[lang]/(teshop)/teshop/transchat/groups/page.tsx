"use client";

import Link from "next/link";
import { Button } from "@/src/ui/components/ui/button";
import { AlertCircle, ChevronRight, Plus, RefreshCw } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { getBotName, useBoundGroups } from "./@service";

export default function GroupsPage() {
  const { groups, isLoading, error: httpError } = useBoundGroups();
  if (isLoading || !groups) {
    // 骨架
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        <ul className="space-y-4">
          {[1, 2, 3].map((index) => (
            <li key={index}>
              <div className="flex items-center p-4 bg-white rounded-lg shadow">
                <Skeleton className="w-12 h-12 rounded-full" />
                <Skeleton className="flex-grow ml-4 h-6 w-32" />
                <Skeleton className="h-6 w-6" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">我的群聊</h1>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            const userAgent = navigator.userAgent;
            if (/iPad|iPhone|iPod|android/.test(userAgent)) {
              console.log("当前设备是 移动端");
            } else {
              console.log("当前设备是 桌面端");
            }
            const botName = getBotName();

            window.Telegram.WebApp.openTelegramLink(
              `https://t.me/${botName}?startgroup`
            );
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> 关联群聊
        </Button>
      </div>

      {!isLoading && groups.targets.length === 0 && (
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>
            您还没有关联任何群聊。点击右上角的「关联群聊」按钮来添加新的群聊。
          </AlertDescription>
        </Alert>
      )}

      <ul className="space-y-4">
        {groups.targets.map((group) => (
          <li key={group.id}>
            <Link
              href={`/teshop/transchat/groups/${group.id}`}
              className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <img
                src={group.avatar}
                alt={`${group.name} avatar`}
                width={35}
                height={35}
                className="rounded-full"
              />
              <span className="flex-grow ml-4 text-lg">{group.name}</span>
              <ChevronRight className="h-6 w-6 inline" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            // 这里可以添加刷新逻辑，例如重新获取群组列表
            // 如果使用了 SWR，可以调用 mutate 函数来刷新数据
            // mutate('/api/target/TransChat/all');
          }}
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          刷新列表
        </Button>
      </div>
    </div>
  );
}
