"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/ui/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Migrate from "./migrate";
import { Button } from "@/src/ui/components/ui/button";
import Products from "@/src/ui/components/product/products";
import Feedback from "@/src/ui/components/product/feedback";

export default function Page() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-2">
      <Feedback />
      <Products hideProducts={["TransChat"]} />
    </div>
  );
}
