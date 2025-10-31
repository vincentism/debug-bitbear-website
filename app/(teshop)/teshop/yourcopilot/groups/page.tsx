"use client";

import { Fragment, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertCircle,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Trash2,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/ui/components/ui/dropdown-menu";
import { useBoundGroups } from "@/src/ui/components/product/helper";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useAxios } from "@/src/ui/utils/useAxios";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/src/ui/components/ui/item";

import * as service from "../common";

export default function GroupsPage() {
  const { t } = useTranslation();
  const [alertWhenRelate, setAlertWhenRelate] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const {
    groups,
    isLoading,
    error: httpError,
    mutate,
  } = useBoundGroups<service.YourCopilotGroupConfig>(service.ProductLabel);
  const hasError = Boolean(httpError);
  const axios = useAxios();
  const { toast } = useToast();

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

  const handleDeleteGroup = async (groupId: number) => {
    try {
      await axios().then((ax) =>
        ax.delete(`/api/target/YourCopilot/${groupId}`)
      );
      toast({
        title: "删除成功",
        variant: "success",
        duration: 2000,
      });
      mutate();
    } catch (error) {
      console.error("删除群组失败", error);
      toast({
        title: "删除失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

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
            <Badge variant="secondary" className="text-sm font-medium ml-2">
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
            const botName = service.BotName;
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
        {filteredGroups.length > 0 && (
          <ItemGroup className="rounded-lg border bg-white shadow-sm overflow-hidden">
            {filteredGroups.map((group, index) => {
              const groupInitial =
                (group.name ?? "").trim().charAt(0).toUpperCase() || "?";

              return (
                <Fragment key={group.id}>
                  <Item size="sm">
                    <ItemMedia variant="image">
                      <Avatar>
                        <AvatarImage
                          src={group.avatar}
                          alt={`${group.name} avatar`}
                          className="grayscale"
                        />
                        <AvatarFallback>{groupInitial}</AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent className="gap-0">
                      <ItemTitle className="text-base font-medium">
                        {group.name}
                      </ItemTitle>
                    </ItemContent>
                    <ItemActions>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="cursor-pointer text-destructive focus:text-destructive"
                            onClick={async () => {
                              if (
                                !window.confirm(
                                  "确定要删除该群组吗？此操作不可撤销。"
                                )
                              ) {
                                return;
                              }
                              await handleDeleteGroup(group.id);
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            <span>删除</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </ItemActions>
                  </Item>
                  {index !== filteredGroups.length - 1 && <ItemSeparator />}
                </Fragment>
              );
            })}
          </ItemGroup>
        )}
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
