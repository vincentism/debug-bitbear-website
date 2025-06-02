"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Button } from "@/src/ui/components/ui/button";
import { Settings } from "lucide-react";

interface SettingsModalProps {
  children?: React.ReactNode;
}

export default function SettingsModal({ children }: SettingsModalProps) {
  const { t } = useTranslation();

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" size="sm">
            <Settings className="mr-2 h-4 w-4" /> {t("product.common.settings")}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("product.common.settings")}</DialogTitle>
          <DialogDescription>{/* 这里可以添加设置描述 */}</DialogDescription>
        </DialogHeader>
        <div className="py-4">{/* 这里可以添加设置内容 */}</div>
      </DialogContent>
    </Dialog>
  );
}
