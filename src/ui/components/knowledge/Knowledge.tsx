"use client";

import React, { useEffect } from "react";
import { Button } from "@/src/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/ui/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Settings,
  Edit,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import useSWR from "swr";

import {
  is_completed,
  is_failed,
  is_processing,
  KnowledgeItem,
  KnowledgeList,
  KnowledgeState,
} from "./types";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { atom, selector, useRecoilState, useRecoilValue } from "recoil";
import { useTranslation } from "react-i18next";

export const useKnowledgeList = () => {
  const axios = useAxios();

  const {
    data: knowledges,
    isLoading,
    mutate,
  } = useSWR(`/api/rag/list`, (url: string) =>
    axios()
      .then((ax) => ax.get<Result<KnowledgeList>>(url))
      .then((res) => res.data.data)
  );
  return { knowledges, isLoading, mutate };
};

const updateKnowledgeState = atom({
  key: "update_knowledge_state",
  default: 0,
});

function useUpdateKnowledgeState() {
  const [knowledgeState, setUpdateKnowledgeState] =
    useRecoilState(updateKnowledgeState);
  return {
    knowledgeState,
    setUpdateKnowledgeState,
  };
}
export function useRefreshKnowledgeList() {
  const { setUpdateKnowledgeState } = useUpdateKnowledgeState();
  return () => {
    setUpdateKnowledgeState(Date.now());
  };
}

interface KnowledgeProps {
  onEdit?: (knowledge: KnowledgeItem) => void;
}

export function Knowledge(props: KnowledgeProps) {
  const axios = useAxios();
  const { knowledgeState } = useUpdateKnowledgeState();
  const { t } = useTranslation();
  const { knowledges, isLoading, mutate } = useKnowledgeList();

  useEffect(() => {
    if (knowledgeState > 0) {
      mutate();
    }
  }, [knowledgeState, mutate]);

  if (isLoading)
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center p-3 border rounded-lg animate-pulse"
          >
            <div className="flex-grow flex flex-col space-y-2">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </div>
            <div className="h-8 w-8 bg-muted rounded-full"></div>
          </div>
        ))}
      </div>
    );

  if (!knowledges) return null;

  const stateName = (state: KnowledgeState) => {
    if (is_processing(state))
      return t("yourcopilot.knowledge_state.processing");
    if (is_completed(state)) return t("yourcopilot.knowledge_state.completed");
    return t("yourcopilot.knowledge_state.failed");
  };
  const stateColor = (state: KnowledgeState) => {
    if (is_processing(state)) return "bg-yellow-100 text-yellow-800";
    if (is_completed(state)) return "bg-green-100 text-green-800";
    return "bg-red-100 text-red-800";
  };

  const handleDeleteKnowledgeClick = (kn: KnowledgeItem) => {
    if (confirm(t("yourcopilot.knowledge.delete_knowledge"))) {
      try {
        axios()
          .then((ax) => {
            return ax.delete(`/api/rag/${kn.id}/delete`);
          })
          .then((res) => {
            mutate(); // 刷新知识库列表
          });
      } catch (error) {
        console.error("删除失败", error);
      }
    }
  };

  const handleEditKnowledgeClick = (kn: KnowledgeItem) => {
    props.onEdit?.(kn);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">
          {t("yourcopilot.knowledge.title")}
        </h2>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          <Settings className="h-5 w-5" />
          <span className="sr-only">设置</span>
        </Button>
      </div>
      <div>
        <div className="space-y-4">
          {knowledges.list?.length === 0 && (
            <Alert className="mb-6 border border-green-500 bg-green-100 text-green-800">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>{t("confirm.tip")}</AlertTitle>
              <AlertDescription>
                {t("yourcopilot.knowledge.empty")}
              </AlertDescription>
            </Alert>
          )}
          {knowledges.list.map((item) => (
            <div
              key={item.id}
              className="flex items-center p-3 border rounded-lg hover:bg-accent hover:bg-opacity-50 transition-colors"
            >
              <div className="flex-grow flex flex-col">
                <div className="space-y-1  flex-grow flex flex-col">
                  <h3 className="font-medium truncate block max-w-[240px]">
                    {item.summary}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <p className="text-xs text-muted-foreground truncate block max-w-[240px]">
                      {new Date(item.updated_at).toLocaleDateString("zh-CN")}
                      &nbsp;
                      {new Date(item.updated_at).toLocaleTimeString("zh-CN")}
                    </p>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${stateColor(
                        item.state
                      )}`}
                    >
                      {stateName(item.state)}
                      {is_failed(item.state) && (
                        <span className="text-red-500">{item.state_desc}</span>
                      )}
                    </span>
                  </div>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="cursor-pointer"
                    onClick={() => {
                      handleEditKnowledgeClick(item);
                    }}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    <span>{t("confirm.edit")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer text-destructive focus:text-destructive"
                    onClick={async () => {
                      handleDeleteKnowledgeClick(item);
                    }}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>{t("confirm.delete")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
