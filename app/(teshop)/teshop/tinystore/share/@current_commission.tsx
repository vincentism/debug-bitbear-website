"use client";

import { cn } from "@/src/lib/utils";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { ChevronRight, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { Balance } from "./@utils";
import { toast } from "@/src/ui/components/ui/use-toast";
import { Button } from "@/src/ui/components/ui/button";
import {
  DialogHeader,
  DialogFooter,
  DialogTrigger,
  DialogTitle,
  DialogContent,
  Dialog,
} from "@/src/ui/components/ui/dialog";
import { Label } from "@/src/ui/components/ui/label";
import { Input } from "@/src/ui/components/ui/input";
import { useState } from "react";

export default function CurrentCommission({
  onlyCommission,
}: {
  onlyCommission?: boolean;
}) {
  const router = useRouter();
  const axios = useAxios();
  const [address, setAddress] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: balance, mutate: refreshBalance } = useSWR<Result<Balance>>(
    `/api/commission/balance`,
    (url: string) =>
      axios()
        .then((ax) => ax.get(url))
        .then((res) => res.data)
  );

  // 提现
  const handleWithdraw = () => {
    axios()
      .then((ax) =>
        ax.post("/api/commission/withdrawal", {
          crypto_address: address,
        })
      )
      .then((res) => {
        refreshBalance();
        if (res.status == 200) {
          toast({
            title: "提示",
            description: "提现已提交，请等待审核",
            duration: 2000,
            variant: "success",
          });
          setDialogOpen(false);
          return;
        } else {
          toast({
            title: "提示",
            description: "提现失败，请稍后再试",
            duration: 2000,
            variant: "destructive",
          });
        }
      });
  };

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
            <p className="text-2xl font-bold">
              $ {balance?.data.available_amount}
            </p>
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

          {onlyCommission && (
            <>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <button
                    className="w-16 h-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg flex items-center justify-center text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    onClick={(e) => {
                      if (balance?.data.available_amount < 100) {
                        toast({
                          title: "提示",
                          description: "提现金额必须大于100",
                          duration: 2000,
                          variant: "destructive",
                        });
                        e.preventDefault();
                        return;
                      }
                    }}
                  >
                    <Plus className="w-4 h-4" />
                    提现
                  </button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>提现</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="amount">USDT(TRC20)地址</Label>
                      <Input
                        id="amount"
                        type="text"
                        placeholder="请输入正确的USDT(TRC20)地址"
                        className="col-span-3"
                        onChange={(e) => setAddress(e.target.value)}
                      />
                      <span className="text-xs text-gray-400">
                        * 错误的地址将导致您无法收到提现，损失将由您自行承担
                      </span>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleWithdraw}>确认提现</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          )}
        </div>
      </div>
    </>
  );
}
