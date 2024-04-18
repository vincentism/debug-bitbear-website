import { Stack, useId } from "@chakra-ui/react";

import { Product } from "../product/types";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

interface Props {
  defaultOption: string;
  onChange: (value: string) => void;
  product: Product;
}

export default function PeriodGroup(props: Props) {
  const key = useId("bot-period");

  return (
    <>
      <RadioGroup
        key={key}
        defaultValue={props.defaultOption}
        onValueChange={props.onChange}
        className={`flex w-full ${"grid-cols-" + props.product.periods.length}`}
      >
        {props.product.periods.map((period) => (
          <div
            key={`period-${period.key}`}
            className="inline-flex items-center space-x-1 pr-2"
          >
            <RadioGroupItem value={period.key} id={period.key} />
            <Label htmlFor={period.key}>{period.display}</Label>
            {period.discount ? period.discount : null}
          </div>
        ))}
      </RadioGroup>
    </>
  );
}
