import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/src/ui/components/ui/card";
import { ScrollArea } from "@/src/ui/components/ui/scroll-area";
import { ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/ui/components/ui/dialog";
import { Button } from "@/src/ui/components/ui/button";
import {
  ticketExpired,
  usePurchasedTickets,
} from "../../tickets/checkout/@service";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";

interface ChoiceGroupProps {
  onChoice: (ticketId: number) => void;
  children: React.ReactNode;
}

export default function ChoiceTicket({ onChoice, children }: ChoiceGroupProps) {
  const { tickets, isLoading, error: httpError } = usePurchasedTickets();
  const [selectedTicket, setSelectedTicket] = useState<number>(-1);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">加载中...</div>
    );
  }

  function submitChoice(): void {
    onChoice(selectedTicket);
  }

  const isFull = (used: number, total: number) => {
    return used >= total;
  };
  const usedFormat = (used: number, total: number) => {
    const text = `${used}/${total}`;
    if (isFull(used, total)) {
      return <span className="text-xs text-red-500 ml-2">{text}</span>;
    }
    return text;
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>选择已购买的套餐</DialogTitle>
          <DialogDescription>将群关联到您购买的套餐中</DialogDescription>
        </DialogHeader>
        <Card className="w-full max-w-md mx-auto">
          <CardContent className="p-0">
            <ScrollArea className="h-[300px]">
              <RadioGroup
                value={selectedTicket.toString()}
                onValueChange={(value) => {
                  setSelectedTicket(parseInt(value));
                }}
              >
                {tickets
                  .filter((ticket) => !ticketExpired(ticket))
                  .map((ticket, index) => (
                    <div
                      key={ticket.id}
                      className={`flex items-center justify-between p-2 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-200`}
                      onClick={() => {
                        if (isFull(ticket.usage.used, ticket.usage.total)) {
                          return;
                        }
                        setSelectedTicket(ticket.id);
                      }}
                    >
                      <div className="flex items-center space-x-3 p-2 rounded-md">
                        <RadioGroupItem
                          value={ticket.id.toString()}
                          id={ticket.id.toString()}
                          className={`mr-2 ${
                            ticket.usage.used >= ticket.usage.total
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                          disabled={ticket.usage.used >= ticket.usage.total}
                        />

                        <span className="font-medium truncate max-w-[15rem]">
                          {ticket.name}
                          <div>
                            <span className="text-xs text-gray-500">
                              到期时间: {ticket.expire}
                            </span>
                            &nbsp;
                            <span className="text-xs text-gray-500">
                              已使用:
                              {usedFormat(
                                ticket.usage.used,
                                ticket.usage.total
                              )}
                            </span>
                          </div>
                        </span>
                      </div>
                    </div>
                  ))}
              </RadioGroup>
            </ScrollArea>
          </CardContent>
        </Card>
        <DialogFooter>
          <DialogClose asChild>
            <Button onClick={submitChoice} disabled={selectedTicket === -1}>
              提交
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
