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
import { PurchasedTicketDetail } from "../checkout/@service";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/ui/components/ui/select";
import { Card, CardContent, CardFooter } from "@/src/ui/components/ui/card";
import { Textarea } from "@/src/ui/components/ui/textarea";
import { Plan } from "@/src/ui/components/payment";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@/src/ui/components/ui/item";
import { Switch } from "@/src/ui/components/ui/switch";

interface SettingsModalProps {
  children?: React.ReactNode;
  ticket: PurchasedTicketDetail;
  plan: Plan;
}

export default function SettingsModal({
  children,
  ticket,
  plan,
}: SettingsModalProps) {
  const axios = useAxios();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [token, setToken] = useState(ticket.config?.settings?.bot_token || "");
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isContextPerception, setIsContextPerception] = useState(
    ticket.config?.settings?.context_perception || false
  ); // 上下文感知

  const [isThinkingMode, setIsThinkingMode] = useState(
    ticket.config?.settings?.thinking_mode || false
  ); // 思路模式

  // Translator 配置
  const initialTranslator: any =
    (ticket as any)?.config?.settings?.translator || null;
  const [translatorProvider, setTranslatorProvider] = useState<string>(
    initialTranslator?.provider || "-"
  );
  const [translatorKey, setTranslatorKey] = useState<string>(
    initialTranslator?.config?.key ||
      initialTranslator?.config?.secret_key ||
      ""
  );
  const [translatorPrompt, setTranslatorPrompt] = useState<string>(
    initialTranslator?.config?.prompt || ""
  );
  const [translatorModel, setTranslatorModel] = useState<string>(
    initialTranslator?.config?.model || "gpt-5-mini"
  );
  const [translatorBaseURL, setTranslatorBaseURL] = useState<string>(
    initialTranslator?.config?.base_url || "https://api.openai.com/v1"
  );

  // Telegram Bot Token的更精确正则表达式（格式：数字:字母数字字符）
  const telegramBotTokenRegex = /^\d+:[a-zA-Z0-9_-]{35}$/;

  const validateToken = (value: string) => {
    if (!value) {
      setIsValid(null);
      setErrorMessage("");
      return;
    }

    // 基本格式验证
    if (!telegramBotTokenRegex.test(value)) {
      setIsValid(false);
      setErrorMessage(t("transchat.settings.bot_token_validation"));
      return;
    }

    // Telegram Bot Token格式验证
    if (telegramBotTokenRegex.test(value)) {
      setIsValid(true);
      setErrorMessage("");
    } else {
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

  const handleSave = async (perception: boolean, thinkingMode: boolean) => {
    // 若未选择 provider，则视为关闭自定义翻译器
    const payload: any =
      translatorProvider === "-"
        ? {
            translator: null,
            bot_token: token,
            context_perception: perception,
            thinking_mode: thinkingMode,
          }
        : {
            bot_token: token,
            context_perception: perception,
            thinking_mode: thinkingMode,
            translator: {
              provider: translatorProvider,
              config: {
                key: translatorKey,
                prompt: translatorPrompt,
                model: translatorModel,
                base_url: translatorBaseURL,
              },
            },
          };

    // 简单校验
    if (payload.translator && !payload.translator.config.key) {
      toast({ title: "请填写翻译器密钥", variant: "destructive" });
      return;
    }

    await axios()
      .then((ax) => ax.post(`/api/trade/tickets/${ticket.id}/update`, payload))
      .then(() => {
        toast({
          title: t("transchat.settings.bot_settings_saved"),
          variant: "success",
          duration: 2000,
        });
        // setIsOpen(false);
      });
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
      <DialogContent className="sm:max-w-[720px] max-h-[85%] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("product.common.settings")}</DialogTitle>
          <DialogDescription>
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="general">通用配置</TabsTrigger>
                <TabsTrigger value="bot">机器人</TabsTrigger>
                <TabsTrigger value="translator">翻译器</TabsTrigger>
              </TabsList>

              <TabsContent value="general">
                <ItemGroup className="flex flex-col gap-2">
                  <Item variant="muted">
                    <ItemContent>
                      <ItemTitle className="text-black">上下文感知</ItemTitle>
                      <ItemDescription className="text-left">
                        根据对话上下文调整翻译结果，提升准确性和自然度。
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Switch
                        checked={isContextPerception}
                        onCheckedChange={(checked) => {
                          setIsContextPerception(checked);
                          handleSave(checked, isThinkingMode).catch(() => {
                            setIsContextPerception(false);
                          });
                        }}
                      />
                    </ItemActions>
                  </Item>

                  <Item variant="muted">
                    <ItemContent>
                      <ItemTitle className="text-black">思考模式</ItemTitle>
                      <ItemDescription className="text-left">
                        AI更深入地理解对话内容，提供更准确的翻译结果。
                        ⚠️翻译速度会降低。
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Switch
                        checked={isThinkingMode}
                        onCheckedChange={(checked) => {
                          setIsThinkingMode(checked);
                          handleSave(isContextPerception, checked).catch(() => {
                            setIsThinkingMode(false);
                          });
                        }}
                      />
                    </ItemActions>
                  </Item>
                </ItemGroup>
              </TabsContent>

              <TabsContent value="bot">
                <Card className="mt-2">
                  <CardContent className="mt-4">
                    {!plan.features.custom_bot && (
                      <Alert variant="destructive" className="text-left mb-2">
                        <AlertTitle>当前套餐不支持自定义机器人</AlertTitle>
                      </Alert>
                    )}
                    <div className="space-y-2 text-left">
                      <Label htmlFor="token" className="text-left">
                        {t("transchat.settings.bot_token")}
                      </Label>
                      <div className="relative">
                        <Input
                          id="token"
                          value={token}
                          onChange={handleTokenChange}
                          placeholder={t(
                            "transchat.settings.bot_token_placeholder"
                          )}
                          maxLength={255}
                          className={`text-left pr-10 ${
                            isValid === false
                              ? "border-red-500 focus:border-red-500"
                              : isValid === true
                              ? "border-green-500 focus:border-green-500"
                              : ""
                          }`}
                        />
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
                      {errorMessage && (
                        <p className="text-sm text-red-500 mt-1">
                          {errorMessage}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1 leading-6">
                        <ul className="list-disc pl-5">
                          <li>绑定你的机器人 Token 以启用自定义机器人功能。</li>
                          <li>
                            在 Telegram 中通过 @BotFather 创建机器人，设置 Allow
                            Groups 为 Enabled，Group Privacy 为 Disabled。
                          </li>
                          <li>删除 Token 将下线该机器人。</li>
                        </ul>
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-end">
                    <Button
                      onClick={() =>
                        handleSave(isContextPerception, isThinkingMode)
                      }
                      className="disabled:opacity-50"
                      size="sm"
                    >
                      保存
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>

              <TabsContent value="translator">
                <Card className="mt-2">
                  <CardContent className="mt-4">
                    {!plan.features.custom_translator && (
                      <Alert variant="destructive" className="text-left mb-2">
                        <AlertTitle>当前套餐不支持自定义翻译器</AlertTitle>
                      </Alert>
                    )}
                    <div className="space-y-4 text-left">
                      <div className="space-y-2">
                        <Label className="text-left">提供商</Label>
                        <Select
                          value={translatorProvider}
                          onValueChange={setTranslatorProvider}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="选择翻译器（留空为关闭）" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="-">
                              默认（关闭自定义翻译器）
                            </SelectItem>
                            <SelectItem value="custom_openai">
                              OpenAI 协议
                            </SelectItem>
                            <SelectItem value="custom_google">
                              Google 翻译
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground mt-1 leading-6">
                          <ul className="list-disc pl-5">
                            <li>
                              配置自定义翻译服务。留空为关闭，使用系统默认翻译。
                            </li>
                            <li>
                              OpenAI 协议需填写 Base URL 与模型；Google
                              只需密钥。
                            </li>
                          </ul>
                        </p>
                      </div>

                      {translatorProvider && translatorProvider !== "-" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1 md:col-span-2">
                            <Label htmlFor="translator-key">密钥</Label>
                            <Input
                              id="translator-key"
                              value={translatorKey}
                              onChange={(e) => setTranslatorKey(e.target.value)}
                              placeholder={
                                translatorProvider === "custom_openai"
                                  ? "OpenAI协议密钥"
                                  : "Google Cloud API Key"
                              }
                            />
                          </div>
                          {translatorProvider === "custom_openai" && (
                            <>
                              <div className="space-y-1">
                                <Label htmlFor="translator-model">
                                  模型代码
                                </Label>
                                <Input
                                  id="translator-model"
                                  value={translatorModel}
                                  onChange={(e) =>
                                    setTranslatorModel(e.target.value)
                                  }
                                  placeholder="可选，如 gpt-4o-mini / gemini-1.5"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="translator-baseurl">
                                  Base URL
                                </Label>
                                <Input
                                  id="translator-baseurl"
                                  value={translatorBaseURL}
                                  onChange={(e) =>
                                    setTranslatorBaseURL(e.target.value)
                                  }
                                  placeholder="可选，如 https://api.openai.com/v1"
                                />
                              </div>
                              <div className="space-y-1 md:col-span-2">
                                <Label htmlFor="translator-prompt">
                                  提示词
                                </Label>
                                <Textarea
                                  id="translator-prompt"
                                  value={translatorPrompt}
                                  onChange={(e) =>
                                    setTranslatorPrompt(e.target.value)
                                  }
                                  placeholder="可选，系统提示词"
                                  rows={3}
                                />
                                <p className="text-xs text-muted-foreground border-sky-100 bg-slate-50 p-2 rounded-md">
                                  $query.text 需要翻译的文本，即聊天内容
                                  <br />
                                  $query.fromLang
                                  原文语言，即聊天内容的语言，比如“简体中文”
                                  <br />
                                  $query.toLang
                                  目标语言，即需要翻译成的语言，比如“English”
                                </p>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="justify-end">
                    <Button
                      onClick={() =>
                        handleSave(isContextPerception, isThinkingMode)
                      }
                      size="sm"
                    >
                      保存
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
