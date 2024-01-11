import { Session, createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ewgollkamfyyedaonmwp.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3Z29sbGthbWZ5eWVkYW9ubXdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE2ODM3MTE0MzYsImV4cCI6MTk5OTI4NzQzNn0.twuKH0gut2GDf17EfRerTC8OYj7gcduKFLSHfOwVX78";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const onLogout = function () {
  return supabase.auth.signOut();
};

export const getSession = function (): Promise<Session> {
  return supabase.auth.getSession().then((res) => {
    if (res.data.session) {
      return Promise.resolve(res.data.session);
    }
    return Promise.reject("No session");
  });
};

export const useSession = async function () {
  var accessToken: string | null = null;
  getSession().then((res) => {
    if (res) {
      accessToken = res.access_token;
    }
  });
  return {
    accessToken,
  };
};
