// 语言支持的文档
// https://cloud.tencent.com/document/api/551/15619
import {
  Badge,
  Button,
  Divider,
  FormControl,
  Select,
  Switch,
  Tooltip,
  FormLabel,
  IconButton,
  CloseButton,
} from "@chakra-ui/react";
import { AiOutlineDelete } from "react-icons/ai";

import i18n from "@/lib/i18n/i18n";
import { Time } from "@/src/ui/utils/time";
import React, { useEffect, useRef, useState } from "react";
import { useAxios } from "@/src/ui/utils/useAxios";
import { useNotice } from "@/src/state/notice";
import { LangTarget, Product, Ticket } from "@/src/ui/components/product/types";
import ConfirmDialog from "@/src/ui/components/ConfirmDialog";

const langSet: {
  [key: string]: string[];
} = {
  "-": ["-"],
  zh: [
    "-",
    "en",
    "ja",
    "ko",
    "fr",
    "es",
    "it",
    "de",
    "tr",
    "tl",
    "ru",
    "pt",
    "vi",
    "id",
    "th",
    "ms",
  ],
  "zh-TW": [
    "-",
    "en",
    "ja",
    "ko",
    "fr",
    "es",
    "it",
    "de",
    "tr",
    "tl",
    "ru",
    "pt",
    "vi",
    "id",
    "th",
    "ms",
  ],
  en: [
    "-",
    "zh",
    "zh-TW",
    "ja",
    "ko",
    "fr",
    "es",
    "it",
    "de",
    "tr",
    "tl",
    "ru",
    "pt",
    "vi",
    "id",
    "th",
    "ms",
  ],
  tl: [
    "-",
    "en",
    "zh",
    "zh-TW",
    "ja",
    "ko",
    "fr",
    "es",
    "it",
    "de",
    "tr",
    "ru",
    "pt",
    "vi",
    "id",
    "th",
    "ms",
  ],
  ja: ["-", "zh", "zh-TW", "en", "ko", "tl"],
  ko: ["-", "zh", "zh-TW", "en", "ja", "tl"],
  fr: ["-", "zh", "zh-TW", "en", "es", "it", "de", "tr", "tl", "ru", "pt"],
  es: ["-", "zh", "zh-TW", "en", "fr", "de", "tr", "tl", "ru", "pt"],
  it: ["-", "zh", "zh-TW", "en", "fr", "es", "de", "tr", "tl", "ru", "pt"],
  de: ["-", "zh", "zh-TW", "en", "fr", "es", "it", "tr", "tl", "ru", "pt"],
  tr: ["-", "zh", "zh-TW", "en", "fr", "es", "it", "de", "ru", "pt", "tl"],
  ru: ["-", "zh", "zh-TW", "en", "fr", "es", "it", "de", "tr", "pt", "tl"],
  pt: ["-", "zh", "zh-TW", "en", "fr", "es", "it", "de", "tr", "ru", "tl"],
  vi: ["-", "zh", "zh-TW", "en", "tl"],
  id: ["-", "zh", "zh-TW", "en", "tl"],
  th: ["-", "zh", "zh-TW", "en", "tl"],
  ms: ["-", "zh", "zh-TW", "en", "tl"],
  ar: ["-", "zh", "zh-TW", "en", "tl"],
  hi: ["-", "en", "tl"],
};
const langSetKeys = Object.keys(langSet);

interface Props {
  product: Product;
  ticket: Ticket;
  onDelete: (ticketID: number) => void;
}

