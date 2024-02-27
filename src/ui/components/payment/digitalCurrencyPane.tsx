import React, { useState } from "react";
import {
  Radio,
  RadioGroup,
  Divider,
  Badge,
  FormLabel,
  AbsoluteCenter,
  Box,
  Stack,
} from "@chakra-ui/react";
import { AiFillExclamationCircle } from "react-icons/ai";

import { useCopyToClipboard } from "react-use";
import i18n from "@/lib/i18n/i18n";
import { useNotice } from "../../../state/notice";

interface DigitalCurrency {
  id: string;
  kind: "usdt";
  name: string;
  address: string;
}

const digitalCurrencys: DigitalCurrency[] = [
  {
    id: "usdt-tron",
    kind: "usdt",
    name: "Tron(TRC20)",
    address: "TXUZGeGWXfT2AEMrawvUXmGTVaw5GtwR2E",
  },
];

interface Props {}

export default function DigitalCurrencyPane(props: Props) {
  const { sendNotice } = useNotice();

  const defaultDigitalCurrency = "usdt";
  const [state, copyToClipboard] = useCopyToClipboard();
  const [currentDigitalCurrency, setCurrentDigitalCurrency] = useState(
    defaultDigitalCurrency
  );

  const [currentDigitalCurrencys, setCurrentDigitalCurrencys] = useState(
    digitalCurrencys.filter((item) => item.kind === defaultDigitalCurrency)
  );
  const [currentAddress, setCurrentAddress] = useState(
    currentDigitalCurrencys[0].address
  );

  return (
    <>
      <Box position="relative" className={"mb-4 mt-4"}>
        <Divider />
        <AbsoluteCenter px="4">
          <Badge>step 1 / Digital currency</Badge>
        </AbsoluteCenter>
      </Box>
      <div>
        <RadioGroup
          defaultValue={currentDigitalCurrency}
          onChange={(v) => {
            setCurrentDigitalCurrency(v);
          }}
          name={"digitalCurrency"}
        >
          <Stack direction="column">
            <Radio value="usdt">USDT (TRC20)</Radio>
          </Stack>
        </RadioGroup>
      </div>

      <Box position="relative" className={"mb-4 mt-4"}>
        <Divider />
        <AbsoluteCenter px="4">
          <Badge>step 2 / Address</Badge>
        </AbsoluteCenter>
      </Box>

      <div className="p-2">
        <FormLabel {...props}>Click copy: </FormLabel>
        <span
          className={
            "mr-1 mt-2 break-all text-xs border-solid border border-blue-600 rounded-md p-1 bg-blue-100 text-blue-600"
          }
          onClick={() => {
            copyToClipboard(currentAddress);
            sendNotice({
              title: i18n.t("notice.copied_to_clipboard"),
              status: "success",
            });
          }}
        >
          {currentAddress}
        </span>
      </div>

      <Box position="relative" className={"mb-4 mt-4"}>
        <Divider />
        <AbsoluteCenter px="4">
          <Badge>step 3 / Completed</Badge>
        </AbsoluteCenter>
      </Box>
      <div>
        <div className="p-2	border-blue-200 text-xs">
          <AiFillExclamationCircle className="inline mr-1" size={18} />
          ❗️
          {i18n.t("payment.digital_completed")}
        </div>
      </div>
    </>
  );
}
