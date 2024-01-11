import React from "react";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
} from "@chakra-ui/react";

interface Props {
  title: string;
  children: React.ReactNode;
  actions: React.ReactNode;
  closeActions: React.ReactNode;
  exposedButton: React.ReactNode;
  // 控制dialog打开关闭
  open: boolean;
  onOpenDialog: (open: boolean) => void;
}

export default function BuyDialog(props: Props) {
  const { isOpen, onOpen, onClose } = useDisclosure({
    defaultIsOpen: props.open,
    onClose() {
      props.onOpenDialog(false);
    },
    onOpen() {
      props.onOpenDialog(true);
    },
  });

  return (
    <>
      <span onClick={onOpen}>{props.exposedButton}</span>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent className={"text-sm"}>
          <ModalHeader>{props.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>{props.children}</ModalBody>

          <ModalFooter>
            <div>{props.closeActions}</div>
            {props.actions}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
