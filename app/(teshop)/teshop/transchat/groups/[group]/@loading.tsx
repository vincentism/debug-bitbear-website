import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { ChevronLeft } from "lucide-react";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold w-full text-center">
          <a className="absolute left-4">
            <ChevronLeft className="h-6 w-6 inline" />
          </a>
          <Skeleton className="h-8 w-32 inline-block" />
        </h1>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Skeleton className="h-12 w-12 rounded-full" />
          <Skeleton className="h-6 w-40 ml-4" />
        </div>
      </div>

      <div className="space-y-0">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-4 bg-white shadow"
          >
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>

      <Skeleton className="h-4 w-24 mt-6 ml-2" />
      <div className="space-y-0 mt-2">
        {[...Array(2)].map((_, index) => (
          <div key={index} className="flex items-center p-4 bg-white shadow">
            <Skeleton className="h-6 w-full" />
          </div>
        ))}
      </div>

      <div className="space-y-4 mt-6">
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}
