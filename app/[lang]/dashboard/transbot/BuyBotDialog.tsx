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
          defaultValue="account"
          className="w-full"
          onChange={(e) => {
            console.info("000--- ", e);
          }}
        >
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="account">机翻</TabsTrigger>
            <TabsTrigger value="password">机翻(多群)</TabsTrigger>
            <TabsTrigger value="password2">AI翻译</TabsTrigger>
            <TabsTrigger value="password3">AI翻译(多群)</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className={"border rounded-md"}>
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
        </Tabs>

        <RadioGroup
          aria-labelledby={planID}
          className="!block"
          defaultValue={planValue}
          value={planValue}
        >
          <div defaultValue={planValue} className="text-xs">
            {/* {plans.map((plan) => (
              <Card
                key={plan.label}
                className="mt-2 !border"
                variant={plan.label == planValue ? "filled" : "outline"}
                onClick={(e) => {
                  setPlanValue(plan.label);
                }}
              >
                <CardHeader className={"!p-2"}>
                  <div className={"flex"}>
                    <div className={"flex flex-grow"}>
                      <Text className={"font-bold"}>
                        <img src={plan.logo} className={"w-28"} alt={"logo"} />
                      </Text>
                    </div>
                    <Radio value={plan.label}></Radio>
                  </div>
                </CardHeader>
                <CardFooter className={"!p-2 !block"}>
                  <div>{plan.description}</div>
                  <div>
                    {t(plan.display, {
                      monthly: plan.monthly,
                      annually: plan.annually,
                    })}
                  </div>
                </CardFooter>
              </Card>
            ))} */}
          </div>
        </RadioGroup>

        <Divider className="mt-4 mb-4" />
        <div className={"!text-sm"}>
          <Radio isChecked name={"platform"} value={"telegram"}>
            <>
              <img
                src={"/logos/telegram.svg"}
                width={"20"}
                alt={"telegram"}
                className={"inline-block mr-2"}
              />
              {t("platform.telegram-group")}
            </>
          </Radio>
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
