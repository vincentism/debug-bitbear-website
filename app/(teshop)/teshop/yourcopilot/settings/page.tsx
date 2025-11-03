"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useSWR from "swr";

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
import { Alert, AlertTitle } from "@/src/ui/components/ui/alert";

const GOODS_LABEL = service.ProductLabel;
const PERSONAL_SETTINGS_OPTION = "personal_settings";
const GROUP_SETTINGS_OPTION = "group_settings";

interface OptionItem {
  name: string;
  value: unknown;
}

interface ListOptionsResponse {
  options: OptionItem[];
}

interface PersonalSettings {
  is_enabled: boolean;
  timezone: string;
  active_start: string;
  active_end: string;

  connected_to_telegram: boolean;
  can_reply: boolean;
  can_read_messages: boolean;
}

interface GroupSettings {
  is_enabled: boolean;
}

const DEFAULT_PERSONAL_SETTINGS: PersonalSettings = {
  is_enabled: false,
  timezone: "Asia/Shanghai",
  active_start: "09:00",
  active_end: "18:00",
  connected_to_telegram: false,
  can_reply: false,
  can_read_messages: false,
};

const DEFAULT_GROUP_SETTINGS: GroupSettings = {
  is_enabled: false,
};

const timezones = [
  { value: "Asia/Shanghai", translationKey: "asia_shanghai" },
  { value: "Europe/Berlin", translationKey: "europe_berlin" },
  { value: "America/New_York", translationKey: "america_new_york" },
  { value: "Asia/Tokyo", translationKey: "asia_tokyo" },
] as const;

const timeOptions = Array.from({ length: 24 }, (_, index) => {
  const hour = `${index}`.padStart(2, "0");
  return `${hour}:00`;
});

