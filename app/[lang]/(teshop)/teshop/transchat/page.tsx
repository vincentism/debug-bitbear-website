"use client";

import React from "react";
import { BellIcon, PlusIcon } from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import i18n from "@/lib/i18n/i18n";
import { Button } from "@/src/ui/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/ui/components/ui/avatar";

export default function Page() {
  var data = [
    {
      avatar: "IR",
      name: "IronManMK2",
      id: -123123123,
    },
    {
      avatar: "IR",
      name: "IronManMK2",
      id: -123123123,
    },
  ];

  const bindGroupButton = (
    <div className="fixed bottom-0 left-0 w-full bg-background px-4 py-2 shadow-lg">
      <Button className="w-full" onClick={() => {}}>
        <PlusIcon />
        {i18n.t("common_add_group")}
      </Button>
    </div>
  );

  if (data.length == 0) {
    return (
      <div className="flex items-center justify-center h-full mt-4">
        <div className="flex flex-col items-center space-y-4 text-center">
          <BellIcon className="h-12 w-12 text-muted-foreground" />
          <h3 className="text-lg font-semibold">
            {i18n.t("common_no_groups_available")}
          </h3>
          <p className="text-muted-foreground">
            {i18n.t("common_no_groups_added")}
          </p>
          {bindGroupButton}
        </div>
      </div>
    );
  }

  const list = data.map((item) => (
    <a
      key={item.id}
      className="w-full rounded-xl border bg-card text-card-foreground shadow p-2 hover:bg-slate-300/20 flex items-center justify-between"
    >
      <div className="flex items-center space-x-4">
        <Avatar>
          <AvatarImage src="/placeholder-user.jpg" />
          <AvatarFallback>{item.avatar}</AvatarFallback>
        </Avatar>
        <span className="text-lg font-semibold">{item.name}</span>
      </div>
      <ChevronRightIcon className="h-6 w-6 text-muted-foreground" />
    </a>
  ));

  return (
    <section className="w-full py-4 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-4">{list}</div>
        {bindGroupButton}
      </div>
    </section>
  );
}

function ChevronRightIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
