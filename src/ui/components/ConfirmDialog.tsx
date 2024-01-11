import React from "react";

import {
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
} from "@chakra-ui/react";

import i18n from "@/lib/i18n/i18n";

interface Props {
  title: string;
  children: React.ReactNode;
  exposedButton: React.ReactNode;
  onConfirm: () => void;
}

export default function ConfirmDialog(props: Props) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <span onClick={onOpen}>{props.exposedButton}</span>
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent className={"text-sm"}>
          <ModalHeader>{props.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <div>{props.children}</div>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              onClick={() => {
                props.onConfirm();
                onClose();
              }}
            >
              {i18n.t("confirm.confirm")}
            </Button>
            &nbsp;
            <Button onClick={onClose}>{i18n.t("confirm.close")}</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
