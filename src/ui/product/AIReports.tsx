"use client";

import Chat from "@/src/ui/components/ai/reports/chat";

export default function AIReports() {
  // const form = useForm();

  // const { messages, input, handleInputChange, handleSubmit, data } = useChat({
  //   api: "/api/chat/reports",
  //   streamMode: "stream-data",
  // });

  return (
    <div className={"mt-4 md:mt-8 mx-4"}>
      <Chat />
    </div>
  );
}
