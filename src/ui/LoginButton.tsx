"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AiFillDashboard,
  AiOutlineUser,
  AiOutlineLogout,
} from "react-icons/ai";
import Link from "next/link";
import i18n from "@/lib/i18n/i18n";
import { supabase, onLogout, getSession } from "@/src/ui/utils/supabase";
import { Button } from "./components/ui/button";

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
              className={"text-blue font-bold !mr-4 rounded-[20px]"}
              variant="secondary"
            >
              <AiFillDashboard size={16} className="mr-1" />
              {i18n.t("navbar.dashboard")}
            </Button>
          </Link>
          <Button
            variant={"ghost"}
            onClick={() => logout()}
            className={"text-white rounded-[20px] "}
          >
            <AiOutlineLogout />
          </Button>
        </>
      ) : (
        <>
          <Link href={"/login"}>
            <Button
              variant="ghost"
              aria-label={"Login"}
              className="text-white rounded-[20px] "
            >
              <AiOutlineUser />
              {i18n.t("session.login")}
            </Button>
          </Link>
        </>
      )}
    </div>
  );
}
