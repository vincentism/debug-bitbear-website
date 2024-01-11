import { useToast } from "@chakra-ui/react";

export type NoticeProps = {
  title: string;
  desc?: string;
  status?: "success" | "error" | "warning" | "info" | "loading";
};

export function useNotice() {
  const toast = useToast();

  return {
    sendNotice: (notice: NoticeProps) =>
      toast({
        position: "top",
        title: notice.title,
        description: notice.desc || "",
        status: notice.status || "info",
        duration: 5000,
        isClosable: true,
      }),
  };
}
