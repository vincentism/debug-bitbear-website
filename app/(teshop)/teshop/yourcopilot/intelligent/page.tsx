"use client";

import React from "react";
import { Settings } from "lucide-react";
import { Button } from "@/src/ui/components/ui/button";
import { Intelligent } from "@/src/ui/components/intelligent/Intelligent";

export default function Page() {
  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">智体</h2>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          <Settings className="h-5 w-5" />
          <span className="sr-only">智体设置</span>
        </Button>
      </div>
      <Intelligent />
    </>
  );
}
