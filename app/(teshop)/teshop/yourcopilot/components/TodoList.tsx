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
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/ui/components/ui/dropdown-menu";

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([
    {
      id: "1",
      text: "任务1上课的佳丽饭啊索朗多吉饭啦卡是假的份；lakes地方；阿里快递肌肤",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "2",
      text: "任务2",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "3",
      text: "任务3",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "4",
      text: "任务4",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "5",
      text: "任务5",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "6",
      text: "任务6",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "7",
      text: "任务7",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "8",
      text: "任务8",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "9",
      text: "任务9",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "10",
      text: "任务10",
      completed: false,
      createdAt: new Date(),
    },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [activeTab, setActiveTab] = useState("active");

  const addTodo = () => {
    if (newTodo.trim() !== "") {
      const newItem: TodoItem = {
        id: Date.now().toString(),
        text: newTodo,
        completed: false,
        createdAt: new Date(),
      };
      setTodos([...todos, newItem]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);

  return (
    <>
      <button className="fixed bottom-28 right-6 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-12 w-12 rounded-full z-10">
        <Plus className="h-6 w-6" />
        <span className="sr-only">新增任务</span>
      </button>

      <Tabs
        defaultValue="active"
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="active" className="flex items-center gap-2">
            待完成
            {activeTodos.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeTodos.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            已完成
            {completedTodos.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {completedTodos.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="active"
          className="mt-0 max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {activeTodos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-base">
              <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p>太棒了！所有任务已完成</p>
            </div>
          ) : (
            <div className="space-y-2">
              {activeTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center p-3 border rounded-lg hover:bg-accent hover:bg-opacity-50 transition-colors"
                >
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => toggleTodo(todo.id)}
                    className="mr-3 h-5 w-5 rounded-full"
                  />
                  <div className="flex-grow flex flex-col">
                    <span className="font-medium truncate block max-w-[240px]">
                      {todo.text}
                    </span>
                    <span className="text-xs text-muted-foreground truncate block max-w-[240px]">
                      {todo.createdAt.toLocaleDateString("zh-CN")}
                      {todo.createdAt.toLocaleTimeString("zh-CN")}
                    </span>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full opacity-50 hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem className="cursor-pointer">
                        <Edit className="mr-2 h-4 w-4" />
                        <span>编辑</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">
                        <Flag className="mr-2 h-4 w-4" />
                        <span>标记重要</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="cursor-pointer text-destructive focus:text-destructive"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>删除</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-0">
          {completedTodos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>暂无已完成事项</p>
            </div>
          ) : (
            <div className="space-y-2">
              {completedTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center p-3 border border-dashed rounded-lg bg-muted bg-opacity-50"
                >
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => toggleTodo(todo.id)}
                    className="mr-3 h-5 w-5 rounded-full"
                  />
                  <span className="flex-grow line-through text-muted-foreground">
                    {todo.text}
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full opacity-50 hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem className="cursor-pointer">
                        <Edit className="mr-2 h-4 w-4" />
                        <span>编辑</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer">
                        <Flag className="mr-2 h-4 w-4" />
                        <span>标记重要</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="cursor-pointer text-destructive focus:text-destructive"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>删除</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </>
  );
}
