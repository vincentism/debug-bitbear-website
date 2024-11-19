"use client";

import { ChevronLeft, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import CurrentCommission from "../@current_commission";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";
import Records from "./@records";
import Withdraws from "./@withdraws";

export default function Page() {
  const router = useRouter();
  return (
    <div className="text-gray-100 container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a onClick={() => router.back()} className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <span className="inline-block truncate ">佣金</span>
        </h1>
      </div>

      <CurrentCommission onlyCommission />

      <div className="mt-4">
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="history">佣金记录</TabsTrigger>
            <TabsTrigger value="withdraw">提现记录</TabsTrigger>
          </TabsList>
          <TabsContent value="history">
            <div className="space-y-2">
              <div className="rounded-lg border py-2 px-4">
                <Records />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="withdraw">
            <div className="space-y-4">
              <div className="rounded-lg border py-2 px-4">
                <Withdraws />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
