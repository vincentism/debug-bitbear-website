"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Plus, Unlink } from "lucide-react";
import Link from "next/link";
import ChoiceGroup from "./choice_group";

interface BoundGroup {
  id: number;
  name: string;
  avatar: string;
}

interface CurrentPlan {
  name: string;
  expiryDate: string;
  boundGroups: BoundGroup[];
  usage: {
    used: number;
    total: number;
  };
}

export default function PlanPage() {
  const data: CurrentPlan = {
    name: "Basic",
    expiryDate: "2024-01-01",
    boundGroups: [
      {
        id: 1,
        avatar: "https://placehold.co/100x100",
        name: "Group 1流口水的弗兰克是店里看见数量看得见发送旅客将豆腐",
      },
    ],
    usage: {
      used: 1,
      total: 10,
    },
  };

  const [plan, setPlan] = useState<CurrentPlan | null>(data);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchCurrentPlan = async () => {
      try {
        // 这里应替换为实际的API调用
        const response = await fetch("/api/current-plan");
        const data = await response.json();
        setPlan(data);
      } catch (error) {
        console.error("Failed to fetch current plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentPlan();
  }, []);

  const handleUnbind = async (groupId: number) => {
    // 处理解除绑定逻辑
    console.log("Unbind group:", groupId);
    // 在实际应用中,这里应该调用API来解除绑定,然后更新状态
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-4" />
        <Card className="mb-6">
          <CardHeader>
            <Skeleton className="h-6 w-24 mb-2" />
            <Skeleton className="h-4 w-full" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
          </CardContent>
        </Card>
        <Skeleton className="h-10 w-full mb-4" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  // if (!plan) {
  //   return (
  //     <div className="container mx-auto px-4 py-8">No active plan found</div>
  //   );
  // }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block truncate ">当前套餐</span>
        </h1>
      </div>
      <Card className="mb-6 bg-gradient-to-br from-white to-gray-100 shadow-lg border border-gray-200">
        <CardHeader className="bg-opacity-60 backdrop-filter backdrop-blur-sm">
          <CardTitle className="text-2xl font-bold text-gray-800">
            {plan.name}
          </CardTitle>
          <CardDescription className="text-gray-600">
            到期时间: {plan.expiryDate}
          </CardDescription>
        </CardHeader>
        <CardContent className=" bg-opacity-70">
          <span className="text-sm text-gray-700 font-medium">
            已绑定群:{" "}
            <span className="font-bold text-blue-600">{plan.usage.used}</span>/
            <span className="text-gray-500">{plan.usage.total}</span>
          </span>
        </CardContent>
      </Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">绑定的群聊</h2>
        <ChoiceGroup onChoice={() => {}}>
          <Button variant="outline" size="sm" onClick={() => {}}>
            <Plus className="h-4 w-4 mr-2" />
            绑定群
          </Button>
        </ChoiceGroup>
      </div>
      {plan.boundGroups.map((plan) => (
        <Card key={plan.id} className="mb-4">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center flex-grow">
              <Link
                href={`/teshop/transchat/groups/${plan.id}`}
                className="flex items-center"
              >
                <img
                  src={plan.avatar}
                  alt={`${plan.name} avatar`}
                  className="rounded-full h-8 w-8 mr-2"
                />
                <span className="mr-2 truncate max-w-[180px]">{plan.name}</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleUnbind(plan.id)}
            >
              <Unlink className="h-4 w-4 mr-2" />
              解绑
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
