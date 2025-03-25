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

type Knowledge = {
  id: number;
  title: string;
  description: string;
  type: "text" | "pdf" | "word" | "rss" | "markdown";
};

type AddOrUpdateKnowledgeProps = {
  knowledge?: Knowledge;
};

export function AddOrUpdateKnowledge(props: AddOrUpdateKnowledgeProps) {
  const isUpdate = !!props.knowledge;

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
                  id="title"
                  className="col-span-4"
                  placeholder="知识库简述"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Textarea
                  id="description"
                  className="col-span-4"
                  placeholder="知识库文本内容"
                  rows={10}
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
