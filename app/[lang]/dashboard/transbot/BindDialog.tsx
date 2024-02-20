import React, { useState } from "react";
import {
  Badge,
  Button,
  ButtonGroup,
  IconButton,
  Tooltip,
} from "@chakra-ui/react";
import { useCopyToClipboard } from "react-use";
import { AiOutlineDisconnect } from "react-icons/ai";

import i18n from "@/lib/i18n/i18n";
import SettingDialog from "@/src/ui/components/SettingDialog";
import { Trans, useTranslation } from "react-i18next";
import { useNotice } from "@/src/state/notice";
import { TicketBind } from "@/src/ui/components/product/types";
import ConfirmDialog from "@/src/ui/components/ConfirmDialog";
import { useAxios } from "@/src/ui/utils/useAxios";

interface Props {
  bind: TicketBind;
  title: string;
}

export default function BindDialog(props: Props) {
  const { bind } = props;
  const { t } = useTranslation();
  const [state, copyToClipboard] = useCopyToClipboard();
  const { sendNotice } = useNotice();
  const axios = useAxios();

  // 提交到后端
  // const submit = (payment: string) => {};

  const bindCommand = `/bind@TransChat_bot ${bind.bind_key}`;

  const onUnbindTicket = (bind: TicketBind) => {
    axios().then(function (ax) {
      ax.post(
        `/api/trade/tickets/${bind.ticket_id}/unbind/${bind.bind_key}`
      ).then((res) => {
        console.debug("removeTicket response ", res);
        sendNotice({
          status: "success",
          title: i18n.t("notice.successful"),
        });
        window.location.reload();
      });
    });
  };

  const step = function ({
    stepNum,
    desc,
    children,
  }: {
    stepNum: number;
    desc: React.ReactNode;
    children: React.ReactNode;
  }) {
    return (
      <>
        <div className={"mt-4"}>
          <Badge color="success" size="medium" className={"mr-2"}>
            {stepNum}
          </Badge>
          <h3 className={"inline"}>{desc}</h3>
          <div>{children}</div>
        </div>
      </>
    );
  };

  return (
    <SettingDialog
      title={props.title}
      actions={
        <></>
        // <Button appearance="primary">{i18n.t("product.common.close")}</Button>
      }
      exposedButton={
        <>
          <Button
            isDisabled={bind.bind_target !== null}
            variant="outline"
            size={"sm"}
            leftIcon={
              <img
                src={"/logos/telegram.svg"}
                width={"20"}
                alt={"telegram"}
                className={"inline-block mr-2"}
              />
            }
          >
            {bind.bind_target === null
              ? i18n.t("product.bot.translate.explanation.bind_target")
              : i18n.t("product.bot.translate.explanation.bound_target", {
                  target: bind.config?.bind_target_name,
                })}
          </Button>{" "}
          {bind.bind_target?.length > 0 && (
            <span onClick={(e) => e.stopPropagation()}>
              <ConfirmDialog
                title={i18n.t("confirm.confirm")}
                onConfirm={() => onUnbindTicket(bind)}
                exposedButton={
                  <Tooltip
                    label={i18n.t("confirm.unbind")}
                    hasArrow
                    placement="top"
                  >
                    <IconButton
                      variant="outline"
                      size={"sm"}
                      icon={<AiOutlineDisconnect />}
                      aria-label={""}
                    ></IconButton>
                  </Tooltip>
                }
              >
                {i18n.t("confirm.sure_to_unbind")}
              </ConfirmDialog>
            </span>
          )}
        </>
      }
    >
      <div>
        {step({
          stepNum: 1,
          desc: (
            <Trans
              i18nKey={"product.bot.translate.explanation.bind_step_1"}
              link={"@TransChat_Bot"}
            >
              添加机器人
              <a
                href={"https://t.me/TransChat_bot"}
                className={"mr-2 ml-2 text-blue-600"}
                target={"_blank"}
              >
                @TransChat_Bot
              </a>
            </Trans>
          ),
          children: <></>,
        })}
        <hr className="mt-4" />
        {step({
          stepNum: 2,
          desc: (
            <span>
              {t("product.bot.translate.explanation.bind_step_2")}
              <br />
              <div
                className={
                  "mr-1 ml-6 mt-2 break-all text-xs border-solid border border-blue-600 rounded-md p-1 bg-blue-100 text-blue-600"
                }
                onClick={() => {
                  copyToClipboard(bindCommand);
                  sendNotice({
                    title: t("notice.copied_to_clipboard"),
                    status: "success",
                  });
                }}
              >
                {bindCommand}
              </div>
              <div className={"ml-6 mt-2 text-gray-400 text-xs"}>
                * {t("product.bot.translate.explanation.bind_notice_copy")}
              </div>
            </span>
          ),
          children: <></>,
        })}
        {step({
          stepNum: 3,
          desc: t("product.bot.translate.explanation.bind_step_3"),
          children: <></>,
        })}
      </div>
    </SettingDialog>
  );
}
