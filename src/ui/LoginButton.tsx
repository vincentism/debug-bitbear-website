"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AiOutlineDashboard,
  AiOutlineUser,
  AiOutlineLogout,
} from "react-icons/ai";
import Link from "next/link";
import i18n from "@/src/lib/i18n/i18n";
import { supabase, onLogout, getSession } from "@/src/ui/utils/supabase";
import { Button } from "./components/ui/button";

export default function LoginButton() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
    <>
      <div
        className={
          "md:border md:border-r-0 md:border-t-0 md:border-b-0 md:border-l-slate-200 md:h-8"
        }
      ></div>
      {isAuthenticated ? (
        <>
          <Link
            prefetch={true}
            href={"/dashboard"}
            className="rounded-lg text-base font-medium text-neutral-600 outline-none ring-zinc-500 hover:text-neutral-500 focus-visible:ring dark:text-neutral-400 dark:ring-zinc-200 dark:hover:text-neutral-500 dark:focus:outline-none md:py-3 md:text-sm 2xl:text-base"
          >
            <AiOutlineDashboard className="mr-1 mb-1 inline" />
            {i18n.t("navbar.dashboard")}
          </Link>
          <Link
            href={"#"}
            onClick={() => logout()}
            className={
              "rounded-lg text-base font-medium text-neutral-600 outline-none ring-zinc-500 hover:text-neutral-500 focus-visible:ring dark:text-neutral-400 dark:ring-zinc-200 dark:hover:text-neutral-500 dark:focus:outline-none md:py-3 md:text-sm 2xl:text-base"
            }
          >
            <AiOutlineLogout />
          </Link>
        </>
      ) : (
        <>
          <Link
            prefetch={true}
            href={"/login"}
            className={
              "rounded-lg text-base font-medium text-neutral-600 outline-none ring-zinc-500 hover:text-neutral-500 focus-visible:ring dark:text-neutral-400 dark:ring-zinc-200 dark:hover:text-neutral-500 dark:focus:outline-none md:py-3 md:text-sm 2xl:text-base"
            }
          >
            <AiOutlineUser className="mr-1 inline" />
            {isClient ? i18n.t("session.login") : "Login"}
          </Link>
        </>
      )}
    </>
  );
}
