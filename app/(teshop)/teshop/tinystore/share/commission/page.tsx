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
import GoBack from "@/src/ui/components/navbar/GoBack";

export default function Page() {
  const router = useRouter();
  return (
    <div className="text-gray-100 container mx-auto p-4">
      <GoBack title="佣金" />

      <CurrentCommission onlyCommission />

      <div className="mt-4">
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="history">佣金记录</TabsTrigger>
            <TabsTrigger value="withdraw">提现记录</TabsTrigger>
          </TabsList>
          <TabsContent value="history">
            <div className="space-y-2">
              <Records />
            </div>
          </TabsContent>
          <TabsContent value="withdraw">
            <div className="space-y-4">
              <Withdraws />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
