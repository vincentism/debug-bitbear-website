import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface GoBackProps {
  title: string;
}

export default function GoBack({ title }: GoBackProps) {
  const router = useRouter();

  return (
    <div className="flex justify-between items-center mb-6">
      <a onClick={() => router.back()} className="flex items-center">
        <ChevronLeft className="h-6 w-6" />
      </a>
      <h1 className="text-2xl font-bold flex-1 text-center">
        <span className="inline-block truncate">{title}</span>
      </h1>
    </div>
  );
}
