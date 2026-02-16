"use client";

import React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/src/ui/components/ui/input";

interface TelegramUsernameInputProps
  extends Omit<React.ComponentProps<typeof Input>, "type"> {
  onClear: () => void;
  clearAriaLabel?: string;
}

export function TelegramUsernameInput({
  onClear,
  clearAriaLabel = "清空用户名",
  className,
  value,
  ...props
}: TelegramUsernameInputProps) {
  const hasValue =
    typeof value === "string" ? value.length > 0 : Boolean(value);

  return (
    <div className="relative">
      <Input
        {...props}
        value={value}
        type="text"
        className={cn("rounded-lg border-input/50 bg-background pr-10", className)}
      />
      {hasValue ? (
        <button
          type="button"
          aria-label={clearAriaLabel}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
          onClick={onClear}
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}
