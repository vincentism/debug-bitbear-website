import { useState } from "react";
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
import { cn } from "@/src/lib/utils";

interface Language {
  code: string;
  name: string;
}

interface LanguageSelectDialogProps {
  index: number;
  targetId: number;
  sourceLanguage: string;
  targetLanguage: string;
  supportedLanguages: Language[];
  onLanguagesChange: (
    sourceLang: string,
    targetLang: string,
    index: number
  ) => void;
  className?: string;
}

export default function ChoiceLang({
  index,
  sourceLanguage,
  targetLanguage,
  onLanguagesChange,
  supportedLanguages,
  className,
}: LanguageSelectDialogProps) {
  const [selectedSource, setSelectedSource] = useState(sourceLanguage);
  const [selectedTarget, setSelectedTarget] = useState(targetLanguage);
  const [isOpen, setIsOpen] = useState(false);

  const displayLang = (langcode: string) => {
    const langInfo = supportedLanguages.find((l) => l.code === langcode);
    return langInfo ? `${langInfo.name}` : langcode;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Link
          className={cn(
            "flex items-center justify-center p-4 bg-white shadow transition-shadow duration-200",
            className
          )}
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
          <DialogTitle>翻译规则</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="current-lang" className="text-right">
              源语言
            </label>
            <Select value={selectedSource} onValueChange={setSelectedSource}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="选择当前语言" />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.map((lang) => (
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
                {supportedLanguages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {displayLang(lang.code)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={() => {
              onLanguagesChange(selectedSource, selectedTarget, index);
              setIsOpen(false);
            }}
          >
            保存
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
