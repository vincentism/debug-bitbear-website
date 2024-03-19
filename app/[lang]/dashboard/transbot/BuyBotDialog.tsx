import {
  AbsoluteCenter,
  Box,
  Button,
  Card,
  CardFooter,
  CardHeader,
  Divider,
  Flex,
  Radio,
  RadioGroup,
  Text,
  useId,
} from "@chakra-ui/react";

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
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/ui/components/ui/table";
import { Result, useAxios } from "@/src/ui/utils/useAxios";
import { Checkbox } from "@/src/ui/components/ui/checkbox";
import { Label } from "@/src/ui/components/ui/label";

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
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(props.plans).map((plan) => (
            <TabsContent value={plan[1].label} className={"border rounded-md"}>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell className="p-2">翻译水平</TableCell>
                    <TableCell className="p-2">🌟🌟</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">月付</TableCell>
                    <TableCell className="p-2">¥20 / $3.99</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">年付</TableCell>
                    <TableCell className="p-2">¥200 / $123</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">月翻译数</TableCell>
                    <TableCell className="p-2">30W字符</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="p-2">可绑群数</TableCell>
                    <TableCell className="p-2">1</TableCell>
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
