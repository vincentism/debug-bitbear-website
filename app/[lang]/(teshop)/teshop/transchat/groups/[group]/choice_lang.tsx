import { useState, useEffect } from "react";
import { useAxios } from "@/src/ui/utils/useAxios";
import { toast } from "@/src/ui/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/src/ui/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui/components/ui/select";
import { Button } from "@/src/ui/components/ui/button";
import Link from "next/link";
import { ChevronsRight } from "lucide-react";

interface Language {
  code: string;
  name: string;
}

interface LanguageSelectDialogProps {
  targetId: number;
  groupId: string;
  sourceLanguage: string;
  targetLanguage: string;
  supportedLanguages: Language[];
  onLanguagesChange: (currentLang: string, targetLang: string) => void;
}

export default function ChoiceLang({
  groupId,
  sourceLanguage,
  targetLanguage,
  onLanguagesChange,
  supportedLanguages,
}: LanguageSelectDialogProps) {
  const axios = useAxios();
  const [languages, setLanguages] = useState<Language[]>(supportedLanguages);
  const [selectedSource, setSelectedSource] = useState(sourceLanguage);
  const [selectedTarget, setSelectedTarget] = useState(targetLanguage);
  const [isOpen, setIsOpen] = useState(false);

  const handleSave = async () => {
    if (selectedSource === selectedTarget) {
      toast({
        title: "当前语言和目标语言不能相同",
        variant: "destructive",
      });
      return;
    }

    try {
      await (
        await axios()
      ).post(`/api/groups/${groupId}/translation-languages`, {
        currentLanguage: selectedSource,
        targetLanguage: selectedTarget,
      });
      onLanguagesChange(selectedSource, selectedTarget);
      setIsOpen(false);
      toast({
        title: "翻译语言设置已更新",
        variant: "success",
        duration: 2000,
      });
    } catch (error) {
      console.error("更新翻译语言失败", error);
      toast({
        title: "更新翻译语言失败",
        description: "请稍后重试",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  const displayLang = (langcode: string) => {
    const langInfo = supportedLanguages.find((l) => l.code === langcode);
    return langInfo ? `${langInfo.name}` : langcode;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Link
          className="flex items-center justify-center p-4 bg-white rounded-b-lg shadow transition-shadow duration-200"
          href={""}
        >
          <span className="text-sm">
            {displayLang(selectedSource)} <ChevronsRight className="inline" />
            {displayLang(selectedTarget)}
          </span>
        </Link>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>选择翻译语言</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="current-lang" className="text-right">
              当前语言
            </label>
            <Select value={selectedSource} onValueChange={setSelectedSource}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="选择当前语言" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {displayLang(lang.code)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="target-lang" className="text-right">
              目标语言
            </label>
            <Select value={selectedTarget} onValueChange={setSelectedTarget}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="选择目标语言" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {displayLang(lang.code)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>保存</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
