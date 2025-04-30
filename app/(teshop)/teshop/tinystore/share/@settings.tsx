import { Settings as SettingsIcon } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { GroupConfig, productName } from "./@utils";
import { BoundGroup } from "@/src/ui/components/product/common";
import { Switch } from "@/src/ui/components/ui/switch";
import { useState } from "react";
import { toast } from "@/src/ui/components/ui/use-toast";
import { useAxios } from "@/src/ui/utils/useAxios";
import { cn } from "@/src/lib/utils";

export function Settings({ group }: { group: BoundGroup<GroupConfig> }) {
  const axios = useAxios();

  const [enabledEverdayAd, setEnabledEverdayAd] = useState(
    group.config.enabled_everday_ad
  );
  const [enabledOrderNotify, setEnabledOrderNotify] = useState(
    group.config.enabled_order_notify
  );

  const handleUpdateConfig = async (
    enableAd: boolean,
    enableNotify: boolean
  ) => {
    try {
      await axios().then((ax) =>
        ax.patch(`/api/target/${productName}/update`, {
          id: group.id,
          product: productName,
          config: {
            enabled_everday_ad: enableAd,
            enabled_order_notify: enableNotify,
          },
        })
      );
      toast({
        title: "已提交更新",
        variant: "success",
        duration: 2000,
      });
    } catch (error) {
      console.error("更新设置失败", error);
      toast({
        title: "更新设置失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <div className="flex items-center gap-4 p-4 mb-1 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer">
            {/* 左侧图标 */}
            <img
              src={group.avatar}
              alt={`${group.name} avatar`}
              width={35}
              height={35}
              className="rounded-full"
            />

            <div className="flex-1">
              <h3 className="font-medium text-sm text-gray-100 truncate w-48">
                {group.name}
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-xs text-gray-400",
                      !group.config.enabled_everday_ad && "line-through"
                    )}
                  >
                    广告营销
                  </span>
                  <span
                    className={cn(
                      "text-xs text-gray-400",
                      !group.config.enabled_order_notify && "line-through"
                    )}
                  >
                    订单通知
                  </span>
                </div>
              </h3>
            </div>

            {/* 右侧箭头 */}
            <SettingsIcon className="w-4 h-4 text-gray-400" />
          </div>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>「{group.name}」设置</DialogTitle>
            <DialogDescription>
              <div className="text-md leading-none">营销策略设置</div>
              <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <label className="text-sm font-medium leading-none">
                      每日广告营销
                    </label>
                  </div>
                  <Switch
                    checked={enabledEverdayAd}
                    onCheckedChange={(checked) => {
                      setEnabledEverdayAd(checked);
                      group.config.enabled_everday_ad = checked;
                      handleUpdateConfig(checked, enabledOrderNotify);
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <label className="text-sm font-medium leading-none">
                      订单成功消息
                    </label>
                  </div>
                  <Switch
                    checked={enabledOrderNotify}
                    onCheckedChange={(checked) => {
                      setEnabledOrderNotify(checked);
                      group.config.enabled_order_notify = checked;
                      handleUpdateConfig(enabledEverdayAd, checked);
                    }}
                  />
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
