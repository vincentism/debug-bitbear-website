"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/ui/components/ui/button";
import { AlertCircle, ChevronRight, Plus } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { Skeleton } from "@/src/ui/components/ui/skeleton";

interface Group {
  id: number;
  name: string;
  avatar: string;
}

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  var data: Group[] = [
    {
      avatar: "https://placehold.co/100x100",
      name: "IronManMK2",
      id: -123123123,
    },
    {
      avatar: "https://placehold.co/100x100",
      name: "IronManM2K2xx",
      id: -1231232123,
    },
    {
      avatar: "https://placehold.co/100x100",
      name: "IronManM2K2xx",
      id: -1231232123,
    },
  ];

  useEffect(() => {
    // 模拟从后端获取数据
    const fetchGroups = async () => {
      try {
        // 这里应替换为实际的API调用
        // const response = await fetch("/api/groups");
        // const data = await response.json();
        setGroups(data);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  if (loading) {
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
            }

            window.Telegram.WebApp.openTelegramLink(
              "https://t.me/transchatbot?startgroup"
            );
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> 关联群聊
        </Button>
      </div>

      {!loading && groups.length === 0 && (
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>
            您还没有关联任何群聊。点击右上角的「关联群聊」按钮来添加新的群聊。
          </AlertDescription>
        </Alert>
      )}

      <ul className="space-y-4">
        {groups.map((group) => (
          <li key={group.id}>
            <Link
              href={`/teshop/transchat/groups/${group.id}`}
              className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <img
                src={group.avatar}
                alt={`${group.name} avatar`}
                width={50}
                height={50}
                className="rounded-full"
              />
              <span className="flex-grow ml-4 text-lg">{group.name}</span>
              <ChevronRight className="h-6 w-6 inline" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
