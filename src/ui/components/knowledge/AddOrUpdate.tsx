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
import { useState } from "react";

type Knowledge = {
  id: number;
  summary: string;
  description: string;
  type: "text" | "notion" | "pdf" | "rss";
};

type AddOrUpdateKnowledgeProps = {
  knowledge?: Knowledge;
};

export function AddOrUpdateKnowledge(props: AddOrUpdateKnowledgeProps) {
  const isUpdate = !!props.knowledge;
  const [summary, setSummary] = useState(props.knowledge?.summary || "");
  const [description, setDescription] = useState(
    props.knowledge?.description || ""
  );

  return (
    <Drawer>
      <DrawerTrigger>
        <PlusButton />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{isUpdate ? "Update" : "Add"} Knowledge</DrawerTitle>
          <DrawerDescription>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Input
                  id="summary"
                  className="col-span-4"
                  placeholder="标题（不影响结果）"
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
          <Button>Submit</Button>
          <DrawerClose>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
