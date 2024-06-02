"use client";

import React, { useState, useEffect, useRef } from "react";
import Markdown from "react-markdown";
import { useForm } from "react-hook-form";
import { RequiredActionFunctionToolCall } from "openai/resources/beta/threads/runs/runs";
import {
  fetchEventSource,
  EventStreamContentType,
} from "@microsoft/fetch-event-source";

import { Card, CardContent } from "@/src/ui/components/ui/card";
import { ScrollArea } from "@/src/ui/components/ui/scroll-area";
import { Textarea } from "@/src/ui/components/ui/textarea";
import { Label } from "@/src/ui/components/ui/label";
import { Button } from "@/src/ui/components/ui/button";
import { Form, FormControl, FormItem } from "@/src/ui/components/ui/form";
import { Input } from "@/src/ui/components/ui/input";
import { Skeleton } from "@/src/ui/components/ui/skeleton";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { LanguageSelector } from "./Language";
import { RocketIcon } from "@radix-ui/react-icons";

import { getSession } from "@/src/ui/utils/supabase";
import { useNotice } from "@/src/state/notice";
import { useAxios } from "@/src/ui/utils/useAxios";

type MessageProps = {
  role: "user" | "assistant" | "code";
  text: string;
};

const UserMessage = ({ text }: { text: string }) => {
  return (
    <div
      className={
        "flex w-fit md:max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm ml-auto bg-primary text-primary-foreground"
      }
    >
      {text}
    </div>
  );
};

const AssistantMessage = ({ text }: { text: string }) => {
  return (
    <div
      className={
        "flex w-fit md:max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted"
      }
    >
      <Markdown>{text}</Markdown>
    </div>
  );
};

const CodeMessage = ({ text }: { text: string }) => {
  return (
    <div
      className={
        "flex w-fit md:max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted"
      }
    >
      {text.split("\n").map((line, index) => (
        <div key={index}>
          <span>{`${index + 1}. `}</span>
          {line}
        </div>
      ))}
    </div>
  );
};

const Message = ({ role, text }: MessageProps) => {
  switch (role) {
    case "user":
      return <UserMessage text={text} />;
    case "assistant":
      return <AssistantMessage text={text} />;
    case "code":
      return <CodeMessage text={text} />;
    default:
      return null;
  }
};

type ChatProps = {
  functionCallHandler?: (
    toolCall: RequiredActionFunctionToolCall
  ) => Promise<string>;
};

