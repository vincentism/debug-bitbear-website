"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChatCompletionStream } from "openai/lib/ChatCompletionStream";
import Markdown from "react-markdown";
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
import { Form, FormControl } from "@/src/ui/components/ui/form";

import styles from "./chat.module.css";
import { useForm } from "react-hook-form";

type MessageProps = {
  role: "user" | "assistant" | "code";
  text: string;
};

const UserMessage = ({ text }: { text: string }) => {
  return (
    <div
      className={
        "flex md:max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm ml-auto bg-primary text-primary-foreground"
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
        "flex md:max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted"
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
        "flex md:max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm bg-muted"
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

  // automitcally scroll to bottom of chat
  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // create a new threadID when chat component created
  // useEffect(() => {
  //   const createThread = async () => {
  //     const res = await fetch(`/api/assistants/threads`, {
  //       method: "POST",
  //     });
  //     const data = await res.json();
  //     setThreadId(data.threadId);
  //   };
  //   createThread();
  // }, []);

  const sendMessage = async (text) => {
    await fetchEventSource(`/api/chat/reports`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        role: "user",
        content: text,
      }),
      fetch: (input, init) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout
        return fetch(input, { ...init, signal: controller.signal }).finally(
          () => clearTimeout(timeoutId)
        );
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
    if (!userInput.trim()) return;
    sendMessage(userInput);
    setMessages((prevMessages) => [
      ...prevMessages,
      { role: "user", text: userInput },
    ]);
    setUserInput("");
    setInputDisabled(true);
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
    <div>
      <ScrollArea className="rounded-md border md:px-8 p-4 h-5/6">
        <div className="space-y-4">
          {messages.map((m, index) => (
            <div key={index} className="">
              <Message key={index} role={m.role} text={m.text} />
            </div>
          ))}
        </div>
        <div ref={messagesEndRef} />
      </ScrollArea>

      <div className={"flex flex-nowrap flex-row mt-4"}>
        <div className={"md:basis-1/4"}></div>
        <div className={"md:basis-2/4 w-full"}>
          <Card className={"shadow-md pt-4"}>
            <CardContent>
              <Form {...form}>
                <form onSubmit={handleSubmit}>
                  <div className="grid w-full gap-2">
                    <Label htmlFor="input-message">Your Message</Label>
                    <FormControl>
                      <Textarea
                        id="input-message"
                        value={userInput}
                        placeholder="简报背景..."
                        onChange={(e) => setUserInput(e.target.value)}
                        className="resize-none"
                      />
                    </FormControl>
                    <Button disabled={inputDisabled}>Submit</Button>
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
