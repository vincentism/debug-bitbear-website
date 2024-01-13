import { Radio, RadioGroup, Stack, useId } from "@chakra-ui/react";

import { Product } from "../product/types";

interface Props {
  defaultOption: string;
  onChange: (value: string) => void;
  product: Product;
}

export default function PeriodGroup(props: Props) {
  const key = useId("bot");

  return (
    <RadioGroup
      aria-labelledby={key}
      defaultValue={props.defaultOption}
      onChange={props.onChange}
      // value={props.defaultOption}
    >
      <Stack direction="row">
        {props.product.periods.map((period) => (
          <Radio key={period.key} value={period.key}>
            {period.display}
            {period.discount ? period.discount : null}
          </Radio>
        ))}
      </Stack>
    </RadioGroup>
  );
}
