"use client";

import { useCallback, useMemo, useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/src/ui/components/ui/drawer";
import { Button } from "@/src/ui/components/ui/button";
import { Input } from "@/src/ui/components/ui/input";
import { Textarea } from "@/src/ui/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui/components/ui/select";
import { Label } from "@/src/ui/components/ui/label";
import { PlayButton } from "../libraries/Button";
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { useKnowledgeList } from "./Knowledge";

type PlaygroundResponse = {
  answer: string;
};

type PlaygroundRequest = {
  question: string;
  source_id?: number;
  top_k_vec?: number;
  top_k_lex?: number;
  top_k_final?: number;
  rrf_k?: number;
};

const parsePositiveNumber = (value: string): number | undefined => {
  if (!value.trim()) return undefined;
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed <= 0) {
    return undefined;
  }
  return parsed;
};

export function Playground() {
  const axios = useAxios();
  const { toast } = useToast();
  const { t } = useTranslation();
  const { knowledges, isLoading: isLoadingKnowledge } = useKnowledgeList();

  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [sourceId, setSourceId] = useState<string>("");
  const [topKVec, setTopKVec] = useState("");
  const [topKLex, setTopKLex] = useState("");
  const [topKFinal, setTopKFinal] = useState("");
  const [rrfK, setRrfK] = useState("");
  const [answer, setAnswer] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const knowledgeOptions = useMemo(() => {
    return knowledges?.list ?? [];
  }, [knowledges]);

  const resetForm = useCallback(() => {
    setQuestion("");
    setSourceId("");
    setTopKVec("");
    setTopKLex("");
    setTopKFinal("");
    setRrfK("");
    setAnswer("");
    setIsSubmitting(false);
  }, []);

  const handleSubmit = useCallback(async () => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      toast({
        title: t("confirm.tip"),
        description: t("yourcopilot.knowledge.playground_question_required", {
          defaultValue: "请输入你的问题",
        }),
        variant: "destructive",
      });
      return;
    }

    const payload: PlaygroundRequest = {
      question: trimmedQuestion,
    };

    const parsedSourceId = parsePositiveNumber(sourceId);
    if (parsedSourceId) {
      payload.source_id = parsedSourceId;
    }

    const parsedTopKVec = parsePositiveNumber(topKVec);
    if (parsedTopKVec) {
      payload.top_k_vec = parsedTopKVec;
    }

    const parsedTopKLex = parsePositiveNumber(topKLex);
    if (parsedTopKLex) {
      payload.top_k_lex = parsedTopKLex;
    }

    const parsedTopKFinal = parsePositiveNumber(topKFinal);
    if (parsedTopKFinal) {
      payload.top_k_final = parsedTopKFinal;
    }

    const parsedRrfK = parsePositiveNumber(rrfK);
    if (parsedRrfK) {
      payload.rrf_k = parsedRrfK;
    }

    setIsSubmitting(true);
    setAnswer("");

    try {
      const response = await axios().then((ax) =>
        ax.post<Result<PlaygroundResponse>>("/api/rag/playground", payload)
      );

      setAnswer(response.data.data?.answer ?? "");
    } catch (error) {
      setAnswer("");
    } finally {
      setIsSubmitting(false);
    }
  }, [
    axios,
    question,
    rrfK,
    sourceId,
    toast,
    topKFinal,
    topKLex,
    topKVec,
    t,
  ]);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setOpen(isOpen);
      if (!isOpen) {
        resetForm();
      }
    },
    [resetForm]
  );

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerTrigger>
        <PlayButton
          onClick={() => {
            setOpen(true);
          }}
        />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="space-y-2">
          <DrawerTitle>{t("yourcopilot.knowledge.playground_title")}</DrawerTitle>
          <DrawerDescription className="text-sm text-muted-foreground">
            {t("yourcopilot.knowledge.playground_description", {
              defaultValue: "选择知识库，调整参数并尝试提问。",
            })}
          </DrawerDescription>
        </DrawerHeader>

        <div className="px-4 pb-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="playground-question">
              {t("yourcopilot.knowledge.playground_question", {
                defaultValue: "问题",
              })}
            </Label>
            <Textarea
              id="playground-question"
              placeholder={t(
                "yourcopilot.knowledge.playground_question_placeholder",
                {
                  defaultValue: "请输入你的问题...",
                }
              )}
              rows={4}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>
              {t("yourcopilot.knowledge.playground_knowledge", {
                defaultValue: "知识库（可选）",
              })}
            </Label>
            <Select
              value={sourceId}
              onValueChange={(value) => setSourceId(value)}
              disabled={isLoadingKnowledge || knowledgeOptions.length === 0}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={t(
                    "yourcopilot.knowledge.playground_knowledge_placeholder",
                    {
                      defaultValue: "全部知识库",
                    }
                  )}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">
                  {t("yourcopilot.knowledge.playground_use_all", {
                    defaultValue: "全部知识库",
                  })}
                </SelectItem>
                {knowledgeOptions.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.summary}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="playground-topk-vec">Top K Vec</Label>
              <Input
                id="playground-topk-vec"
                type="number"
                min={1}
                placeholder="默认"
                value={topKVec}
                onChange={(event) => setTopKVec(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="playground-topk-lex">Top K Lex</Label>
              <Input
                id="playground-topk-lex"
                type="number"
                min={1}
                placeholder="默认"
                value={topKLex}
                onChange={(event) => setTopKLex(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="playground-topk-final">Top K Final</Label>
              <Input
                id="playground-topk-final"
                type="number"
                min={1}
                placeholder="默认"
                value={topKFinal}
                onChange={(event) => setTopKFinal(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="playground-rrf-k">RRF K</Label>
              <Input
                id="playground-rrf-k"
                type="number"
                min={1}
                placeholder="默认"
                value={rrfK}
                onChange={(event) => setRrfK(event.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>
              {t("yourcopilot.knowledge.playground_answer", {
                defaultValue: "回答",
              })}
            </Label>
            <div className="min-h-[120px] rounded-md border bg-muted/40 p-3 text-sm leading-6 text-muted-foreground">
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("yourcopilot.knowledge.playground_loading", {
                    defaultValue: "正在生成回答...",
                  })}
                </div>
              ) : answer ? (
                <p className="whitespace-pre-wrap text-foreground">{answer}</p>
              ) : (
                <span>
                  {t("yourcopilot.knowledge.playground_answer_placeholder", {
                    defaultValue: "提交问题后将在此展示回答。",
                  })}
                </span>
              )}
            </div>
          </div>
        </div>

        <DrawerFooter>
          <div className="flex w-full items-center justify-between gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                resetForm();
              }}
              disabled={isSubmitting}
            >
              {t("confirm.reset", { defaultValue: "重置" })}
            </Button>
            <div className="flex gap-2">
              <DrawerClose asChild>
                <Button variant="outline" disabled={isSubmitting}>
                  {t("confirm.cancel", { defaultValue: "取消" })}
                </Button>
              </DrawerClose>
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {t("confirm.submit", { defaultValue: "提交" })}
              </Button>
            </div>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
