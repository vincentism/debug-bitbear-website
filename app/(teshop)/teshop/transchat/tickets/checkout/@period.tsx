"use client";

import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { Label } from "@/src/ui/components/ui/label";
import { Badge } from "@/src/ui/components/ui/badge";
import { useTranslation } from "react-i18next";

export default function PeriodSelector({
  onPeriodChange,
}: {
  onPeriodChange: (period: "monthly" | "annually") => void;
}) {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<"monthly" | "annually">("monthly");

  useEffect(() => {
    onPeriodChange(period);
  }, [period]);

  return (
    <div className="flex justify-between items-center">
      <span>{t("period_selector.choose_period")}</span>
      <RadioGroup
        value={period}
        onValueChange={(value) => setPeriod(value as "monthly" | "annually")}
      >
        <div className="flex space-x-2">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="monthly" id="monthly" />
            <Label htmlFor="monthly">{t("period_selector.monthly")}</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="annually" id="annually" />
            <Label htmlFor="annually">{t("period_selector.annually")}</Label>
            <div className="flex items-center space-x-2">
              <Badge className="!normal-case mb-4" variant="outline">
                <span className="text-[10px] text-green-600 font-semibold">
                  -17%OFF
                </span>
              </Badge>
            </div>
          </div>
        </div>
      </RadioGroup>
    </div>
  );
}
