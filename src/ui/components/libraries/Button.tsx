import { Play, Plus } from "lucide-react";

interface ButtonProps {
  onClick?: () => void;
}

function PlusButton(props: ButtonProps) {
  return (
    <button
      className="fixed bottom-28 right-6 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-12 w-12 rounded-full z-10 shadow-md"
      onClick={props?.onClick}
    >
      <Plus className="h-6 w-6" />
      <span className="sr-only">新增任务</span>
    </button>
  );
}

function PlayButton(props: ButtonProps) {
  return (
    <button
      className="fixed bottom-28 left-6 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-12 w-12 rounded-full z-10 shadow-md"
      onClick={props?.onClick}
    >
      <Play className="h-6 w-6" />
      <span className="sr-only">尝试</span>
    </button>
  );
}

export { PlusButton, PlayButton };
