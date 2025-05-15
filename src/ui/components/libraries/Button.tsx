import { cn } from "@/src/lib/utils";
import { Play, Plus } from "lucide-react";

interface ButtonProps {
  ref?: React.RefObject<HTMLButtonElement>;
  onClick?: () => void;
  children?: React.ReactNode;
}

const commonButtonStyle =
  "fixed bottom-28 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-12 w-12 rounded-full z-10 shadow-md";

function PlusButton(props: ButtonProps) {
  return (
    <button
      ref={props?.ref}
      className={cn(commonButtonStyle, "right-6")}
      onClick={props?.onClick ?? (() => {})}
    >
      <Plus className="h-6 w-6" />
      <span className="sr-only">新增任务</span>
      {props?.children}
    </button>
  );
}

function PlayButton(props: ButtonProps) {
  return (
    <button
      ref={props?.ref}
      className={cn(commonButtonStyle, "left-6")}
      onClick={props?.onClick ?? (() => {})}
    >
      <Play className="h-6 w-6" />
      <span className="sr-only">尝试</span>
    </button>
  );
}

export { PlusButton, PlayButton };
