import { Skeleton } from "@/src/ui/components/ui/skeleton";
import { Card, CardContent } from "@/src/ui/components/ui/card";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-4 max-w-2xl h-screen flex flex-col">
      <Card className="flex-grow flex flex-col">
        <CardContent className="p-4 flex flex-col h-full">
          <div className="flex justify-between mb-4">
            <Skeleton className="h-10 w-[180px]" />
            <Skeleton className="h-10 w-10 mx-1" />
            <Skeleton className="h-10 w-[180px]" />
          </div>

          <Skeleton className="flex-grow mb-4" />

          <Skeleton className="h-10 w-full mb-4" />

          <Skeleton className="flex-grow" />
        </CardContent>
      </Card>
    </div>
  );
}
