"use client";

import { Suspense, useEffect, useState } from "react";
import Loading from "./loading";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Unlink,
  Link as LinkIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/src/ui/components/ui/button";

// group 是 group id
export default function GroupPage({ params }: { params: { group: number } }) {
  const router = useRouter();
  const groupId = params.group;
  const [loading, setLoading] = useState(true);

  console.info(groupId);

  const group = {
    id: 1,
    name: "群聊名称实力对抗肌肤实力对抗肌肤",
    avatar: "https://placehold.co/100x100",
    language: [
      {
        from: "🇨🇳中",
        to: "🇬🇧英",
      },
      {
        from: "🇬🇧英",
        to: "🇨🇳中",
      },
    ],
    plans: {
      name: "免费",
      expire: "2024-01-01",
    },
  };

  useEffect(() => {
    // 模拟从后端获取数据
    const fetchGroups = async () => {
      try {
        // 这里应替换为实际的API调用
        // const response = await fetch("/api/groups");
        // const data = await response.json();
        // setGroups(data);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  // 如果 loding 则显示 loading
  if (loading) {
    // 骨架
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold w-full text-center">
            <a onClick={() => router.back()} className="absolute left-4">
              <ChevronLeft className="h-6 w-6 inline" />
            </a>
            <span className="inline-block truncate ">群设置</span>
          </h1>
        </div>
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <img
              src={group.avatar}
              alt={`${group.name} avatar`}
              width={50}
              height={50}
              className="rounded-full"
            />
            <span className="ml-4 text-lg truncate whitespace-nowrap overflow-hidden max-w-[calc(100%-88px)]">
              {group.name}
            </span>
          </div>
        </div>

        <div className="space-y-0">
          <div className="flex justify-between items-center p-4 bg-white rounded-t-lg shadow">
            <span className="text-sm font-medium text-gray-500">套餐名称</span>
            <span className="text-sm font-semibold">{group.plans.name}</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-white shadow">
            <span className="text-sm font-medium text-gray-500">
              套餐截止时间
            </span>
            <span className="text-sm font-semibold">{group.plans.expire}</span>
          </div>
          {/* 如果有所属付费套餐则显示退出套餐按钮 */}
          <div className="flex justify-between items-center p-4 bg-white shadow">
            <span className="text-sm font-medium text-gray-500">退出套餐</span>
            <span className="text-sm font-semibold">
              <Button
                variant="default"
                size="sm"
                onClick={() => console.log("退出套餐")}
              >
                <Unlink className="h-4 w-4" />
              </Button>
            </span>
          </div>
          <div className="flex justify-between items-center p-4 bg-white shadow">
            <span className="text-sm font-medium text-gray-500">加入套餐</span>
            <span className="text-sm font-semibold">
              <Button
                variant="default"
                size="sm"
                onClick={() => console.log("加入套餐")}
              >
                <LinkIcon className="h-4 w-4" />
              </Button>
            </span>
          </div>

          <div className="flex justify-between items-center p-1 bg-white rounded-b-lg shadow"></div>
        </div>

        <h5 className="text-sm mt-6 ml-2">语言配置</h5>
        <ul className="space-y-0 mt-2">
          <li key={group.id}>
            <Link
              className="flex items-center p-4 bg-white rounded-t-lg shadow transition-shadow duration-200"
              href={""}
            >
              <span className="flex-grow ml-4 text-lg">
                🇨🇳中 <ArrowRight className="inline" /> 🇬🇧英
              </span>
              <ChevronRight className="h-6 w-6 inline" />
            </Link>
          </li>
          <li key={group.id}>
            <Link
              className="flex items-center p-4 bg-white rounded-b-lg shadow transition-shadow duration-200"
              href={""}
            >
              <span className="flex-grow ml-4 text-lg">
                🇬🇧英 <ArrowRight className="inline" /> 🇨🇳中
              </span>
              <ChevronRight className="h-6 w-6 inline" />
            </Link>
          </li>
        </ul>

        <div className="space-y-4 mt-6">
          <Button
            variant="destructive"
            className="w-full justify-between text-left"
            onClick={() => {}}
          >
            <span>解除绑定</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </Suspense>
    </div>
  );
}
