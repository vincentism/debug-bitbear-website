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

interface Props {
  title: string;
  product: Product;
  plans: Plan;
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
        <Tabs
          defaultValue={"normal"}
          className="w-full"
          onValueChange={(val) => {
            setPlanValue(val);
          }}
        >
          <TabsList className="grid w-full grid-cols-4">
            {Object.entries(props.plans).map((plan) => (
              <TabsTrigger key={plan[0]} value={plan[1].label}>
                {plan[1].name}
                {plan[1].name.includes("AI") ? " 🎉" : ""}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(props.plans).map((plan) => (
            <TabsContent
              key={`tab-${plan[1].label}`}
              value={plan[1].label}
              className={"border rounded-md"}
            >
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell className="p-2 w-1/2">
                      {i18n.t("product.bot.translate.plan.translation_level")}
                    </TableCell>
                    <TableCell className="p-2">
                      {gradeStars(plan[1].metadata.grade)}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">
                      {i18n.t("product.common.monthly")}
                    </TableCell>
                    <TableCell className="p-2">
                      ¥{plan[1].monthly.rmb} / ${plan[1].monthly.usd}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">
                      {i18n.t("product.common.annually")}
                    </TableCell>
                    <TableCell className="p-2">
                      ¥{plan[1].annually.rmb} / ${plan[1].annually.usd}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">
                      {i18n.t("product.bot.translate.plan.group_binding_limit")}
                    </TableCell>
                    <TableCell className="p-2">
                      {plan[1].metadata.limit.max_group}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">
                      {i18n.t(
                        "product.bot.translate.plan.monthly_translation_limit"
                      )}
                    </TableCell>
                    <TableCell className="p-2">
                      {plan[1].metadata.limit.monthly_max_unicode / 10000}W
                      &nbsp;{i18n.t("product.bot.translate.plan.bytes")}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">
                      {i18n.t(
                        "product.bot.translate.plan.speech_to_text_translation"
                      )}
                    </TableCell>
                    <TableCell className="p-2">
                      {plan[1].metadata.limit.tts_trans ? (
                        <AiOutlineCheck />
                      ) : (
                        <AiOutlineClose />
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">
                      {i18n.t("product.bot.translate.plan.daily_ads")}
                    </TableCell>
                    <TableCell className="p-2">
                      <AiOutlineClose />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TabsContent>
          ))}
        </Tabs>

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
