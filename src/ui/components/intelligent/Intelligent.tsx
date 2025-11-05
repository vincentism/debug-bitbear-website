"use client";

import React, { useState } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";
import { PlusButton } from "@/src/ui/components/libraries/Button";
import { TodoList } from "./TodoList";
import { Revenue } from "./Revenue";

export function Intelligent() {
  const [activeTab, setActiveTab] = useState("active");

  return (
    <>
      <PlusButton onClick={() => { console.log("Add new item clicked"); }} />

      <Tabs
        defaultValue="active"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 mb-2">
          <TabsTrigger value="active" className="flex items-center gap-2">
            待办
            {/* {activeTodos.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeTodos.length}
              </Badge>
            )} */}
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            记帐
            {/* {completedTodos.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {completedTodos.length}
              </Badge>
            )} */}
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="active"
          className="mt-0 max-h-[calc(95vh-200px)] overflow-y-auto scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <TodoList />
        </TabsContent>

        <TabsContent value="completed" className="mt-0">
          <Revenue />
        </TabsContent>
      </Tabs>
    </>
  );
}
