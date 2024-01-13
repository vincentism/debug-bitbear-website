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
  kind: "usdt" | "usdc";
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
  {
    id: "usdt-oktc",
    kind: "usdt",
    name: "OKTC / Ethereum",
    address: "0x9bf23a2c970f0b72841681684bf066f76694867b",
  },
  // usdc
  {
    id: "usdc-tron",
    kind: "usdc",
    name: "Tron(TRC20)",
    address: "TXUZGeGWXfT2AEMrawvUXmGTVaw5GtwR2E",
  },
  {
    id: "usdc-oktc",
    kind: "usdc",
    name: "OKTC / Ethereum",
    address: "0x9bf23a2c970f0b72841681684bf066f76694867b",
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
            <Radio value="usdt">USDT</Radio>
            <Radio value="usdc">USDC</Radio>
          </Stack>
        </RadioGroup>
      </div>

      <Box position="relative" className={"mb-4 mt-4"}>
        <Divider />
        <AbsoluteCenter px="4">
          <Badge>step 2 / Network</Badge>
        </AbsoluteCenter>
      </Box>

      <div className="mt-3">
        <RadioGroup
          name={"network"}
          className="flex flex-col"
          defaultValue={currentDigitalCurrencys[0].address}
          onChange={(v) => {
            setCurrentAddress(v);
          }}
        >
          <Stack direction="column">
            {currentDigitalCurrencys.map((item, i) => {
              return (
                <Radio
                  key={`${item.id}`}
                  value={item.address}
                  isChecked={i === 0}
                >
                  <>{item.name}</>
                </Radio>
              );
            })}
          </Stack>
        </RadioGroup>
      </div>

      <Box position="relative" className={"mb-4 mt-4"}>
        <Divider />
        <AbsoluteCenter px="4">
          <Badge>step 3 / Address</Badge>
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
          <Badge>step 4 / Completed</Badge>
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
