import { AbsoluteCenter, Box, Button, Divider, useId } from "@chakra-ui/react";

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BsCartCheck } from "react-icons/bs";

import BuyDialog from "@/src/ui/components/BuyDialog";
import { PeriodLabel, Product, Plan } from "@/src/ui/components/product/types";
import PeriodGroup from "@/src/ui/components/payment/PeriodGroup";
import {
  Payment,
  paymentActionEnum,
  paymentEnum,
} from "@/src/ui/components/payment/Payment";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/ui/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/src/ui/components/ui/table";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { Checkbox } from "@/src/ui/components/ui/checkbox";
import { Label } from "@/src/ui/components/ui/label";
import {
  AiFillStar,
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineStar,
} from "react-icons/ai";
import i18n from "@/lib/i18n/i18n";
import { RadioGroup, RadioGroupItem } from "@/src/ui/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  product: Product;
  plans: Plan[];
}

export default function BuyBotDialog(props: Props) {
  const { t } = useTranslation();
  const planID = useId("bot");
  const [open, setOpen] = useState(false);
  const axios = useAxios();

  const [selectedPeriod, setSelectedPeriod] =
    React.useState<PeriodLabel>("annually"); // 周期
  const [planValue, setPlanValue] = useState("normal"); // 普通翻译、openai翻译

  const gradeStars = (grade: number) => {
    let stars = [];
    for (let i = 0; i < 5; i++) {
      i < grade
        ? stars.push(<AiFillStar className={"inline text-yellow-600"} />)
        : stars.push(<AiOutlineStar className="inline" />);
    }
    return stars;
  };

  return (
    <div>
      <BuyDialog
        title={props.title}
        actions={<></>}
        closeActions={<></>}
        exposedButton={
          <Button colorScheme="blue" leftIcon={<BsCartCheck />}>
            {t("payment.buy")}
          </Button>
        }
        open={open}
        onOpenDialog={(op: boolean) => setOpen(op)}
      >
        <h3 className={" font-bold"}>{i18n.t("payment.which_one")}</h3>
        <RadioGroup
          defaultValue="normal"
          onValueChange={(val) => {
            setPlanValue(val);
          }}
          value={planValue}
        >
          {Object.entries(props.plans).map((plan) => (
            <div
              className={cn(
                "items-top flex space-x-2 mt-2 !border rounded-sm p-2 cursor-pointer",
                planValue == plan[0] ? "bg-slate-200" : ""
              )}
              key={plan[0]}
              onClick={() => setPlanValue(plan[0])}
            >
              <RadioGroupItem
                value={plan[0]}
                id={"plan-" + plan[0]}
                className={"mt-1"}
              />
              <div>
                <Label htmlFor={"plan-" + plan[0]}>
                  {plan[1].name}
                  {plan[1].label.endsWith("openai") ? " 🎉🎉" : ""}
                </Label>
                <p className="text-sm text-muted-foreground">
                  {plan[1].description}
                </p>
              </div>
            </div>
          ))}
        </RadioGroup>

        <Divider className="mt-4 mb-4" />
        <div className={"!text-sm"}>
          <div className="flex items-center space-x-2">
            <Checkbox id="platform" checked value={"telegram"} />
            <Label htmlFor="terms">{t("platform.telegram-group")}</Label>
          </div>
        </div>

        <Divider className="mt-4 mb-4" />
        <div>
          <PeriodGroup
            defaultOption={selectedPeriod}
            onChange={(v) => setSelectedPeriod(v as PeriodLabel)}
            product={props.product}
          ></PeriodGroup>
        </div>

        <Box position="relative" className={"mt-4 mb-4 text-xs"}>
          <Divider />
          <AbsoluteCenter bg="white" px="4">
            {t("payment.pay")}
          </AbsoluteCenter>
        </Box>
        <Payment
          product={props.product}
          defaultPayment={paymentEnum.Lemonsqueezy}
          selectedPlan={planValue}
          selectedPeriod={selectedPeriod}
          paymentAction={paymentActionEnum.Buy}
          onPayButtonClick={() => setOpen(false)}
          plans={props.plans}
        ></Payment>
      </BuyDialog>
    </div>
  );
}
