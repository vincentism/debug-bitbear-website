"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertCircle,
  ChevronRight,
  Plus,
  RefreshCw,
  Settings,
  X,
} from "lucide-react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { Badge } from "@/src/ui/components/ui/badge";
import { Button } from "@/src/ui/components/ui/button";
import { Input } from "@/src/ui/components/ui/input";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { useBoundGroups } from "@/src/ui/components/product/helper";

import * as service from "./@service";

export default function GroupsPage() {
  const { t } = useTranslation();
  const [alertWhenRelate, setAlertWhenRelate] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const {
    groups,
    isLoading,
    error: httpError,
    mutate,
  } = useBoundGroups<service.YourCopilotGroupConfig>("YourCopilot");
  const hasError = Boolean(httpError);

  const filteredGroups = useMemo(() => {
    if (!groups) {
      return [];
    }
    if (!searchTerm.trim()) {
      return groups.targets;
    }
    const lowerCasedTerm = searchTerm.trim().toLowerCase();
    return groups.targets.filter((group) => {
      const normalizedName = group.name?.toLowerCase() ?? "";
      return normalizedName.includes(lowerCasedTerm);
    });
  }, [groups, searchTerm]);

  if (isLoading && !groups) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        <ul className="space-y-4">
          {[1, 2, 3].map((index) => (
            <li key={index}>
              <div className="flex items-center p-4 bg-white rounded-lg shadow">
                <Skeleton className="w-12 h-12 rounded-full" />
                <Skeleton className="flex-grow ml-4 h-6 w-32" />
                <Skeleton className="h-6 w-6" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const totalGroups = groups?.targets ?? [];

  return (
    <>
      <div className="flex items-center justify-between mb-2 mt-6">
        <h2 className="text-lg font-semibold">
          {t("yourcopilot.groups.my_groups")}
          {totalGroups.length > 0 && (
            <Badge variant="secondary" className="text-sm font-medium">
              {t("yourcopilot.groups.group_count", {
                count: totalGroups.length,
              })}
            </Badge>
          )}
        </h2>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            const botName = service.getBotName();
            window.Telegram.WebApp.openTelegramLink(
              `https://t.me/${botName}?startgroup`
            );
            setAlertWhenRelate(true);
            setTimeout(() => {
              setAlertWhenRelate(false);
            }, 10000);
          }}
        >
          <Plus className="h-4 w-4" /> {t("yourcopilot.groups.add_group")}
        </Button>
      </div>
      <div>
        <div className="space-y-4">
          <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">
            {alertWhenRelate && (
              <Alert className="bg-blue-100 border-blue-400 text-blue-900">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{t("confirm.tip")}</AlertTitle>
                <AlertDescription>
                  {t("yourcopilot.groups.relate_alert")}
                </AlertDescription>
                <a
                  className="absolute top-2 right-2"
                  onClick={() => setAlertWhenRelate(false)}
                >
                  <X className="h-4 w-4" />
                </a>
              </Alert>
            )}
            <div className="relative w-full md:max-w-sm">
              <Input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={t("yourcopilot.groups.search_placeholder")}
                className="pr-10"
              />
              {searchTerm && (
                <button
                  type="button"
                  aria-label={t("confirm.clear") || "Clear"}
                  className="absolute inset-y-0 right-2 flex items-center text-muted-foreground hover:text-foreground"
                  onClick={() => setSearchTerm("")}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {hasError && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{t("confirm.tip")}</AlertTitle>
            <AlertDescription>
              {t("yourcopilot.groups.load_failed")}
            </AlertDescription>
          </Alert>
        )}

        {!isLoading && !hasError && totalGroups.length === 0 && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{t("confirm.tip")}</AlertTitle>
            <AlertDescription>
              {t("yourcopilot.groups.no_group")}
            </AlertDescription>
          </Alert>
        )}
        <ul className="space-y-3">
          {filteredGroups.map((group) => (
            <li key={group.id}>
              {/* TODO: 替换为群详情页路径 */}
              <Link
                prefetch={false}
                href="#"
                className="flex items-center p-3 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200"
              >
                <img
                  src={group.avatar}
                  alt={`${group.name} avatar`}
                  width={30}
                  height={30}
                  className="rounded-full"
                />
                <span className="flex-grow ml-4 text-lg truncate w-32">
                  {group.name}
                </span>
                <span className="lex-grow ml-4 text-sm text-gray-600">
                  <Badge
                    className="ml-2"
                    variant={group.related_ticket_id ? "gold" : "destructive"}
                  >
                    {group.related_ticket_id ? "Paid" : "Free"}
                  </Badge>
                </span>
                <ChevronRight className="h-6 w-6 inline" />
              </Link>
            </li>
          ))}
        </ul>
        {!isLoading &&
          totalGroups.length > 0 &&
          filteredGroups.length === 0 && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              {t("yourcopilot.groups.no_search_results")}
            </p>
          )}
        <div className="mt-4 flex justify-center">
          <Button variant="outline" size="sm" onClick={() => mutate()}>
            <RefreshCw className="mr-2 h-4 w-4" />
            {t("yourcopilot.groups.refresh_group")}
          </Button>
        </div>
      </div>
    </>
  );
}
