import { useState } from "react";

import {
  Plan,
  Product,
  Ticket,
  TicketBind,
} from "@/src/ui/components/product/types";
import { TicketBindUI } from "./TicketBind";
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Badge,
  Box,
  CloseButton,
  Divider,
  Progress,
  Tooltip,
} from "@chakra-ui/react";
import { CheckCircleIcon, WarningIcon } from "@chakra-ui/icons";

import { Time } from "@/src/ui/utils/time";
import i18n from "@/lib/i18n/i18n";
import ConfirmDialog from "@/src/ui/components/ConfirmDialog";
import { useAxios } from "@/src/ui/utils/useAxios";
import { useNotice } from "@/src/state/notice";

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

  return (
    <>
      <div
        className={"ml-4 mr-4 mt-2 p-3 border-2 rounded border-200 bg-slate-50"}
      >
        <div className={"mb-2"}>
          <Tooltip label={i18n.t("product.common.remaining_quota")}>
            <Progress
              hasStripe
              value={ticket.used.used}
              size="xs"
              max={ticket.plan.limit.monthly_max_unicode}
              colorScheme="pink"
            />
          </Tooltip>
        </div>
        <div className="flex flex-col">
          <div className="">
            <div className={"flex"}>
              <div className={null}>
                <Badge colorScheme="green" variant="solid">
                  {ticket.config!.plan}
                  {/* {props.product.plans[ticket.config!.plan].name} */}
                </Badge>
                &nbsp;
                <Badge>
                  {i18n.t("product.common.expiration_date")}&nbsp;
                  {Time.FormatDate(ticket.expire_time)}
                </Badge>
                &nbsp;
                {daysLeft < 0 ? (
                  <Badge colorScheme="red">
                    {i18n.t("product.common.expired")}
                  </Badge>
                ) : (
                  <Badge>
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
            <Accordion allowToggle>
              {binds.map((bind) => (
                <>
                  <AccordionItem className={"border-1 border"}>
                    <h2>
                      <AccordionButton
                        _expanded={{
                          fontWeight: "bold",
                        }}
                      >
                        <Box as="span" flex="1" textAlign="left">
                          {bind.bind_target ? (
                            <>
                              <CheckCircleIcon
                                className={"mr-2"}
                                color="green.500"
                              />
                              {bind.config.bind_target_name}
                            </>
                          ) : (
                            <>
                              <WarningIcon
                                className={"mr-2 "}
                                color="yellow.500"
                              />
                              {i18n.t("product.common.awaiting_binding")}
                            </>
                          )}
                        </Box>
                        <AccordionIcon />
                      </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                      <TicketBindUI
                        product={props.product}
                        ticket={ticket}
                        bind={bind}
                        // onDelete={(ticketID) => {
                        //   setBinds(binds.filter((t) => t.id != ticketID));
                        // }}
                      ></TicketBindUI>
                    </AccordionPanel>
                  </AccordionItem>
                </>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
}
