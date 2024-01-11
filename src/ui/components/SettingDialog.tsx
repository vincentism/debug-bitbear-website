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
  children: React.ReactNode;
  actions: React.ReactNode;
  exposedButton: React.ReactNode;
  title: string;
}

export default function SettingDialog(props: Props) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <span onClick={onOpen}>{props.exposedButton}</span>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent className={"text-sm"}>
          <ModalHeader>{props.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>{props.children}</ModalBody>

          <ModalFooter>{props.actions}</ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
