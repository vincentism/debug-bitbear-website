/* eslint-disable @next/next/no-img-element */
"use client";

import { use, Suspense, useEffect, useState } from "react";
import Loading from "./@loading";
import { useRouter } from "next/navigation";
import { Unlink, Link as LinkIcon, Plus, X, Info } from "lucide-react";
import { Button } from "@/src/ui/components/ui/button";
import { Switch } from "@/src/ui/components/ui/switch";
import {
  TargetConfig,
  UpdateTargetConfig,
  useTargetDetail,
  TranslateMode,
} from "./@service";
import { useAxios } from "@/src/ui/utils/useAxios";
import ChoiceTicket from "./@choice_ticket";
import { toast } from "@/src/ui/components/ui/use-toast";
import ChoiceLang from "./@choice_lang";
import { cn } from "@/lib/utils";
import GoBack from "@/src/ui/components/navbar/GoBack";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/src/ui/components/ui/item";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/src/ui/components/ui/toggle-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/ui/components/ui/popover";
import { useTranslation } from "react-i18next";
import { Kbd } from "@/src/ui/components/ui/kbd";

// group 是 group id
export default function GroupPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const axios = useAxios();
  const { group: groupId } = use(params);
  const [isUnbinding, setIsUnbinding] = useState(false);
  const { group, isLoading, error, mutate } = useTargetDetail(groupId);
  const [isEnabled, setIsEnabled] = useState(false);
  const [translateMode, setTranslateMode] = useState<TranslateMode>(
    TranslateMode.AUTO
  );
  const [langTargets, setLangTargets] = useState<
    { source: string; target: string }[]
  >([]);

  useEffect(() => {
    if (!group?.target?.config) return;

    setIsEnabled(group.target.config.enabled);
    setTranslateMode(group.target.config.translate_mode ?? TranslateMode.AUTO);

    if (group.target.config.targets) {
      setLangTargets(
        group.target.config.targets.map((target) => ({ ...target }))
      );
    }
  }, [group?.target?.id, group?.target?.config]);

  // 如果 loding 则显示 loading
  if (isLoading) {
    // 骨架
    return <Loading />;
  }
  if (error && error.response?.status === 404) {
    router.back();
    return;
  }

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

  const handleUpdateConfig = async (configPatch: Partial<TargetConfig>) => {
    const nextConfig: TargetConfig = {
      enabled:
        typeof configPatch.enabled === "boolean"
          ? configPatch.enabled
          : isEnabled,
      targets: configPatch.targets ?? langTargets,
      translate_mode:
        configPatch.translate_mode ?? translateMode ?? TranslateMode.AUTO,
    };

    setIsEnabled(nextConfig.enabled);
    if (configPatch.targets) {
      setLangTargets(nextConfig.targets);
    }
    setTranslateMode(nextConfig.translate_mode ?? TranslateMode.AUTO);

    try {
      await axios().then((ax) =>
        ax.patch(`/api/target/TransChat/update`, {
          id: group.target.id,
          product: group.target.product,
          bind_target: group.target.bind_target,
          config: nextConfig,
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
        <GoBack title="群设置" />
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
            <span className="text-sm font-medium">套餐</span>
            <span className="text-sm font-semibold">
              {group.ticket ? group.ticket.name : "Free"}
            </span>
          </div>
          <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
            <span className="text-sm font-medium">到期时间</span>
            <span className="text-sm font-semibold">
              {group.ticket ? group.ticket.expire : "-"}
            </span>
          </div>
          {group.target.related_ticket_id && (
            <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
              <span className="text-sm font-medium">退出套餐</span>
              <span className="text-sm font-semibold">
                <Button
                  variant="outline"
                  size="sm"
                  className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
                  onClick={handleUnbindTicket}
                  disabled={isUnbinding}
                >
                  <Unlink className="h-4 w-4" />
                  退出
                </Button>
              </span>
            </div>
          )}
          {!group.target.related_ticket_id && (
            <div className="flex justify-between items-center px-4 py-2 bg-white shadow">
              <span className="text-sm font-medium">关联套餐</span>
              <span className="text-sm font-semibold">
                <ChoiceTicket
                  onChoice={(ticketId) => {
                    console.log("关联套餐", ticketId);
                    handleBindTicket(ticketId);
                  }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
                  >
                    <LinkIcon className="h-4 w-4" />
                    关联套餐
                  </Button>
                </ChoiceTicket>
              </span>
            </div>
          )}
          <div className="flex justify-between items-center p-1 bg-white rounded-b-lg shadow"></div>
        </div>

        <ItemGroup className="mt-6 border-1 bg-white rounded-lg shadow">
          <Item variant="default">
            <ItemContent>
              <ItemTitle>开启翻译</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Switch
                checked={isEnabled}
                onCheckedChange={(enable) => {
                  handleUpdateConfig({ enabled: enable });
                }}
                className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
              />
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item variant="default">
            <ItemContent>
              <ItemTitle>
                <>{t("transchat.groups.translate_mode.label")}</>
                <Popover>
                  <PopoverTrigger>
                    <Info className="h-4 w-4 ml-1 text-gray-500" />
                  </PopoverTrigger>
                  <PopoverContent className="bg-black text-white" side="top">
                    {t("transchat.groups.translate_mode.auto")}:默认自动翻译
                    <br />
                    {t("transchat.groups.translate_mode.manual")}
                    :仅在reply某消息后，发送<Kbd>!tl</Kbd> 或
                    <Kbd>@TransChat_Bot</Kbd>命令时翻译该消息
                  </PopoverContent>
                </Popover>
              </ItemTitle>
            </ItemContent>
            <ItemActions>
              <ToggleGroup
                type="single"
                variant="outline"
                size="sm"
                value={translateMode}
                onValueChange={(val: string) => {
                  if (!val) return;
                  const mode = val as TranslateMode;
                  if (mode === translateMode) return;
                  handleUpdateConfig({ translate_mode: mode });
                }}
              >
                <ToggleGroupItem value={TranslateMode.AUTO}>
                  {t("transchat.groups.translate_mode.auto")}
                </ToggleGroupItem>
                <ToggleGroupItem value={TranslateMode.MANUAL}>
                  {t("transchat.groups.translate_mode.manual")}
                </ToggleGroupItem>
              </ToggleGroup>
            </ItemActions>
          </Item>
        </ItemGroup>

        <h5 className="text-sm mt-6 ml-2">
          <div className="flex justify-between items-center mt-2">
            <span>
              语言配置({langTargets.length}/{maxLangs})
            </span>
            <Button
              // disabled={langTargets.length >= maxLangs}
              variant="outline"
              size="sm"
              className="shadow-md transform transition-transform hover:scale-105 hover:shadow-lg"
              onClick={() => {
                if (langTargets.length >= maxLangs) {
                  toast({
                    title: "已达到最大语言对数限制",
                    description: `当前套餐最多支持 ${maxLangs} 对语言，更多规则请升级套餐或联系我们升级套餐`,
                    variant: "destructive",
                  });
                  return;
                }
                const updatedTargets = [
                  ...langTargets,
                  {
                    source: "zh",
                    target: "en",
                  },
                ];
                handleUpdateConfig({ targets: updatedTargets });
              }}
            >
              <Plus className="h-4 w-4" />
              添加规则
            </Button>
          </div>
        </h5>
        <ul className="space-y-0 mt-2">
          {langTargets.map((lang, index) => (
            <li key={"lang" + index} className="relative group">
              <ChoiceLang
                index={index}
                targetId={group.target.id}
                sourceLanguage={lang.source}
                targetLanguage={lang.target}
                supportedLanguages={Object.entries(
                  group.target.metadata.supported_languages
                ).map(([code, name]) => ({ code, name }))}
                onLanguagesChange={(source, target, changeIndex) => {
                  const updatedTargets = langTargets.map((item, idx) =>
                    idx === changeIndex
                      ? {
                          source,
                          target,
                        }
                      : item
                  );
                  handleUpdateConfig({ targets: updatedTargets });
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
                    const updatedTargets = langTargets.filter(
                      (_, idx) => idx !== index
                    );
                    handleUpdateConfig({ targets: updatedTargets });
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
