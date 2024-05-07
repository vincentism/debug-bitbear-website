import { Button } from "@/src/ui/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/ui/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/src/ui/components/ui/command";

import { CaretSortIcon, CheckIcon, RocketIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";
import React from "react";

type Language = {
  label: string;
  value: string;
};

const languages: Language[] = [
  { label: "中文", value: "zh" },
  { label: "English", value: "en" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Spanish", value: "es" },
  { label: "Portuguese", value: "pt" },
  { label: "Russian", value: "ru" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
];

type LanguageSelectorProps = {
  onSelect: (value: string) => void;
};

const LanguageSelector = (props: LanguageSelectorProps) => {
  const [value, setValue] = React.useState("zh");
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-9"
        >
          {value
            ? languages.find((lang) => lang.value === value)?.label
            : "Select language..."}
          <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command
          defaultValue={value}
          value={value}
          onValueChange={(val: string) => {
            setValue(val);
            props.onSelect(val);
          }}
        >
          <CommandInput placeholder="Search language..." className="h-9" />
          <CommandEmpty>No language found.</CommandEmpty>
          <CommandList>
            <CommandGroup>
              {languages.map((lang) => (
                <CommandItem
                  key={lang.value}
                  value={lang.value}
                  onSelect={() => setOpen(false)}
                >
                  {lang.label}
                  <CheckIcon
                    className={cn(
                      "ml-auto h-4 w-4",
                      value === lang.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export { type Language, LanguageSelector };
