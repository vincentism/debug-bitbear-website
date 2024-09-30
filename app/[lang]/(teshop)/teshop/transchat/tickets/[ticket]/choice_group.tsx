import React, { useState } from "react";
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
import { useBoundGroups } from "../../groups/@service";

interface Group {
  id: string;
  name: string;
  avatar: string;
}

interface ChoiceGroupProps {
  onChoice: (targetId: number) => void;
  children: React.ReactNode;
}

export default function ChoiceGroup({ onChoice, children }: ChoiceGroupProps) {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const { groups, isLoading, error, mutate } = useBoundGroups();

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
              {groups?.targets
                .filter((target) => !target.related_ticket_id)
                .map((target, index) => (
                  <div
                    key={target.id}
                    className={`flex items-center justify-between p-2 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200`}
                    onClick={() => onChoice(target.id)}
                  >
                    <div className="flex items-center space-x-3 p-2 rounded-md">
                      <Avatar className="w-10 h-10">
                        <img
                          src={target.avatar}
                          alt={target.name}
                          className="rounded-full"
                        />
                      </Avatar>
                      <span className="font-medium truncate max-w-[15rem]">
                        {target.name}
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
