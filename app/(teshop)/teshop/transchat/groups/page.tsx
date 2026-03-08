"use client";

import Link from "next/link";
import { Button } from "@/src/ui/components/ui/button";
import { Input } from "@/src/ui/components/ui/input";
import { AlertCircle, ChevronRight, Plus, RefreshCw, X } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { getBotName } from "./@service";
import { useMemo, useState } from "react";
import { useBoundGroups } from "@/src/ui/components/product/helper";
import { TargetConfig } from "./[group]/@service";
import { useTranslation } from "react-i18next";
import { Badge } from "@/src/ui/components/ui/badge";

export default function GroupsPage() {
  const { t } = useTranslation();
  const [alertWhenRelate, setAlertWhenRelate] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const {
    groups,
    isLoading,
    error: httpError,
    mutate,
  } = useBoundGroups<TargetConfig>("TransChat");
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
  if (isLoading || !groups) {
    // 骨架
    return (
      <div className="container mx-auto px-4 py-8">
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
  const userAgent = navigator.userAgent;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            <span>{t("transchat.groups.my_groups")}</span>
            {groups.targets.length > 0 && (
              <Badge variant="secondary" className="text-sm font-medium">
                {t("transchat.groups.group_count", {
                  count: groups.targets.length,
                })}
              </Badge>
            )}
          </h1>
          <Button
            variant="default"
            size="sm"
            onClick={() => {
              const botName = getBotName();
              window.Telegram.WebApp.openTelegramLink(
                `https://t.me/${botName}?startgroup`,
              );
              setAlertWhenRelate(true);
              setTimeout(() => {
                setAlertWhenRelate(false);
              }, 10000);
            }}
          >
            <Plus className="h-4 w-4" /> {t("confirm.add_group")}
          </Button>
        </div>
        {alertWhenRelate && (
          <Alert className="bg-blue-100 border-blue-400 text-blue-900">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{t("confirm.tip")}</AlertTitle>
            <AlertDescription>
              {t("transchat.groups.relate_alert")}
            </AlertDescription>
            <a
              className="absolute top-2 right-2"
              onClick={() => setAlertWhenRelate(false)}
            >
              <X className="h-4 w-4" />
            </a>
          </Alert>
        )}

        {!isLoading && groups.targets.length === 0 && (
          <>
            <Alert className="mb-2">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>{t("confirm.tip")}</AlertTitle>
              <AlertDescription>
                ➡️{t("confirm.no_group")}
                <br />
                ➡️{t("confirm.relate_group")}
              </AlertDescription>
            </Alert>
          </>
        )}

        <div className="relative w-full md:max-w-sm">
          <Input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={t("transchat.groups.search_placeholder")}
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

      <ul className="space-y-3">
        {filteredGroups.map((group) => (
          <li key={group.id}>
            <Link
              prefetch={true}
              href={`/teshop/transchat/groups/${group.id}`}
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
        groups.targets.length > 0 &&
        filteredGroups.length === 0 && (
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {t("transchat.groups.no_search_results")}
          </p>
        )}
      <div className="mt-4 flex justify-center">
        <Button variant="outline" size="sm" onClick={() => mutate()}>
          <RefreshCw className="mr-2 h-4 w-4" />
          {t("confirm.refresh_group")}
        </Button>
      </div>
    </div>
  );
}
