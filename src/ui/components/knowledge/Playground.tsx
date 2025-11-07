"use client";

import { useCallback, useState } from "react";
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
import { Textarea } from "@/src/ui/components/ui/textarea";
import { Label } from "@/src/ui/components/ui/label";
import { PlayButton } from "../libraries/Button";
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";

type PlaygroundResponse = {
  answer: string;
};

export function Playground() {
  const axios = useAxios();
  const { toast } = useToast();
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = useCallback(() => {
    setQuestion("");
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

    const payload = {
      question: trimmedQuestion,
    };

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
  }, [axios, question, toast, t]);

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
    <Drawer
      open={open}
      onOpenChange={handleOpenChange}
      shouldScaleBackground={false}
      repositionInputs={false}
    >
      <DrawerTrigger>
        <PlayButton
          onClick={() => {
            setOpen(true);
          }}
        />
      </DrawerTrigger>
      <DrawerContent className="max-h-[90vh] overflow-hidden sm:mx-auto sm:max-w-lg">
        <DrawerHeader className="shrink-0 space-y-2">
          <DrawerTitle>
            {t("yourcopilot.knowledge.playground_title")}
          </DrawerTitle>
          <DrawerDescription className="text-sm text-muted-foreground">
            {t("yourcopilot.knowledge.playground_description", {
              defaultValue: "提交你的问题并查看回答。",
            })}
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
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

        <DrawerFooter className="mt-0 shrink-0 border-t border-border">
          <div className="flex w-full items-center justify-between gap-2">
            <DrawerClose asChild>
              <Button variant="outline" disabled={isSubmitting}>
                {t("confirm.cancel")}
              </Button>
            </DrawerClose>
            <Button
              variant="ghost"
              onClick={() => {
                resetForm();
              }}
              disabled={isSubmitting}
            >
              {t("confirm.reset")}
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {t("confirm.submit")}
            </Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
