import { ChevronRight } from "lucide-react";

export default function CurrentCommission() {
  return (
    <>
      <div className="mt-4">
        <div className="border rounded-lg p-2 px-4 flex justify-between items-center hover:bg-gray-800/50 cursor-pointer">
          <div className="space-y-1">
            <h2 className="text-sm text-gray-400">当前佣金</h2>
            <p className="text-2xl font-bold">¥ 0.00</p>
          </div>
          <div className="text-gray-400 flex items-center gap-2">
            <div className="flex flex-col items-end gap-1 text-xs text-gray-400">
              <span className="cursor-pointer ">提现</span>
              <span className="cursor-pointer ">佣金</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>
    </>
  );
}