export function TicketSetting(props: Props) {
  const ticket = props.ticket;
  const axios = useAxios();
  const { sendNotice } = useNotice();

  const daysLeft = Time.GetDaysLeft(ticket.expire_time);

  const [enabled, setEnabled] = useState<boolean>(
    ticket.config?.enabled || false
  );

  const [langCondition1, setLangCondition1] = useState<LangTarget>(
    ticket.config?.targets?.[0] || { source: "en", target: "zh" }
  );
  const [langCondition2, setLangCondition2] = useState<LangTarget>(
    ticket.config?.targets?.[1] || { source: "zh", target: "en" }
  );

  const firstRender = useRef(true);

  const onSubmit = () => {
    console.debug("onSubmit", enabled, langCondition1, langCondition2);
    // 提交到api
    const body = {
      id: ticket.id,
      goods_schema: ticket.goods_schema,
      config: {
        enabled: enabled,
        targets: [langCondition1, langCondition2],
      },
    };
    axios().then(function (ax) {
      ax.patch(`/api/trade/ticket`, body).then((res) => {
        console.debug("onSubmit response ", res);
        sendNotice({
          status: "success",
          title: i18n.t("notice.successful"),
        });
      });
    });
    return;
  };

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (langSet[langCondition1.source].indexOf(langCondition1.target) === -1) {
      setLangCondition1({ ...langCondition1, target: "-" });
    }
    if (langSet[langCondition2.source].indexOf(langCondition2.target) === -1) {
      setLangCondition2({ ...langCondition2, target: "-" });
    }
    onSubmit();
  }, [enabled, langCondition1, langCondition2]);

  const onRemoveTicket = () => {
    axios().then(function (ax) {
      ax.delete(`/api/trade/tickets/${ticket.id}/remove`).then((res) => {
        console.debug("removeTicket response ", res);
        sendNotice({
          status: "success",
          title: i18n.t("notice.successful"),
        });
        props.onDelete(ticket.id);
      });
    });
  };

  const selectLangConditionUI = (
    index: number,
    langConditionN: LangTarget,
    setLangConditionN: (target: LangTarget) => void
  ) => {
    return (
      <div className={"flex md:flex-row flex-col md:items-center"}>
        <FormControl>
          <FormLabel>
            {index}. {i18n.t("product.bot.translate.explanation.if")}
          </FormLabel>
          <Select
            variant="outline"
            size="sm"
            className={"md:w-1/4 ml-2 mr-2"}
            value={langConditionN.source}
            onChange={(e) => {
              e.target.value &&
                setLangConditionN({
                  ...langConditionN,
                  source: e.target.value.toString(),
                });
            }}
          >
            {langSetKeys.map((lang) => (
              <option key={"lang-key-" + lang} value={lang}>
                {i18n.t(`product.bot.translate.lang.${lang}`)}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>
            {i18n.t("product.bot.translate.explanation.then_translate_to")}
          </FormLabel>
          <Select
            variant="outline"
            size="sm"
            className={"w-1/1 md:w-1/4 ml-2 mr-2 inline"}
            value={langConditionN.target}
            onChange={(e) => {
              e.target.value &&
                setLangConditionN({
                  ...langConditionN,
                  target: e.target.value.toString(),
                });
            }}
          >
            {langSet[langConditionN.source].map((lang) => (
              <option key={"lang-cd-" + lang} value={lang}>
                {i18n.t(`product.bot.translate.lang.${lang}`)}
              </option>
            ))}
          </Select>
        </FormControl>
      </div>
    );
  };

  return (
    <>
      <div
        className={"ml-4 mr-4 mt-2 p-3 border-2 rounded border-200 bg-slate-50"}
      >
        <div className="flex flex-col">
          <div className="">
            <div className={"flex"}>
              <div>
                <Switch
                  isDisabled={daysLeft < 0}
                  isChecked={enabled}
                  onChange={(e) => {
                    setEnabled(e.target.checked);
                  }}
                />
                <Badge>{props.product.plans[ticket.config!.plan].name}</Badge>
                &nbsp;
                <Badge>
                  {i18n.t("product.common.expiration_date")}&nbsp;
                  {Time.FormatDate(ticket.expire_time)}
                </Badge>
                &nbsp;
                {daysLeft < 0 ? (
                  <Badge colorScheme="red" variant="solid">
                    {i18n.t("product.common.expired")}
                  </Badge>
                ) : (
                  <Badge colorScheme="green" variant="solid">
                    {i18n.t("product.common.remaining_days", {
                      days: daysLeft,
                    })}
                  </Badge>
                )}
              </div>
              <div className={"grow"}></div>
              <div>
                {daysLeft < 0 && (
                  <ConfirmDialog
                    title={i18n.t("confirm.confirm")}
                    onConfirm={onRemoveTicket}
                    exposedButton={<CloseButton size="md" />}
                  >
                    {i18n.t("confirm.sure_to_delete")}
                  </ConfirmDialog>
                )}
              </div>
            </div>
            <div className={"mt-4"}></div>
            {selectLangConditionUI(1, langCondition1, setLangCondition1)}
            <div className={"mt-4"}></div>
            {selectLangConditionUI(2, langCondition2, setLangCondition2)}
          </div>
          <Divider className={"mt-4 mb-4"} />
          <div className="flex justify-between">
            <div>{props.product.actions.bind!(props.product, ticket)}</div>
            <div>{props.product.actions.renew(props.product, ticket)}</div>
          </div>
        </div>
      </div>
    </>
  );
}
