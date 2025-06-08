"use client";

import React, { useState } from "react";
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
import { Settings, CheckCircle, XCircle } from "lucide-react";
import { Label } from "@/src/ui/components/ui/label";
import { Input } from "@/src/ui/components/ui/input";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useAxios } from "@/src/ui/utils/useAxios";

interface SettingsModalProps {
  children?: React.ReactNode;
  ticketId: number;
}

export default function SettingsModal({
  children,
  ticketId,
}: SettingsModalProps) {
  const axios = useAxios();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [token, setToken] = useState("");
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // 机器人Token的正则表达式
  const botTokenRegex = /^[a-zA-Z0-9:]+$/;

  // Telegram Bot Token的更精确正则表达式（格式：数字:字母数字字符）
  const telegramBotTokenRegex = /^\d+:[a-zA-Z0-9_-]{35}$/;

  const validateToken = (value: string) => {
    if (!value) {
      setIsValid(null);
      setErrorMessage("");
      return;
    }

    // 基本格式验证
    if (!botTokenRegex.test(value)) {
      setIsValid(false);
      setErrorMessage(t("transchat.settings.bot_token_validation"));
      return;
    }

    // Telegram Bot Token格式验证
    if (telegramBotTokenRegex.test(value)) {
      setIsValid(true);
      setErrorMessage("");
    } else if (value.includes(":")) {
      // 如果包含冒号但格式不正确
      setIsValid(false);
      setErrorMessage("Token格式不正确，应为：BOT_ID:BOT_TOKEN");
    }
  };

  const handleTokenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setToken(value);
    validateToken(value);
  };

  const handleSave = async () => {
    if ((isValid && token) || token === "") {
      // 可以调用API保存Token
      await axios()
        .then((ax) =>
          ax.patch(`/api/trade/tickets/${ticketId}/update`, {
            token: token,
          })
        )
        .then(() => {
          toast({
            title: t("transchat.settings.bot_settings_saved"),
            variant: "success",
            duration: 2000,
          });
          setIsOpen(false); // 关闭Dialog窗口
        });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
          <DialogDescription>
            <div className="space-y-4">
              <div className="space-y-2 text-left">
                <Label htmlFor="token" className="text-left">
                  {t("transchat.settings.bot_token")}
                </Label>
                <div className="relative">
                  <Input
                    id="token"
                    value={token}
                    onChange={handleTokenChange}
                    placeholder={t("transchat.settings.bot_token_placeholder")}
                    maxLength={255}
                    className={`text-left pr-10 ${
                      isValid === false
                        ? "border-red-500 focus:border-red-500"
                        : isValid === true
                        ? "border-green-500 focus:border-green-500"
                        : ""
                    }`}
                  />
                  {/* 验证状态图标 */}
                  {isValid !== null && (
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                      {isValid ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
                {/* 错误信息显示 */}
                {errorMessage && (
                  <p className="text-sm text-red-500 mt-1">{errorMessage}</p>
                )}
                {/* 帮助信息 */}
                {!token && (
                  <p className="text-sm text-gray-500 mt-1">
                    1. 支持格式：Telegram Bot Token (123456:ABC-DEF...)
                    <br />
                    2. 请在 @BotFather 创建机器人并获取Token（设置 Group Privacy
                    为Disable）
                    <br />
                    3. 清空后保存Token将下线该机器人
                  </p>
                )}
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 flex justify-end space-x-2">
          <Button
            onClick={handleSave}
            // disabled={!isValid || !token}
            className="disabled:opacity-50"
          >
            保存设置
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
