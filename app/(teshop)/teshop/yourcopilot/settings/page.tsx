"use client";

import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";

import { Badge } from "@/src/ui/components/ui/badge";
import { Button } from "@/src/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/ui/components/ui/card";
import { Label } from "@/src/ui/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui/components/ui/select";
import { Switch } from "@/src/ui/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import * as service from "../common";

const GOODS_LABEL = service.ProductLabel;
const PERSONAL_SETTINGS_OPTION = "personal_settings";
const GROUP_SETTINGS_OPTION = "group_settings";

interface OptionItem {
  name: string;
  value: unknown;
  created_at: number;
  updated_at: number;
}

interface ListOptionsResponse {
  options: OptionItem[];
}

interface PersonalSettings {
  is_enabled: boolean;
  connected_to_telegram: boolean;
  timezone: string;
  active_start: string;
  active_end: string;
}

interface GroupSettings {
  is_enabled: boolean;
}

const DEFAULT_PERSONAL_SETTINGS: PersonalSettings = {
  is_enabled: false,
  connected_to_telegram: false,
  timezone: "Asia/Shanghai",
  active_start: "09:00",
  active_end: "18:00",
};

const DEFAULT_GROUP_SETTINGS: GroupSettings = {
  is_enabled: false,
};

const timezones = [
  { value: "Asia/Shanghai", label: "GMT+8 · 中国标准时间" },
  { value: "Europe/Berlin", label: "GMT+1 · 中欧时间" },
  { value: "America/New_York", label: "GMT-5 · 纽约时间" },
  { value: "Asia/Tokyo", label: "GMT+9 · 日本时间" },
];

const timeOptions = Array.from({ length: 24 }, (_, index) => {
  const hour = `${index}`.padStart(2, "0");
  return `${hour}:00`;
});

function mergeSettings<T extends object>(defaults: T, option?: OptionItem): T {
  if (!option || option.value == null) {
    return defaults;
  }

  const rawValue = option.value;
  let parsed: unknown = rawValue;

  if (typeof rawValue === "string") {
    try {
      parsed = JSON.parse(rawValue);
    } catch (error) {
      console.warn("解析配置失败，将使用默认值", error);
      return defaults;
    }
  }

  if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
    return { ...defaults, ...(parsed as Partial<T>) };
  }

  return defaults;
}

