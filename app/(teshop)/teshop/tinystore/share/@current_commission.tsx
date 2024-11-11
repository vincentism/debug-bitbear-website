"use client";

import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CurrentCommission({
  onlyCommission,
}: {
  onlyCommission?: boolean;
}) {
  const router = useRouter();

  return (
    <>
      <div className="mt-4">
        <div
          className={cn(
            "border rounded-lg p-2 px-4 flex justify-between items-center ",
            !onlyCommission && "hover:bg-gray-800/50 cursor-pointer"
          )}
          onClick={() => {
            router.push("/teshop/tinystore/share/commission");
          }}
        >
          <div className="space-y-1">
            <h2 className="text-sm text-gray-400">当前佣金</h2>
            <p className="text-2xl font-bold">¥ 0.00</p>
          </div>
          {!onlyCommission && (
            <div className="text-gray-400 flex items-center gap-2">
              <div className="flex flex-col items-end gap-1 text-xs text-gray-400">
                <span className="cursor-pointer ">提现</span>
                <span className="cursor-pointer ">佣金</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
