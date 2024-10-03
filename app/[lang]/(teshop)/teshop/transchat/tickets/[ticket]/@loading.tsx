"use client";

import { Card, CardContent, CardHeader } from "@/src/ui/components/ui/card";
import { Skeleton } from "@/src/ui/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Skeleton className="h-8 w-32 mb-4" />
      <Card className="mb-6">
        <CardHeader>
          <Skeleton className="h-6 w-24 mb-2" />
          <Skeleton className="h-4 w-full" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full mb-2" />
        </CardContent>
      </Card>
      <Skeleton className="h-10 w-full mb-4" />
      <Skeleton className="h-20 w-full" />
    </div>
  );
}
