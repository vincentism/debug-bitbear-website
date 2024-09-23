import React from "react";
import { Card, CardContent } from "@/src/ui/components/ui/card";
import { ScrollArea } from "@/src/ui/components/ui/scroll-area";
import { Avatar } from "@/src/ui/components/ui/avatar";
import { ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Button } from "@/src/ui/components/ui/button";

interface Group {
  id: string;
  name: string;
  avatar: string;
}

interface ChoiceGroupProps {
  onChoice: (groupId: string) => void;
  children: React.ReactNode;
}

export default function ChoiceGroup({ onChoice, children }: ChoiceGroupProps) {
  const groups: Group[] = [
    {
      id: "1",
      name: "Group 1岁离开的肌肤阿拉山口简单发；拉开时间的发；阿拉山口的将阿莱克斯简单",
      avatar: "https://placehold.co/100x100",
    },
    {
      id: "2",
      name: "Group 2",
      avatar: "https://placehold.co/100x100",
    },
    {
      id: "3",
      name: "Group 3",
      avatar: "https://placehold.co/100x100",
    },
    {
      id: "4",
      name: "Group 4",
      avatar: "https://placehold.co/100x100",
    },
    {
      id: "5",
      name: "Group 5",
      avatar: "https://placehold.co/100x100",
    },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>选择群</DialogTitle>
          <DialogDescription>将群添加到您的套餐中</DialogDescription>
        </DialogHeader>
        <Card className="w-full max-w-md mx-auto">
          <CardContent className="p-0">
            <ScrollArea className="h-[300px]">
              {groups.map((group, index) => (
                <div
                  key={group.id}
                  className={`flex items-center justify-between p-2 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200`}
                  onClick={() => onChoice(group.id)}
                >
                  <div className="flex items-center space-x-3 hover:bg-gray-200 active:bg-gray-300 focus:bg-gray-300 transition-colors duration-200 p-2 rounded-md">
                    <Avatar className="w-10 h-10">
                      <img
                        src={group.avatar}
                        alt={group.name}
                        className="rounded-full"
                      />
                    </Avatar>
                    <span className="font-medium truncate max-w-[15rem]">
                      {group.name}
                    </span>
                  </div>
                  <ChevronRight className="text-gray-400" />
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
