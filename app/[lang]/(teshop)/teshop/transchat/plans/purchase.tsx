"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/src/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { Badge } from "@/src/ui/components/ui/badge";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { Check, ChevronLeft } from "lucide-react";

interface PlanFeature {
  name: string;
  included: boolean;
}

interface Plan {
  id: number;
  name: string;
  price: number;
  interval: "month" | "year";
  features: PlanFeature[];
}

export default function PurchasePage() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const data: Plan = {
    id: 1,
    name: "Basic",
    price: 10,
    interval: "month",
    features: [
      { name: "Feature 1", included: true },
      { name: "Feature 2", included: false },
    ],
  };

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        // 这里应替换为实际的API调用
        // const response = await fetch(`/api/plans/${params.plan}`);
        // const data = await response.json();
        setPlan(data);
      } catch (error) {
        console.error("Failed to fetch plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, []);

  const handlePurchase = () => {
    // 处理购买逻辑
    console.log("Purchase plan:", plan?.id);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-4" />
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-24 mb-2" />
            <Skeleton className="h-4 w-full" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
          </CardContent>
          <CardFooter>
            <Skeleton className="h-10 w-full" />
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (!plan) {
    return <div className="container mx-auto px-4 py-8">Plan not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block truncate ">套餐详情</span>
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{plan.name}</CardTitle>
          <CardDescription>
            <span className="text-3xl font-bold">${plan.price}</span>/
            {plan.interval}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-center">
                {feature.included ? (
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                ) : (
                  <span className="h-4 w-4 mr-2" />
                )}
                {feature.name}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handlePurchase}>
            购买
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
