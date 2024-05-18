import { useState } from "react";

import {
  Plan,
  Product,
  Ticket,
  TicketBind,
} from "@/src/ui/components/product/types";
import { TicketBindUI } from "./TicketBind";
import { CloseButton } from "@chakra-ui/react";
import { Badge } from "@/src/ui/components/ui/badge";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/ui/components/ui/accordion";

import { CheckCircleIcon, WarningIcon } from "@chakra-ui/icons";

import { Time } from "@/src/ui/utils/time";
import i18n from "@/lib/i18n/i18n";
import ConfirmDialog from "@/src/ui/components/ConfirmDialog";
import { useAxios } from "@/src/ui/utils/useAxios";
import { useNotice } from "@/src/state/notice";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/src/ui/components/ui/tooltip";
import { Progress } from "@/src/ui/components/ui/progress";

interface Props {
  product: Product;
  ticket: Ticket;
  plans: Plan;
  onDelete: (ticketID: number) => void;
}

export function TicketSetting(props: Props) {
  const ticket = props.ticket;
  const axios = useAxios();
  const { sendNotice } = useNotice();
  const [binds, setBinds] = useState<TicketBind[]>(ticket.binds);
  const [hide, setHide] = useState(false);

  const daysLeft = Time.GetDaysLeft(ticket.expire_time);

  const onRemoveTicket = () => {
    axios().then(function (ax) {
      ax.delete(`/api/trade/tickets/${ticket.id}/remove`).then((res) => {
        console.debug("removeTicket response ", res);
        sendNotice({
          status: "success",
          title: i18n.t("notice.successful"),
        });
        setHide(true);
        props.onDelete(ticket.id);
      });
    });
  };
  if (hide) {
    return <></>;
  }

  const onAddTicketBind = () => {
    axios().then(function (ax) {
      ax.post(`/api/trade/tickets/${ticket.id}/add_bind`).then((res) => {
        console.debug("add ticket bind response ", res);
        sendNotice({
          status: "success",
          title: i18n.t("notice.successful"),
        });
        setBinds([...binds, res.data.data]); // 追加到binds中
      });
    });
  };

  const progres =
    (ticket.used.used / ticket.plan.limit.monthly_max_unicode) * 100;

  return (
    <>
      <div className={"mt-4 p-3 border-2 rounded-md border-200 bg-white"}>
        <div className={"mb-2"}>
          <TooltipProvider>
            <Tooltip>
              <TooltipContent>
                <p>{i18n.t("product.common.remaining_quota")}</p>
              </TooltipContent>
              <TooltipTrigger asChild>
                <Progress
                  value={progres}
                  className="w-[100%] h-2"
                  getValueLabel={(value, max) => {
                    return `${value}/${max}`;
                  }}
                />
              </TooltipTrigger>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div className="flex flex-col">
          <div className={"flex"}>
            <div className={null}>
              <Badge>{ticket.config!.plan}</Badge>
              &nbsp;
              <Badge variant="outline">
                {i18n.t("product.common.expiration_date")}&nbsp;
                {Time.FormatDate(ticket.expire_time)}
              </Badge>
              &nbsp;
              {daysLeft < 0 ? (
                <Badge variant="destructive">
                  {i18n.t("product.common.expired")}
                </Badge>
              ) : (
                <Badge variant="outline">
                  {i18n.t("product.common.remaining_days", {
                    days: daysLeft,
                  })}
                </Badge>
              )}
            </div>

            <div className={"grow"}></div>

            <div className="flex flex-wrap justify-between">
              <div className="mr-2">
                {props.product.actions.renew(
                  props.product,
                  ticket,
                  props.plans
                )}
              </div>

              <div>
                {props.product.actions.addition(
                  props.product,
                  ticket,
                  onAddTicketBind,
                  ticket.binds?.length >= ticket.plan.limit.max_group ||
                    daysLeft < 0
                )}
              </div>

              {daysLeft < 0 && (
                <div className="ml-1">
                  <ConfirmDialog
                    title={i18n.t("confirm.confirm")}
                    onConfirm={onRemoveTicket}
                    exposedButton={
                      <CloseButton size="md" className={"text-red-600"} />
                    }
                  >
                    {i18n.t("confirm.sure_to_delete")}
                  </ConfirmDialog>
                </div>
              )}
            </div>
          </div>
          <div className={"mt-4"}></div>
          <Accordion
            type={"single"}
            collapsible
            className="w-full border-1 border rounded-sm"
          >
            {binds.map((bind) => (
              <AccordionItem
                key={`bind-${bind.bind_key}`}
                value={bind.bind_key}
              >
                <AccordionTrigger className="py-2 px-2">
                  <div className={"text-left"}>
                    {bind.bind_target ? (
                      <>
                        <CheckCircleIcon className={"mr-2"} color="green.500" />
                        {bind.config.bind_target_name}
                      </>
                    ) : (
                      <>
                        <WarningIcon className={"mr-2 "} color="yellow.500" />
                        {i18n.t("product.common.awaiting_binding")}
                      </>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-2">
                  <TicketBindUI
                    product={props.product}
                    ticket={ticket}
                    bind={bind}
                    // onDelete={(ticketID) => {
                    //   setBinds(binds.filter((t) => t.id != ticketID));
                    // }}
                  ></TicketBindUI>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </>
  );
}
