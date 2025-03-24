import React from "react";
import { Button } from "@/src/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/ui/components/ui/dropdown-menu";
import { MoreHorizontal, Settings, Edit, Trash2 } from "lucide-react";

// 模拟数据
const knowledgeItems = [
  {
    id: 1,
    title: "产品使用指南",
    updatedAt: new Date("2024-03-20"),
    createdAt: new Date("2024-03-15"),
  },
  {
    id: 2,
    title: "常见问题解答",
    updatedAt: new Date("2024-03-19"),
    createdAt: new Date("2024-03-10"),
  },
  {
    id: 3,
    title: "系统配置说明",
    updatedAt: new Date("2024-03-18"),
    createdAt: new Date("2024-03-05"),
  },
];

export function Knowledge() {
  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">知识库</h2>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          <Settings className="h-5 w-5" />
          <span className="sr-only">设置</span>
        </Button>
      </div>
      <div>
        <div className="space-y-4">
          {knowledgeItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center p-3 border rounded-lg hover:bg-accent hover:bg-opacity-50 transition-colors"
            >
              <div className="flex-grow flex flex-col">
                <div className="space-y-1  flex-grow flex flex-col">
                  <h3 className="font-medium truncate block max-w-[240px]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate block max-w-[240px]">
                    {item.updatedAt.toLocaleDateString("zh-CN")}&nbsp;
                    {item.updatedAt.toLocaleTimeString("zh-CN")}
                  </p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem className="cursor-pointer">
                    <Edit className="mr-2 h-4 w-4" />
                    <span>编辑</span>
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
      </div>
    </>
  );
}
