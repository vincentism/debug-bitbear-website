import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/src/ui/components/ui/drawer";
import { Button } from "@/src/ui/components/ui/button";
import { PlusButton } from "../libraries/Button";
import { Input } from "@/src/ui/components/ui/input";
import { Textarea } from "@/src/ui/components/ui/textarea";
import { useState, useRef, useEffect } from "react";
import { useAxios, Result } from "@/src/ui/utils/useAxios";
import { useToast } from "@/src/ui/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { KnowledgeItem, KnowledgeDetail } from "./types";
import useSWR from "swr";

type AddOrUpdateKnowledgeProps = {
  knowledge?: KnowledgeItem;
  onSuccess?: (data: AddOrUpdateKnowledgeResponse) => void;
};

type AddOrUpdateKnowledgeResponse = {
  id: number;
};

export function AddOrUpdateKnowledge(props: AddOrUpdateKnowledgeProps) {
  const axios = useAxios();
  const { toast } = useToast();
  const { t } = useTranslation();

  const isUpdate = !!props.knowledge;
  const [summary, setSummary] = useState(props.knowledge?.summary || "");
  const [description, setDescription] = useState("");

  const knowledgeDetailKey = props.knowledge
    ? `/api/rag/${props.knowledge.id}/detail`
    : null;
  useSWR(knowledgeDetailKey, (url) => {
    return axios()
      .then((ax) => ax.get<KnowledgeDetail>(url).then((res) => res.data))
      .then((res) => {
        setSummary(res.summary);
        setDescription(res.params.content);
      });
  });

  const cancelRef = useRef<HTMLButtonElement>(null);

  const handleSubmit = () => {
    axios()
      .then((ax) =>
        ax.post<AddOrUpdateKnowledgeResponse>(`/api/rag/add_or_update`, {
          id: props.knowledge?.id,
          source_type: "text",
          summary: summary,
          content: description,
        })
      )
      .then((res) => {
        if (cancelRef.current) {
          cancelRef.current.click();
        }
        toast({
          description: t("yourcopilot.add_or_update_success"),
          variant: "success",
        });
        setSummary("");
        setDescription("");
        props.onSuccess?.(res.data); // 调用新增成功的函数
        return res.data;
      });
  };

  return (
    <Drawer>
      <DrawerTrigger>
        <PlusButton />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{isUpdate ? "Update" : "Add"} Knowledge</DrawerTitle>
          <DrawerDescription>
            <div className="grid gap-4 py-2">
              <div className="grid grid-cols-4 items-center gap-4">
                <Input
                  id="summary"
                  className="col-span-4"
                  placeholder="标题（仅展示，不影响问答结果）"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Textarea
                  id="description"
                  className="col-span-4"
                  placeholder="知识库内容"
                  rows={10}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <div className="flex justify-between space-x-2">
            <DrawerClose asChild>
              <Button variant="outline" ref={cancelRef}>
                取消
              </Button>
            </DrawerClose>
            <Button onClick={handleSubmit}>提交</Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
