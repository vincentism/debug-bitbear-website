"use client";

import React, { useState } from "react";
import { Checkbox } from "@/src/ui/components/ui/checkbox";
import { Input } from "@/src/ui/components/ui/input";
import { Button } from "@/src/ui/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/src/ui/components/ui/card";
import { Badge } from "@/src/ui/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";
import {
  Plus,
  Trash2,
  CalendarClock,
  CheckCircle2,
  MoreHorizontal,
  Edit,
  Flag,
  Settings,
  Banknote,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/ui/components/ui/dropdown-menu";
import { TodoList } from "./TodoList";
import { Revenue } from "./Revenue";

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export function Intelligent() {
  const [newTodo, setNewTodo] = useState("");
  const [activeTab, setActiveTab] = useState("active");

  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">智体</h2>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          <Settings className="h-5 w-5" />
          <span className="sr-only">智体设置</span>
        </Button>
      </div>

      <button className="fixed bottom-28 right-6 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-12 w-12 rounded-full z-10 shadow-md">
        <Plus className="h-6 w-6" />
        <span className="sr-only">新增任务</span>
      </button>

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
            出入账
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
