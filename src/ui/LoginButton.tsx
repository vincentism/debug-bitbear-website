"use client";

import { useEffect, useState } from "react";
import { Button, IconButton } from "@chakra-ui/react";
import {
  AiFillDashboard,
  AiOutlineUser,
  AiOutlineLogout,
} from "react-icons/ai";
import Link from "next/link";
import i18n from "@/lib/i18n/i18n";

export default function LoginButton() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div>
      {isAuthenticated ? (
        <>
          <Link href={"/user"}>
            <Button
              className={"!mr-4 !text-white"}
              // color={"white"}
              colorScheme="blue"
              leftIcon={<AiFillDashboard />}
            >
              Dashboard
            </Button>
          </Link>
          <IconButton
            colorScheme="yellow"
            variant="outline"
            title={"!23"}
            icon={<AiOutlineLogout />}
            aria-label={"Logout"}
          ></IconButton>
        </>
      ) : (
        <Button
          leftIcon={<AiOutlineUser />}
          colorScheme="blue"
          aria-label={"Login"}
        >
          <Link href={"/login"}>{i18n.t("session.login")}</Link>
        </Button>
      )}
    </div>
  );
}
