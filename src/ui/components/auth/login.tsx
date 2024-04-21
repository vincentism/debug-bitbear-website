"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { Auth } from "@supabase/auth-ui-react";
import { useRouter } from "next/navigation";

import { useTitle } from "@/src/ui/utils/head";
import { supabase } from "@/src/ui/utils/supabase";

export default function Login() {
  const { t } = useTranslation();
  const router = useRouter();

  useTitle(t("session.login"));

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      switch (_event) {
        case "SIGNED_IN":
          router.push("/dashboard");
          break;
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className={"md:w-1/2 md:m-auto pt-8 w-full"}>
      <h1 className={"text-2xl"}>{t("session.user_login")}</h1>
      <Auth
        supabaseClient={supabase}
        appearance={{
          theme: ThemeSupa,
          className: {
            input:
              "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            button:
              "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2",
          },
        }}
        socialLayout={"vertical"}
        providers={["google", "github"]}
        redirectTo={"/dashboard"}
        localization={{
          variables: {
            sign_in: {
              email_label: "Email",
              password_label: t<string>("session.sign_in.password_label"),
              button_label: t<string>("session.sign_in.button_label"),
              email_input_placeholder: t<string>(
                "session.sign_in.email_input_placeholder"
              ),
              password_input_placeholder: t<string>(
                "session.sign_in.password_input_placeholder"
              ),
              loading_button_label: t<string>(
                "session.sign_in.loading_button_label"
              ),
              social_provider_text: t<string>(
                "session.sign_in.social_provider_text"
              ),
              link_text: t<string>("session.sign_in.link_text"),
            },
            sign_up: {
              email_label: t<string>("session.sign_up.email_label"),
              password_label: t<string>("session.sign_up.password_label"),
              email_input_placeholder: t<string>(
                "session.sign_up.email_input_placeholder"
              ),
              password_input_placeholder: t<string>(
                "session.sign_up.password_input_placeholder"
              ),
              button_label: t<string>("session.sign_up.button_label"),
              loading_button_label: t<string>(
                "session.sign_up.loading_button_label"
              ),
              social_provider_text: t<string>(
                "session.sign_up.social_provider_text"
              ),
              link_text: t<string>("session.sign_up.link_text"),
              confirmation_text: t<string>("session.sign_up.confirmation_text"),
            },
            forgotten_password: {
              link_text: t<string>("session.forgotten_password.link_text"),
            },
          },
        }}
      />
    </div>
  );
}
