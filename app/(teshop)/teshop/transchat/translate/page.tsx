"use client";

import { Button } from "@/src/ui/components/ui/button";
import { ArrowRightLeft } from "lucide-react";
import { Textarea } from "@/src/ui//components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui//components/ui/select";
import { Card, CardContent } from "@/src/ui//components/ui/card";
import useSWR from "swr";
import { Result, useAxios } from "@/src/ui/utils/useAxios";

interface Language {
  code: string;
  flag: string;
  display_name: string;
}

export const useLanguages = () => {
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

export default function TranslatePage() {
  const { languages, isLoading, error } = useLanguages();
  if (isLoading) return <div>Loading...</div>;

  const supportedLanguages = languages.data.languages || [];

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">翻译</h1>

      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between mb-4">
            <Select>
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
            <Button variant="ghost" size="sm" className="mx-1">
              <ArrowRightLeft />
            </Button>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择目标语言" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zh">中文</SelectItem>
                <SelectItem value="en">英语</SelectItem>
                <SelectItem value="ja">日语</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Textarea placeholder="输入要翻译的文本" className="mb-4" />
          <Textarea placeholder="翻译结果" readOnly className="mb-4" />
          <div className="flex justify-end">
            <Button>翻译</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
