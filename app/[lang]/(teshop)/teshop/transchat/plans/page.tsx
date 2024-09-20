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
import { useRouter } from "next/navigation";

interface Plan {
  id: number;
  label: string;
  name: string;
  expire: string;
  usage: {
    total: number;
    used: number;
  };
}

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  var data: Plan[] = [
    {
      id: 1,
      label: "IronManMK2",
      name: "套餐A",
      expire: "2024-01-01",
      usage: {
        total: 10,
        used: 1,
      },
    },
    {
      id: 2,
      label: "IronManM2K2xx",
      name: "套餐B",
      expire: "2024-01-01",
      usage: {
        total: 30,
        used: 3,
      },
    },
    {
      id: 3,
      label: "IronManM2K2xx",
      name: "套餐C",
      expire: "2024-01-01",
      usage: {
        total: 20,
        used: 10,
      },
    },
  ];

  useEffect(() => {
    // 模拟从后端获取数据
    const fetchGroups = async () => {
      try {
        // 这里应替换为实际的API调用
        // const response = await fetch("/api/groups");
        // const data = await response.json();
        setPlans(data);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">加载中...</div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">我的套餐</h1>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            router.push("/teshop/transchat/plans/checkout");
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> 购买套餐
        </Button>
      </div>

      {!loading && plans.length === 0 && (
        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>提示</AlertTitle>
          <AlertDescription>
            您还没有购买任何套餐。点击右上角的「购买套餐」按钮来添加新的套餐。
          </AlertDescription>
        </Alert>
      )}

      <ul className="space-y-4">
        {plans.map((plan) => (
          <li key={plan.label}>
            <Link
              href={`/teshop/transchat/plans/${plan.id}`}
              className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex-grow ml-4">
                <span className="text-lg">{plan.name}</span>
                <p className="text-sm text-gray-500">
                  到期时间: {plan.expire} 已使用: {plan.usage.used} /{" "}
                  {plan.usage.total}
                </p>
              </div>
              <ChevronRight className="h-6 w-6 inline" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