export default function SettingsPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const axios = useAxios();
  const [isUpdatingPersonal, setIsUpdatingPersonal] = useState(false);
  const [isUpdatingGroup, setIsUpdatingGroup] = useState(false);
  const [personalSettings, setPersonalSettings] = useState<PersonalSettings>(
    DEFAULT_PERSONAL_SETTINGS
  );
  const [groupSettings, setGroupSettings] = useState<GroupSettings>(
    DEFAULT_GROUP_SETTINGS
  );
  const mergeSettings = useCallback(
    <T extends object>(defaults: T, option?: OptionItem): T => {
      if (!option || option.value == null) {
        return defaults;
      }

      const rawValue = option.value;
      let parsed: unknown = rawValue;

      if (typeof rawValue === "string") {
        try {
          parsed = JSON.parse(rawValue);
        } catch (error) {
          console.warn(t("yourcopilot.settings.merge_error"), error);
          return defaults;
        }
      }

      if (
        typeof parsed === "object" &&
        parsed !== null &&
        !Array.isArray(parsed)
      ) {
        return { ...defaults, ...(parsed as Partial<T>) };
      }

      return defaults;
    },
    [t]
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
  }, [mergeSettings, optionsData]);

  const submitPersonalSettings = useCallback(
    async (next: PersonalSettings, previous: PersonalSettings) => {
      setIsUpdatingPersonal(true);
      try {
        const client = await axios();
        await client.patch(`/api/option/${GOODS_LABEL}/options`, {
          options: {
            [PERSONAL_SETTINGS_OPTION]: next,
          },
        });
        void mutate();
        toast({
          title: t("yourcopilot.settings.toast.personal_saved"),
          variant: "success",
          duration: 2000,
        });
      } catch (error) {
        console.error(t("yourcopilot.settings.toast.save_failed_title"), error);
        setPersonalSettings(previous);
        toast({
          title: t("yourcopilot.settings.toast.save_failed_title"),
          description: t("yourcopilot.settings.toast.save_failed_description"),
          variant: "destructive",
          duration: 2000,
        });
      } finally {
        setIsUpdatingPersonal(false);
      }
    },
    [axios, mutate, t, toast]
  );

  const submitGroupSettings = useCallback(
    async (next: GroupSettings, previous: GroupSettings) => {
      setIsUpdatingGroup(true);
      try {
        const client = await axios();
        await client.patch(`/api/option/${GOODS_LABEL}/options`, {
          options: {
            [GROUP_SETTINGS_OPTION]: next,
          },
        });
        void mutate();
        toast({
          title: t("yourcopilot.settings.toast.group_saved"),
          variant: "success",
          duration: 2000,
        });
      } catch (error) {
        console.error(t("yourcopilot.settings.toast.save_failed_title"), error);
        setGroupSettings(previous);
        toast({
          title: t("yourcopilot.settings.toast.save_failed_title"),
          description: t("yourcopilot.settings.toast.save_failed_description"),
          variant: "destructive",
          duration: 2000,
        });
      } finally {
        setIsUpdatingGroup(false);
      }
    },
    [axios, mutate, t, toast]
  );

  const updatePersonalSettings = useCallback(
    (updates: Partial<PersonalSettings>) => {
      setPersonalSettings((prev) => {
        const previousSnapshot = { ...prev };
        const next = { ...prev, ...updates };
        void submitPersonalSettings(next, previousSnapshot);
        return next;
      });
    },
    [submitPersonalSettings]
  );

  const updateGroupSettings = useCallback(
    (updates: Partial<GroupSettings>) => {
      setGroupSettings((prev) => {
        const previousSnapshot = { ...prev };
        const next = { ...prev, ...updates };
        void submitGroupSettings(next, previousSnapshot);
        return next;
      });
    },
    [submitGroupSettings]
  );

  let tgUser: WebAppUser | undefined;
  // if (window !== undefined) {
  //   tgUser = window?.Telegram?.WebApp?.initDataUnsafe?.user as WebAppUser;
  // }

  return (
    <div className="pb-24">
      <div className="mb-6 mt-4">
        <h1 className="text-2xl font-semibold">
          {t("yourcopilot.settings.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {t("yourcopilot.settings.description")}
        </p>
      </div>

      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="personal">
            {t("yourcopilot.settings.tabs.personal")}
          </TabsTrigger>
          <TabsTrigger value="group">
            {t("yourcopilot.settings.tabs.group")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {t("yourcopilot.settings.personal.card_title")}
              </CardTitle>
              <CardDescription>
                {t("yourcopilot.settings.personal.card_description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium">
                    {t("yourcopilot.settings.personal.enable_label")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("yourcopilot.settings.personal.enable_description")}
                  </p>
                </div>
                <Switch
                  checked={personalSettings.is_enabled}
                  onCheckedChange={(checked) =>
                    updatePersonalSettings({
                      is_enabled: checked,
                    })
                  }
                  disabled={isLoading || isUpdatingPersonal}
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-medium">
                      {t("yourcopilot.settings.personal.telegram_business")}
                    </p>
                    {tgUser?.is_premium ? null : (
                      <Alert className="mt-2 p-2 text-[12px] text-red-500">
                        <AlertTitle>
                          {t(
                            "yourcopilot.settings.telegram_business_buy_alert"
                          )}
                        </AlertTitle>
                      </Alert>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted-foreground mt-2 mb-2">
                      {personalSettings.connected_to_telegram
                        ? t("yourcopilot.settings.personal.connected")
                        : t("yourcopilot.settings.personal.disconnected")}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 mb-2">
                      {personalSettings.can_reply
                        ? t("yourcopilot.settings.personal.can_reply")
                        : t("yourcopilot.settings.personal.cannot_reply")}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 mb-2">
                      {personalSettings.can_read_messages
                        ? t("yourcopilot.settings.personal.can_read_messages")
                        : t(
                            "yourcopilot.settings.personal.cannot_read_messages"
                          )}
                    </p>
                  </div>

                  {/* <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="timezone">
                      {t("yourcopilot.settings.personal.timezone_label")}
                    </Label>
                    <Select
                      value={personalSettings.timezone}
                      onValueChange={(value) =>
                        updatePersonalSettings({
                          timezone: value,
                        })
                      }
                      disabled={isLoading}
                    >
                      <SelectTrigger id="timezone" className="w-full">
                        <SelectValue
                          placeholder={t(
                            "yourcopilot.settings.personal.timezone_placeholder"
                          )}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((timezone) => (
                          <SelectItem
                            key={timezone.value}
                            value={timezone.value}
                          >
                            {t(
                              `yourcopilot.settings.timezones.${timezone.translationKey}`
                            )}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      {t("yourcopilot.settings.personal.timezone_helper")}
                    </p>
                  </div> */}

                  {/* <div className="space-y-2">
                    <Label>
                      {t("yourcopilot.settings.personal.active_period_label")}
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Select
                        value={personalSettings.active_start}
                        onValueChange={(value) =>
                          updatePersonalSettings({
                            active_start: value,
                          })
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder={t(
                              "yourcopilot.settings.personal.active_start_placeholder"
                            )}
                          />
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
                          updatePersonalSettings({
                            active_end: value,
                          })
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue
                            placeholder={t(
                              "yourcopilot.settings.personal.active_end_placeholder"
                            )}
                          />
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
                      {t("yourcopilot.settings.personal.active_period_helper")}
                    </p>
                  </div> */}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="group" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {t("yourcopilot.settings.group.card_title")}
              </CardTitle>
              <CardDescription>
                {t("yourcopilot.settings.group.card_description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium">
                    {t("yourcopilot.settings.group.enable_label")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("yourcopilot.settings.group.enable_description")}
                  </p>
                </div>
                <Switch
                  checked={groupSettings.is_enabled}
                  onCheckedChange={(checked) =>
                    updateGroupSettings({
                      is_enabled: checked,
                    })
                  }
                  disabled={isLoading || isUpdatingGroup}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <p className="text-center text-xs text-muted-foreground mt-8">
        {t("yourcopilot.settings.footer_note")}
      </p>
    </div>
  );
}
