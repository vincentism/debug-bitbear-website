import { useState } from "react";

import { Product, Ticket, TicketBind } from "@/src/ui/components/product/types";
import { TicketBindUI } from "./TicketBind";

interface Props {
  product: Product;
  ticket: Ticket;
  onDelete: (ticketID: number) => void;
}

export function TicketSetting(props: Props) {
  const ticket = props.ticket;
  const [binds, setBinds] = useState<TicketBind[]>(ticket.binds);

  return (
    <>
      {binds.map((bind) => (
        <>
          <TicketBindUI
            product={props.product}
            ticket={ticket}
            bind={bind}
            onDelete={(ticketID) => {
              setBinds(binds.filter((t) => t.id != ticketID));
            }}
          ></TicketBindUI>
        </>
      ))}
    </>
  );
}