const Chat = ({
  functionCallHandler = () => Promise.resolve(""), // default to return empty string
}: ChatProps) => {
  const form = useForm();
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = React.useState<string>("");
  const [words, setWords] = React.useState<number>(300);

  const axios = useAxios();

  const { sendNotice } = useNotice();

  // automitcally scroll to bottom of chat
  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  let accessToken = "";
  const [loged, setLoged] = React.useState<boolean>(false);
  getSession().then((session) => {
    if (session) setLoged(true);
    accessToken = session.access_token;
  });

  const controller = new AbortController();

  const sendMessage = async (text) => {
    await fetchEventSource(`/api/chat/reports`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        content: text,
        language: selectedLanguage,
        words: words,
      }),
      signal: controller.signal,
      fetch: (input, init) => {
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

        return fetch(input, { ...init, signal: controller.signal })
          .then(async (resp) => {
            if (resp.status > 300) {
              const value = await resp.json();
              const msg = value?.msg;
              const code = value?.code;
              sendNotice({
                title: code + ":" + msg,
                status: "error",
              });
              controller.abort();
            }
            return resp;
          })
          .finally(() => clearTimeout(timeoutId));
      },
      async onopen(res) {
        if (
          res.ok &&
          res.status === 200 &&
          res.headers.get("content-type") === EventStreamContentType
        ) {
          console.log("Connection made ", res);
          handleTextCreated();
        } else {
          console.log("Client side error ", res);
        }
        return;
      },
      onmessage(event) {
        if (event.data === "[DONE]") return;
        let data;
        try {
          data = JSON.parse(event.data);
          handleTextDelta(data.choices[0].delta?.content);
          // stream.on("finalChatCompletion", handleTextDelta);
        } catch (e) {
          console.error(`Could not parse message into JSON:`, event.data);
        }
        if (data && data.error) {
          console.error(undefined, data.error, undefined, undefined);
        }
      },
      onclose() {
        handleRunCompleted();
        console.log("Connection closed by the server");
      },
      onerror(err) {
        handleRunCompleted();
        console.log("There was an error from server", err);
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loged) {
      sendNotice({
        title: "请先登陆账号",
        status: "error",
      });
      return;
    }

    if (!userInput.trim()) return;
    sendMessage(userInput);
    setMessages((prevMessages) => [
      ...prevMessages,
      { role: "user", text: userInput },
    ]);
    // setUserInput("");
    // setInputDisabled(true);
    scrollToBottom();
  };

  /* Stream Event Handlers */

  // textCreated - create new assistant message
  const handleTextCreated = () => {
    appendMessage("assistant", "");
  };

  // textDelta - append text to last assistant message
  const handleTextDelta = (contentDelta: string) => {
    if (!!!contentDelta) {
      return;
    }
    appendToLastMessage(contentDelta);
    // if (delta.annotations != null) {
    //   annotateLastMessage(delta.annotations);
    // }
  };

  // imageFileDone - show image in chat
  const handleImageFileDone = (image) => {
    appendToLastMessage(`\n![${image.file_id}](/api/files/${image.file_id})\n`);
  };

  // toolCallCreated - log new tool call
  const toolCallCreated = (toolCall) => {
    if (toolCall.type != "code_interpreter") return;
    appendMessage("code", "");
  };

  // toolCallDelta - log delta and snapshot for the tool call
  const toolCallDelta = (delta, snapshot) => {
    if (delta.type != "code_interpreter") return;
    if (!delta.code_interpreter.input) return;
    appendToLastMessage(delta.code_interpreter.input);
  };

  // handleRunCompleted - re-enable the input form
  const handleRunCompleted = () => {
    setInputDisabled(false);
  };

  /*
    =======================
    === Utility Helpers ===
    =======================
  */

  const appendToLastMessage = (text) => {
    setMessages((prevMessages) => {
      const lastMessage = prevMessages[prevMessages.length - 1];
      const updatedLastMessage = {
        ...lastMessage,
        text: lastMessage.text + text,
      };
      return [...prevMessages.slice(0, -1), updatedLastMessage];
    });
  };

  const appendMessage = (role, text) => {
    setMessages((prevMessages) => [...prevMessages, { role, text }]);
  };

  const annotateLastMessage = (annotations) => {
    setMessages((prevMessages) => {
      const lastMessage = prevMessages[prevMessages.length - 1];
      const updatedLastMessage = {
        ...lastMessage,
      };
      annotations.forEach((annotation) => {
        if (annotation.type === "file_path") {
          updatedLastMessage.text = updatedLastMessage.text.replaceAll(
            annotation.text,
            `/api/files/${annotation.file_path.file_id}`
          );
        }
      });
      return [...prevMessages.slice(0, -1), updatedLastMessage];
    });
  };

  return (
    <div
      className={"bg-no-repeat bg-cover backdrop-opacity-10"}
      style={{ backgroundImage: `url("/assets/success.svg")` }}
    >
      <ScrollArea className="rounded-md md:px-8 p-4 h-5/6 border-2">
        {messages.length > 0 ? (
          <div className="space-y-4">
            {messages.map((m, index) => (
              <div key={index} className="">
                <Message key={index} role={m.role} text={m.text} />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className={"flex justify-center"}>
              <Alert className={"md:w-1/3"}>
                <RocketIcon className="h-4 w-4" />
                <AlertTitle>AI简报生成服务!</AlertTitle>
                <AlertDescription>
                  输入您的事件背景，我们将为您生成标准的简报，提高工作效率，更多时间陪伴家人和朋友。
                </AlertDescription>
              </Alert>
            </div>
            <Skeleton className="md:w-1/3 h-[50px] rounded-full flex md:max-w-[75%] flex-col gap-2 ml-auto" />
            <Skeleton className="md:w-1/2 h-[50px] rounded-full flex md:max-w-[75%] flex-col gap-2 bg-muted" />
          </div>
        )}
        <div ref={messagesEndRef} />
      </ScrollArea>

      <div className={"flex flex-nowrap flex-row mt-4 pb-12"}>
        <div className={"md:basis-1/4"}></div>
        <div className={"md:basis-2/4 w-full"}>
          <Card className={"shadow-md pt-4"}>
            <CardContent>
              <Form {...form}>
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2  w-full gap-2">
                    <FormItem className={"col-span-2"}>
                      <Label htmlFor="input-message">背景故事</Label>
                      <FormControl>
                        <Textarea
                          id="input-message"
                          value={userInput}
                          placeholder={
                            "简报背景。事情的背景越清晰丰富，越能帮助您生成符合您预期的简报。如果对结果不满意，您可以在这里不断修改您的预期描述。\n" +
                            "例如：\n" +
                            "今天中国银行深圳福田支行在社区举办了一次活动，主要是帮助老人避免电信诈骗。模拟电诈场景，并发放了礼物。"
                          }
                          onChange={(e) => setUserInput(e.target.value)}
                          className="resize-none"
                          wrap="soft"
                          rows={5}
                          required
                        />
                      </FormControl>
                    </FormItem>
                    <FormItem>
                      <Label htmlFor="words">字数限制</Label>
                      <FormControl>
                        <Input
                          id="words"
                          type="number"
                          // defaultValue={words}
                          value={words}
                          placeholder="字数限制"
                          required
                          onChange={(e) => {
                            let val = e.target.valueAsNumber;
                            if (val > 1000) {
                              val = 1000;
                            }
                            setWords(val);
                          }}
                        />
                      </FormControl>
                    </FormItem>
                    <FormItem>
                      <Label htmlFor="language">语言</Label>
                      <div>
                        <LanguageSelector
                          onSelect={(val: string) => setSelectedLanguage(val)}
                        ></LanguageSelector>
                      </div>
                    </FormItem>
                    <Button disabled={inputDisabled} className={"col-span-2"}>
                      提交
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className={"md:basis-1/4"}></div>
      </div>
    </div>
  );
};

export default Chat;
