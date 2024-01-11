import React from "react";

import { Alert } from "@chakra-ui/alert";
import { useTranslation } from "react-i18next";
import { Product } from "../product/types";
import i18n from "@/lib/i18n/i18n";

interface Props {
  product: Product;
  selectedPlan: string;
  selectedPeriod: string;
}

export function PriceDisplay(props: Props) {
  const { t } = useTranslation();
  const plan = props.product.plans[props.selectedPlan];

  let format = `${t("unit")}${plan[props.selectedPeriod]} or \$${
    plan["doller_" + props.selectedPeriod]
  } (u)`;

  return (
    <>
      <Alert status="info" variant="left-accent">
        {i18n.t("product.common.total")}: {format}
      </Alert>
    </>
  );
}
