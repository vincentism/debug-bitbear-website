"use client";

import { useChat } from "ai/react";
import { useForm } from "react-hook-form";

import { Card, CardContent } from "@/src/ui/components/ui/card";
import { useTitle } from "@/src/ui/utils/head";
import i18n from "@/lib/i18n/i18n";
import { ScrollArea } from "@/src/ui/components/ui/scroll-area";
import { Textarea } from "@/src/ui/components/ui/textarea";
import { Label } from "@/src/ui/components/ui/label";
import { Button } from "@/src/ui/components/ui/button";
import { Form, FormControl } from "@/src/ui/components/ui/form";

export default function AIReports() {
  const form = useForm();

  const { messages, input, handleInputChange, handleSubmit, data } = useChat({
    api: "/api/chat/reports",
    streamMode: "stream-data",
  });

  return (
    <div className={"mt-4 md:mt-8 mx-4"}>
      <ScrollArea className="rounded-md border p-8 ">
        {messages.map((m) => (
          <div key={m.id}>
            {m.role === "user" ? "User: " : "AI: "}
            {m.content}
          </div>
        ))}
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
                        value={input}
                        placeholder="简报背景..."
                        onChange={handleInputChange}
                        className="resize-none"
                      />
                    </FormControl>
                    <Button>Submit</Button>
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
}
