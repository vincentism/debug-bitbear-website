// import React, { useState } from "react";
// import { AiFillExclamationCircle } from "react-icons/ai";

// import { useCopyToClipboard } from "react-use";
// import i18n from "@/lib/i18n/i18n";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "../ui/card";
// import { Badge } from "../ui/badge";
// import usdt from "/node_modules/cryptocurrency-icons/32/icon/usdt.png";
// import { toast } from "../ui/use-toast";

// interface DigitalCurrency {
//   id: string;
//   kind: "usdt";
//   name: string;
//   address: string;
// }

// const digitalCurrencys: DigitalCurrency[] = [
//   {
//     id: "usdt-tron",
//     kind: "usdt",
//     name: "Tron(TRC20)",
//     address: "TXUZGeGWXfT2AEMrawvUXmGTVaw5GtwR2E",
//   },
// ];

// interface Props {}

// export default function DigitalCurrencyPane(props: Props) {
//   const defaultDigitalCurrency = "usdt";
//   const [state, copyToClipboard] = useCopyToClipboard();
//   const [currentDigitalCurrency, setCurrentDigitalCurrency] = useState(
//     defaultDigitalCurrency
//   );

//   const [currentDigitalCurrencys, setCurrentDigitalCurrencys] = useState(
//     digitalCurrencys.filter((item) => item.kind === defaultDigitalCurrency)
//   );
//   const [currentAddress, setCurrentAddress] = useState(
//     currentDigitalCurrencys[0].address
//   );

//   return (
//     <>
//       <Card>
//         <CardHeader>
//           <CardTitle>
//             USDT
//             <img
//               src={usdt.src}
//               width={"20"}
//               alt={"usdt"}
//               className={"inline ml-1 mb-1"}
//             />
//           </CardTitle>
//           <CardDescription>TRC20</CardDescription>
//         </CardHeader>
//         <CardContent className="grid gap-4">
//           <div>
//             <div className="mb-4 grid grid-cols-[20px_1fr] items-start pb-4 last:mb-0 last:pb-0">
//               <span className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
//               <div className="space-y-1">
//                 <p className="text-sm font-medium leading-none">
//                   Address (click to copy)
//                 </p>
//                 <p className="text-sm text-muted-foreground">
//                   <Badge
//                     className="!normal-case mt-2"
//                     variant="outline"
//                     onClick={() => {
//                       copyToClipboard(currentAddress);
//                       toast({
//                         title: i18n.t("notice.copied_to_clipboard"),
//                         variant: "success",
//                       });
//                     }}
//                   >
//                     {currentAddress}
//                   </Badge>
//                 </p>
//               </div>
//             </div>
//             <div className="mb-4 grid grid-cols-[20px_1fr] items-start pb-4 last:mb-0 last:pb-0">
//               <span className="flex h-2 w-2 translate-y-1 rounded-full bg-sky-500" />
//               <div className="space-y-1">
//                 <p className="text-sm font-medium leading-none">Completed</p>
//                 <p className="text-sm text-muted-foreground">
//                   <div className="p-2	border-blue-200 text-xs">
//                     <AiFillExclamationCircle
//                       className="inline mr-1 text-red-500"
//                       size={18}
//                     />
//                     {i18n.t("payment.digital_completed")}
//                   </div>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </>
//   );
// }