export default function SettingsPage() {
  const { toast } = useToast();
  const axios = useAxios();
  const [isSavingPersonal, setIsSavingPersonal] = useState(false);
  const [isSavingGroup, setIsSavingGroup] = useState(false);
  const [personalSettings, setPersonalSettings] = useState<PersonalSettings>(
    DEFAULT_PERSONAL_SETTINGS
  );
  const [groupSettings, setGroupSettings] = useState<GroupSettings>(
    DEFAULT_GROUP_SETTINGS
  );
  const fetchSettings = useCallback(
    async (url: string) => {
      const client = await axios();
      const { data } = await client.get<Result<ListOptionsResponse>>(url);
      return data?.data?.options ?? [];
    },
    [axios]
  );

  const {
    data: optionsData,
    error,
    isLoading: swrIsLoading,
    mutate,
  } = useSWR<OptionItem[]>(`/api/option/${GOODS_LABEL}/options`, fetchSettings);

  const isLoading = swrIsLoading && !optionsData;

  useEffect(() => {
    if (!optionsData) {
      return;
    }

    const personalOption = optionsData.find(
      (item) => item.name === PERSONAL_SETTINGS_OPTION
    );
    const groupOption = optionsData.find(
      (item) => item.name === GROUP_SETTINGS_OPTION
    );

    setPersonalSettings((prev) =>
      mergeSettings({ ...DEFAULT_PERSONAL_SETTINGS, ...prev }, personalOption)
    );
    setGroupSettings((prev) =>
      mergeSettings({ ...DEFAULT_GROUP_SETTINGS, ...prev }, groupOption)
    );
  }, [optionsData]);

  // useEffect(() => {
  //   if (!error) {
  //     return;
  //   }

  //   console.error("获取设置失败", error);
  //   toast({
  //     title: "获取设置失败",
  //     description: "请稍后重试",
  //     variant: "destructive",
  //   });
  // }, [error, toast]);

  const handleSavePersonal = async () => {
    setIsSavingPersonal(true);
    try {
      await axios().then((ax) =>
        ax.patch(`/api/option/${GOODS_LABEL}/options`, {
          options: {
            [PERSONAL_SETTINGS_OPTION]: personalSettings,
          },
        })
      );
      void mutate();
      toast({
        title: "个人设置已保存",
        variant: "success",
        duration: 2000,
      });
    } catch (error) {
      console.error("保存个人设置失败", error);
      toast({
        title: "保存失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    } finally {
      setIsSavingPersonal(false);
    }
  };

  const handleSaveGroup = async () => {
    setIsSavingGroup(true);
    try {
      await axios().then((ax) =>
        ax.patch(`/api/option/${GOODS_LABEL}/options`, {
          options: {
            [GROUP_SETTINGS_OPTION]: groupSettings,
          },
        })
      );
      void mutate();
      toast({
        title: "群聊设置已保存",
        variant: "success",
        duration: 2000,
      });
    } catch (error) {
      console.error("保存群聊设置失败", error);
      toast({
        title: "保存失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    } finally {
      setIsSavingGroup(false);
    }
  };

  return (
    <div className="pb-24">
      <div className="mb-6 mt-4">
        <h1 className="text-2xl font-semibold">设置</h1>
        <p className="text-sm text-muted-foreground mt-1">
          配置 Copilot 在不同场景中的工作方式。
        </p>
      </div>

      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="personal">个人设置</TabsTrigger>
          <TabsTrigger value="group">群聊设置</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">个人助手</CardTitle>
              <CardDescription>
                控制 Copilot 是否接管你的对话，并在需要时调整可用时间。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium">启用个人助手</p>
                  <p className="text-sm text-muted-foreground">
                    关闭后，Copilot 将不会自动响应你的私聊消息。
                  </p>
                </div>
                <Switch
                  checked={personalSettings.is_enabled}
                  onCheckedChange={(checked) =>
                    setPersonalSettings((prev) => ({
                      ...prev,
                      is_enabled: checked,
                    }))
                  }
                  disabled={isLoading}
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-medium">Telegram Business</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted-foreground mt-2 mb-2">
                      {personalSettings.connected_to_telegram
                        ? "✅已连接到 Chatbots，可在指定时间段内提供服务。"
                        : "❌尚未连接 Chatbots，请先完成授权。"}
                    </p>
                  </div>

                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="timezone">Chatbots 时区</Label>
                    <Select
                      value={personalSettings.timezone}
                      onValueChange={(value) =>
                        setPersonalSettings((prev) => ({
                          ...prev,
                          timezone: value,
                        }))
                      }
                      disabled={isLoading}
                    >
                      <SelectTrigger id="timezone" className="w-full">
                        <SelectValue placeholder="选择时区" />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((timezone) => (
                          <SelectItem
                            key={timezone.value}
                            value={timezone.value}
                          >
                            {timezone.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      根据客户所在地区设置 Chatbots 的服务时段， Copilot
                      会自动换算为本地时间。
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>启用时间段</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Select
                        value={personalSettings.active_start}
                        onValueChange={(value) =>
                          setPersonalSettings((prev) => ({
                            ...prev,
                            active_start: value,
                          }))
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="开始" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeOptions.map((time) => (
                            <SelectItem key={`start-${time}`} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={personalSettings.active_end}
                        onValueChange={(value) =>
                          setPersonalSettings((prev) => ({
                            ...prev,
                            active_end: value,
                          }))
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="结束" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeOptions.map((time) => (
                            <SelectItem key={`end-${time}`} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      超出该时段的消息会在下一个启用时段统一回复。
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={handleSavePersonal}
                  disabled={isLoading || isSavingPersonal}
                >
                  {isSavingPersonal ? "保存中..." : "保存个人设置"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="group" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">群聊助手</CardTitle>
              <CardDescription>
                控制 Copilot 在群聊中的行为，保持自动回复与人工服务的平衡。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium">启用群聊助手</p>
                  <p className="text-sm text-muted-foreground">
                    开启后，群聊中的提问会自动匹配知识库并给出答案。
                  </p>
                </div>
                <Switch
                  checked={groupSettings.is_enabled}
                  onCheckedChange={(checked) =>
                    setGroupSettings((prev) => ({
                      ...prev,
                      is_enabled: checked,
                    }))
                  }
                  disabled={isLoading}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={handleSaveGroup}
                  disabled={isLoading || isSavingGroup}
                >
                  {isSavingGroup ? "保存中..." : "保存群聊设置"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <p className="text-center text-xs text-muted-foreground mt-8">
        当在知识库中找到内容时自动回答。
      </p>
    </div>
  );
}
