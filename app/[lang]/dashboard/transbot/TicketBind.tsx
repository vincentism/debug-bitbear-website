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
import { useRequest } from "ahooks";

import i18n from "@/lib/i18n/i18n";
import { Time } from "@/src/ui/utils/time";
import React, { useEffect, useRef, useState } from "react";
import { useAxios } from "@/src/ui/utils/useAxios";
import { useNotice } from "@/src/state/notice";
import {
  LangTarget,
  Product,
  Ticket,
  TicketBind,
} from "@/src/ui/components/product/types";
import ConfirmDialog from "@/src/ui/components/ConfirmDialog";
import { Label } from "@/src/ui/components/ui/label";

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
  bind: TicketBind;
  // onDelete: (ticketID: number) => void;
}

export function TicketBindUI(props: Props) {
  const ticket = props.ticket;
  const bind = props.bind;
  const axios = useAxios();
  const { sendNotice } = useNotice();

  const daysLeft = Time.GetDaysLeft(ticket.expire_time);

  const [enabled, setEnabled] = useState<boolean>(
    bind.config?.enabled || false
  );

  const [langCondition1, setLangCondition1] = useState<LangTarget>(
    bind.config?.targets?.[0] || { source: "en", target: "zh" }
  );
  const [langCondition2, setLangCondition2] = useState<LangTarget>(
    bind.config?.targets?.[1] || { source: "zh", target: "en" }
  );

  const onSubmit = () => {
    console.debug("onSubmit", enabled, langCondition1, langCondition2);
    // 提交到api
    const body = {
      id: ticket.id,
      bind_key: bind.bind_key,
      goods_schema: ticket.goods_schema,
      config: {
        enabled: enabled,
        targets: [langCondition1, langCondition2],
      },
    };
    return axios().then(function (ax) {
      ax.patch(`/api/trade/ticket_bind`, body).then((res) => {
        console.debug("onSubmit response ", res);
        sendNotice({
          status: "success",
          title: i18n.t("notice.successful"),
        });
      });
    });
  };

  // 防抖 500毫秒内不重复提交
  const { run } = useRequest(onSubmit, {
    debounceWait: 500,
    manual: true,
  });

  const onModifyConfig = () => {
    run();
  };

  const selectLangConditionUI = (
    index: number,
    langConditionN: LangTarget,
    setLangConditionN: (target: LangTarget) => void
  ) => {
    return (
      <div className={"flex md:flex-row flex-col md:items-center"}>
        <FormControl>
          <Label>
            {index}. {i18n.t("product.bot.translate.explanation.if")}
          </Label>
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
              onModifyConfig();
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
          <Label>
            {i18n.t("product.bot.translate.explanation.then_translate_to")}
          </Label>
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
              onModifyConfig();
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
      <div className={null}>
        <div className="flex flex-col">
          <div className="">
            <div className={"flex justify-between flex-wrap"}>
              <div>
                <Switch
                  isDisabled={daysLeft < 0}
                  isChecked={enabled}
                  onChange={(e) => {
                    setEnabled(e.target.checked);
                    onModifyConfig();
                  }}
                />
              </div>

              <div className="order-last">
                <div>{props.product.actions.bind!(props.product, bind)}</div>
              </div>
            </div>
            <div className={"mt-4"}></div>
            {selectLangConditionUI(1, langCondition1, setLangCondition1)}
            <div className={"mt-4"}></div>
            {selectLangConditionUI(2, langCondition2, setLangCondition2)}
          </div>
        </div>
      </div>
    </>
  );
}
