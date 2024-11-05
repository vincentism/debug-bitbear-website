import React, { useEffect, useState } from "react";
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
import { Checkbox } from "@/src/ui/components/ui/checkbox";
import { Label } from "@/src/ui/components/ui/label";
import { TargetConfig } from "../../groups/[group]/@service";
import { useBoundGroups } from "@/src/ui/components/product/products";

interface Group {
  id: string;
  name: string;
  avatar: string;
}

interface ChoiceGroupProps {
  onChoice: (choices: { bind_target: string; target_id: number }[]) => void;
  children: React.ReactNode;
}

export default function ChoiceGroup({ onChoice, children }: ChoiceGroupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<number[]>([]);
  const { groups, isLoading, error, mutate } =
    useBoundGroups<TargetConfig>("TransChat");

  useEffect(() => {
    mutate();
  }, [isOpen]);

  const handleOpenChoice = (open: boolean) => {
    setSelectedGroups([]);
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChoice}>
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
                  >
                    <div className="flex items-center space-x-3 p-2 rounded-md">
                      <Checkbox
                        id={`checkbox-${target.id}`}
                        checked={selectedGroups.includes(target.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedGroups([...selectedGroups, target.id]);
                          } else {
                            setSelectedGroups(
                              selectedGroups.filter((id) => id !== target.id)
                            );
                          }
                        }}
                      />
                      <Avatar className="w-10 h-10">
                        <img
                          src={target.avatar}
                          alt={target.name}
                          className="rounded-full"
                        />
                      </Avatar>
                      <Label
                        htmlFor={`checkbox-${target.id}`}
                        className="font-medium truncate max-w-[15rem]"
                      >
                        {target.name}
                      </Label>
                    </div>
                  </div>
                ))}
            </ScrollArea>
            <div className="p-4">
              <Button
                className="w-full"
                onClick={() => {
                  setIsOpen(false);
                  onChoice(
                    selectedGroups.map((id) => ({
                      bind_target: groups.targets.find((g) => g.id === id)
                        .bind_target,
                      target_id: id,
                    }))
                  );
                }}
                disabled={selectedGroups.length === 0}
              >
                提交
              </Button>
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
