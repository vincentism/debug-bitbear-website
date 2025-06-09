/* eslint-disable @next/next/no-img-element */
"use client";

import { Suspense, useState } from "react";
import Loading from "./@loading";
import { useRouter } from "next/navigation";
import { ChevronLeft, Unlink, Link as LinkIcon, Plus, X } from "lucide-react";
import { Button } from "@/src/ui/components/ui/button";
import { Switch } from "@/src/ui/components/ui/switch";
import { UpdateTargetConfig, useTargetDetail } from "./@service";
import { useAxios } from "@/src/ui/utils/useAxios";
import ChoiceTicket from "./@choice_ticket";
import { toast } from "@/src/ui/components/ui/use-toast";
import ChoiceLang from "./@choice_lang";
import { cn } from "@/lib/utils";

// group 是 group id
export default function GroupPage({ params }: { params: { group: string } }) {
  const router = useRouter();
  const axios = useAxios();
  const groupId = params.group;
  const [isUnbinding, setIsUnbinding] = useState(false);
  const { group, isLoading, error, mutate } = useTargetDetail(groupId);

  // 如果 loding 则显示 loading
  if (isLoading) {
    // 骨架
    return <Loading />;
  }
  if (error && error.response?.status === 404) {
    router.back();
    return;
  }

  let langTargets = group.target.config.targets;

  const handleUnbindTicket = async () => {
    if (!group.target.related_ticket_id) return;
    setIsUnbinding(true);
    try {
      await axios().then((ax) =>
        ax.post(
          `/api/trade/tickets/${group.target.related_ticket_id}/unbind/${group.target.bind_target}`
        )
      );
      // 解绑成功后刷新页面或更新状态
      mutate();
      console.info("解绑套餐成功");
    } catch (error) {
      console.error("解绑套餐失败", error);
      // 这里可以添加错误提示
    } finally {
      setIsUnbinding(false);
    }
  };

  const handleBindTicket = async (ticketId: number) => {
    // 绑定套餐
    try {
      const response = await axios().then((ax) =>
        ax.post(`/api/trade/tickets/${ticketId}/bind/${group.target.id}`, {
          product: group.target.product,
        })
      );
      if (response.data.code === "OK") {
        toast({
          title: "绑定套餐成功",
          variant: "success",
          duration: 2000,
        });
        // 绑定成功后刷新页面
        mutate();
      } else {
        throw new Error(response.data.msg);
      }
    } catch (error) {
      console.error("绑定套餐失败", error);
      toast({
        title: "绑定套餐失败",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleUpdateConfig = async (
    enabled: boolean,
    targets: { source: string; target: string }[]
  ) => {
    try {
      await axios().then((ax) =>
        ax.patch(`/api/target/TransChat/update`, {
          id: group.target.id,
          product: group.target.product,
          bind_target: group.target.bind_target,
          config: {
            enabled: enabled,
            targets: langTargets,
          },
        } as UpdateTargetConfig)
      );
      toast({
        title: "已提交更新",
        variant: "success",
        duration: 2000,
      });
    } catch (error) {
      console.error("更新翻译状态失败", error);
      toast({
        title: "更新翻译状态失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    } finally {
      mutate();
    }
  };

  const handleDeleteTarget = async (targetId: number) => {
    try {
      await axios().then((ax) =>
        ax.delete(`/api/target/TransChat/${targetId}`)
      );
      toast({
        title: "删除成功",
        variant: "success",
        duration: 2000,
      });
      router.back();
    } catch (error) {
      console.error("删除失败", error);
      toast({
        title: "删除失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  const maxLangs = group.ticket?.usage.max_langs || 2;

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
        <div>
          <div className="flex items-center">
            <img
              src={group.target.avatar}
              alt={`${group.target.name} avatar`}
              width={50}
              height={50}
              className="rounded-full"
            />
            <span className="ml-4 text-lg truncate whitespace-nowrap overflow-hidden max-w-[60%]">
              {group.target.name}
            </span>
          </div>
        </div>

        <div className="space-y-0 mt-6">
          <div className="flex justify-between items-center px-4 py-2 bg-white rounded-t-lg shadow">
            <span className="text-sm font-medium text-gray-500">套餐</span>
            <span className="text-sm font-semibold">
              {group.ticket ? group.ticket.name : "Free"}
            </span>
          </div>
          <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
            <span className="text-sm font-medium text-gray-500">到期时间</span>
            <span className="text-sm font-semibold">
              {group.ticket ? group.ticket.expire : "-"}
            </span>
          </div>
          {group.target.related_ticket_id && (
            <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
              <span className="text-sm font-medium text-gray-500">
                退出套餐
              </span>
              <span className="text-sm font-semibold">
                <Button
                  variant="outline"
                  size="sm"
                  className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
                  onClick={handleUnbindTicket}
                  disabled={isUnbinding}
                >
                  <Unlink className="h-4 w-4 mr-2" />
                  退出
                </Button>
              </span>
            </div>
          )}
          {!group.target.related_ticket_id && (
            <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
              <span className="text-sm font-medium text-gray-500">
                加入套餐
              </span>
              <span className="text-sm font-semibold">
                <ChoiceTicket
                  onChoice={(ticketId) => {
                    console.log("加入套餐", ticketId);
                    handleBindTicket(ticketId);
                  }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
                  >
                    <LinkIcon className="h-4 w-4 mr-2" />
                    加入
                  </Button>
                </ChoiceTicket>
              </span>
            </div>
          )}
          <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
            <span className="text-sm font-medium text-gray-500">开启翻译</span>
            <span className="text-sm font-semibold">
              <Switch
                checked={group.target.config.enabled}
                onCheckedChange={(enable) => {
                  handleUpdateConfig(enable, langTargets);
                }}
                className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
              />
            </span>
          </div>

          <div className="flex justify-between items-center p-1 bg-white rounded-b-lg shadow"></div>
        </div>

        <h5 className="text-sm mt-6 ml-2">
          <div className="flex justify-between items-center mt-2">
            <span>
              语言配置({langTargets.length}/{maxLangs})
            </span>
            <Button
              disabled={langTargets.length >= maxLangs}
              variant="outline"
              size="xs"
              className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
              onClick={() => {
                if (langTargets.length >= maxLangs) {
                  toast({
                    title: "已达到最大语言对数限制",
                    description: `当前套餐最多支持 ${maxLangs} 对语言`,
                    variant: "destructive",
                  });
                  return;
                }
                langTargets.push({
                  source: "zh",
                  target: "en",
                });
                handleUpdateConfig(group.target.config.enabled, langTargets);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              添加规则
            </Button>
          </div>
        </h5>
        <ul className="space-y-0 mt-2">
          {langTargets.map((lang, index) => (
            <li key={lang.target} className="relative group">
              <ChoiceLang
                index={index}
                targetId={group.target.id}
                sourceLanguage={lang.source}
                targetLanguage={lang.target}
                supportedLanguages={Object.entries(
                  group.target.metadata.supported_languages
                ).map(([code, name]) => ({ code, name }))}
                onLanguagesChange={(source, target, index) => {
                  langTargets[index].source = source;
                  langTargets[index].target = target;
                  handleUpdateConfig(group.target.config.enabled, langTargets);
                }}
                className={cn(
                  index === 0 ? "rounded-t-lg" : "",
                  index === langTargets.length - 1 ? "rounded-b-lg" : ""
                )}
              />
              {index >= 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 transition-opacity"
                  onClick={() => {
                    langTargets.splice(index, 1);
                    handleUpdateConfig(
                      group.target.config.enabled,
                      langTargets
                    );
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </li>
          ))}
        </ul>

        <div className="space-y-4 mt-6">
          <Button
            variant="destructive"
            className="w-full justify-center text-center"
            onClick={() => {
              if (confirm("确定要删除该群组吗？此操作不可撤销。")) {
                handleDeleteTarget(group.target.id);
              }
            }}
          >
            <span>删除群</span>
          </Button>
        </div>
      </Suspense>
    </div>
  );
}
