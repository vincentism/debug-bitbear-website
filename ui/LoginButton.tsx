"use client";

import { useEffect, useState } from "react";
import { Button, IconButton } from "@chakra-ui/react";
import {
  AiFillDashboard,
  AiOutlineUser,
  AiOutlineLogout,
} from "react-icons/ai";
import Link from "next/link";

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
        <Link href={"/login"}>
          <Button
            leftIcon={<AiOutlineUser />}
            colorScheme="blue"
            aria-label={"Login"}
          >
            sdaf
          </Button>
        </Link>
      )}
    </div>
  );
}
