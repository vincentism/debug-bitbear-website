import React from "react";

import { Alert } from "@chakra-ui/alert";
import { useTranslation } from "react-i18next";
import { Plan, Product } from "../product/types";
import i18n from "@/lib/i18n/i18n";

interface Props {
  product: Product;
  plans: Plan;
  selectedPlan: string;
  selectedPeriod: string;
}

export function PriceDisplay(props: Props) {
  const { t } = useTranslation();
  const plan = props.plans[props.selectedPlan];

  var rmb = "0";
  var usd = "0";

  switch (props.selectedPeriod) {
    case "monthly":
      rmb = plan.monthly.rmb;
      usd = plan.monthly.usd;
      break;
    case "quarterly":
      break;
    case "annually":
      rmb = plan.annually.rmb;
      usd = plan.annually.usd;
      break;
  }

  let format = `${t("unit")}${rmb} or \$${usd} (u)`;

  return (
    <>
      <Alert status="info" variant="left-accent">
        {i18n.t("product.common.total")}: {format}
      </Alert>
    </>
  );
}
