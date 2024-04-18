"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, IconButton } from "@chakra-ui/react";
import {
  AiFillDashboard,
  AiOutlineUser,
  AiOutlineLogout,
} from "react-icons/ai";
import Link from "next/link";
import i18n from "@/lib/i18n/i18n";
import { supabase, onLogout, getSession } from "@/src/ui/utils/supabase";

export default function LoginButton() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    getSession()
      .then((session) => {
        if (session) setIsAuthenticated(true);
      })
      .catch((error) => {
        console.info("session error: ", error);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      switch (_event) {
        case "INITIAL_SESSION":
        case "SIGNED_IN":
          if (session) {
            setIsAuthenticated(true);
          }
          break;
        case "SIGNED_OUT":
          setIsAuthenticated(false);
          router.push("/login");
          break;
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const logout = () => {
    onLogout(); // supabase.auth.signOut();
  };

  return (
    <div>
      {isAuthenticated ? (
        <>
          <Link href={"/dashboard"}>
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
            onClick={() => logout()}
            colorScheme="yellow"
            variant="outline"
            title={"Logout"}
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
