"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/src/ui/components/ui/button";
import { ArrowRightLeft, Copy, X } from "lucide-react";
import { Textarea } from "@/src/ui//components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui/components/ui/select";
import { Card, CardContent } from "@/src/ui//components/ui/card";
import useSWR from "swr";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { toast } from "@/src/ui/components/ui/use-toast";

import Loading from "./@loading";
import { AxiosInstance } from "axios";
import { LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

interface Language {
  code: string;
  flag: string;
  display_name: string;
}

const auto = {
  code: "auto",
  flag: "🌐",
  display_name: "自动识别",
};

const useLanguages = () => {
  const axios = useAxios();

  const {
    data: languages,
    isLoading,
    error,
  } = useSWR<Result<{ languages: Language[] }>>(
    `/api/language/list`,
    (url: string) =>
      axios()
        .then((ax) => ax.get(url))
        .then((res) => res.data)
  );

  return { languages, isLoading, error };
};

const handleTranslate = (
  axios: () => Promise<AxiosInstance>,
  input: string,
  sourceLanguage: string,
  targetLanguage: string
) => {
  const payload = {
    text: input,
    from: sourceLanguage,
    to: targetLanguage,
  };
  const url = "/api/language/translate";
  return axios()
    .then((ax) => ax.post(url, payload))
    .then((res) => res.data);
};

export default function TranslatePage() {
  const { t } = useTranslation();
  const axios = useAxios();
  const [translateInputRef, setTranslateInputRef] = useState("");
  const [translateResultRef, setTranslateResultRef] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState<string>("auto");
  const [targetLanguage, setTargetLanguage] = useState<string>("en");
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    Telegram.WebApp.CloudStorage.getItem(
      "translate-source-language",
      (error, value) => {
        if (value) {
          setSourceLanguage(value);
        }
      }
    );
    Telegram.WebApp.CloudStorage.getItem(
      "translate-target-language",
      (error, value) => {
        if (value) {
          setTargetLanguage(value);
        }
      }
    );
  }, []);

  const { languages, isLoading, error } = useLanguages();
  if (isLoading) return <Loading />;

  // 自动识别选项放在第一位
  const supportedLanguages = [auto, ...(languages.data.languages || [])];

  if (targetLanguage === "auto") {
    setTargetLanguage("en");
  }

  const onHandleChange = (key: string, value: string) => {
    if (key === "sourceLanguage") {
      setSourceLanguage(value);
      Telegram.WebApp.CloudStorage.setItem("translate-source-language", value);
    } else if (key === "targetLanguage") {
      setTargetLanguage(value);
      Telegram.WebApp.CloudStorage.setItem("translate-target-language", value);
    }
  };

  const onHandleTranslate = () => {
    setIsTranslating(true);
    setTimeout(() => {
      setIsTranslating(false);
    }, 2000);

    if (translateInputRef.length === 0) {
      toast({
        title: t("transchat.translate.placeholder"),
        variant: "destructive",
        duration: 1000,
      });
      return;
    }
    handleTranslate(
      axios,
      translateInputRef,
      sourceLanguage,
      targetLanguage
    ).then((res) => {
      const result = res.data.text.toString().trim();
      setTranslateResultRef(result);
    });
  };

  return (
    <div className="container mx-auto px-4 py-4 max-w-2xl h-screen flex flex-col">
      <Card className="flex-grow flex flex-col">
        <CardContent className="p-4 flex flex-col h-full">
          <div className="flex justify-between mb-4">
            <Select
              value={sourceLanguage}
              onValueChange={(value) => onHandleChange("sourceLanguage", value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择源语言" />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.map((language) => (
                  <SelectItem key={language.code} value={language.code}>
                    {language.flag}
                    {language.display_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="sm"
              className="mx-1"
              onClick={() => {
                onHandleChange("sourceLanguage", targetLanguage);
                onHandleChange("targetLanguage", sourceLanguage);
              }}
            >
              <ArrowRightLeft />
            </Button>
            <Select
              value={targetLanguage}
              onValueChange={(value) => onHandleChange("targetLanguage", value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择目标语言" />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.slice(1).map((language) => (
                  <SelectItem key={language.code} value={language.code}>
                    {language.flag}
                    {language.display_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="relative mb-4 h-32">
            <Textarea
              placeholder={t("transchat.translate.placeholder")}
              className="h-full resize-none pr-10"
              id="translate-input"
              onChange={(e) => setTranslateInputRef(e.target.value)}
              value={translateInputRef}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute bottom-2 right-2"
              onClick={() => {
                setTranslateInputRef("");
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex justify-center mb-4">
            <Button
              className="w-full"
              disabled={isTranslating}
              onClick={() => onHandleTranslate()}
            >
              Translate
              {isTranslating && (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              )}
            </Button>
          </div>
          <div className="relative mb-4 h-32">
            <Textarea
              readOnly
              placeholder={t("transchat.translate.result_placeholder")}
              className="h-full resize-none pr-10"
              value={translateResultRef}
              // onChange={(e) => setTranslateResultRef(e.target.value)}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute bottom-2 right-2"
              onClick={() => {
                // 实现复制功能
                navigator.clipboard.writeText(translateResultRef);
                toast({
                  title: "Copied successfully",
                  variant: "success",
                  duration: 1000,
                });
              }}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
