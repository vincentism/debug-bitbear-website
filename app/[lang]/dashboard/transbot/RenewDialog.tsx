import React, { useState } from "react";
import { AiFillDollarCircle } from "react-icons/ai";
import { Button, Divider } from "@chakra-ui/react";

import i18n from "@/lib/i18n/i18n";
import BuyDialog from "@/src/ui/components/BuyDialog";
import {
  PeriodLabel,
  Product,
  Ticket,
} from "@/src/ui/components/product/types";
import PeriodGroup from "@/src/ui/components/payment/PeriodGroup";
import {
  Payment,
  paymentActionEnum,
  paymentEnum,
} from "@/src/ui/components/payment/Payment";

interface Props {
  ticket: Ticket;
  product: Product;
}

export default function RenewDialog(props: Props) {
  const [open, setOpen] = useState(false);

  const [selectedPeriod, setSelectedPeriod] =
    React.useState<PeriodLabel>("annually"); // 周期

  const title =
    props.ticket.config?.bind_target_name?.length! > 0
      ? `${i18n.t("payment.renew")} 「${
          props.ticket.config?.bind_target_name
        }」`
      : i18n.t("payment.renew");

  const plan = props.ticket.config!.plan;

  return (
    <BuyDialog
      title={title}
      actions={null}
      closeActions={null}
      exposedButton={
        <Button
          className={"ml-4"}
          leftIcon={<AiFillDollarCircle />}
          variant="outline"
          size={"sm"}
        >
          {i18n.t("payment.renew")}
        </Button>
      }
      open={open}
      onOpenDialog={(op: boolean) => setOpen(op)}
    >
      <div className={"grid gap-4 mt-2"}>
        <PeriodGroup
          defaultOption={"annually"}
          product={props.product}
          onChange={(v) => {
            setSelectedPeriod(v as PeriodLabel);
          }}
        />

        <Divider className="mt-4 mb-4" />
        <Payment
          paymentAction={paymentActionEnum.Renew}
          defaultPayment={paymentEnum.Lemonsqueezy}
          product={props.product}
          selectedPlan={plan}
          selectedPeriod={selectedPeriod}
          ticket={props.ticket}
          onPayButtonClick={() => setOpen(false)}
        ></Payment>
      </div>
    </BuyDialog>
  );
}
