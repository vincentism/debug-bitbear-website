"use client";

import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { Label } from "@/src/ui/components/ui/label";
import { Badge } from "@/src/ui/components/ui/badge";

export default function PeriodSelector({
  onPeriodChange,
}: {
  onPeriodChange: (period: "monthly" | "annually") => void;
}) {
  const [period, setPeriod] = useState<"monthly" | "annually">("monthly");

  useEffect(() => {
    onPeriodChange(period);
  }, [period]);

  return (
    <div className="flex justify-between items-center">
      <span>选择付款周期：</span>
      <RadioGroup
        value={period}
        onValueChange={(value) => setPeriod(value as "monthly" | "annually")}
      >
        <div className="flex space-x-2">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="monthly" id="monthly" />
            <Label htmlFor="monthly">月付</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="annually" id="annually" />
            <Label htmlFor="annually">年付</Label>
            <div className="flex items-center space-x-2">
              <Badge className="!normal-case mb-4" variant="outline">
                <span className="text-[10px] text-green-600 font-semibold">
                  -20%OFF
                </span>
              </Badge>
            </div>
          </div>
        </div>
      </RadioGroup>
    </div>
  );
}
