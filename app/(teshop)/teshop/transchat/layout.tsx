"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Users, Package, HelpCircle, Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect, useMemo } from "react";

const LAST_TAB_STORAGE_KEY = "transchat:lastTab";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  const navItems = useMemo(
    () => [
      {
        href: "/teshop/transchat/translate",
        label: t("transchat.menu.translate"),
        icon: Languages,
      },
      {
        href: "/teshop/transchat/groups",
        label: t("transchat.menu.groups"),
        icon: Users,
      },
      {
        href: "/teshop/transchat/tickets",
        label: t("transchat.menu.plans"),
        icon: Package,
      },
      {
        href: "/teshop/transchat/help",
        label: t("transchat.menu.help"),
        icon: HelpCircle,
      },
    ],
    [t],
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const isRootPath =
      pathname === "/teshop/transchat" || pathname === "/teshop/transchat/";
    if (!isRootPath) {
      return;
    }

    const storedPath =
      window.localStorage.getItem(LAST_TAB_STORAGE_KEY) ?? "";
    const currentHash = window.location.hash ?? "";
    const fallbackPath = `/teshop/transchat/groups${currentHash}`;
    const targetPath = storedPath || fallbackPath;

    const currentFullPath = `${window.location.pathname}${window.location.hash ?? ""}`;
    if (targetPath && targetPath !== currentFullPath) {
      router.replace(targetPath);
    }
  }, [pathname, router]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const navPaths = navItems.map((item) => item.href);

    const persistCurrentTab = () => {
      const fullPath = `${window.location.pathname}${window.location.hash ?? ""}`;
      if (navPaths.some((navPath) => fullPath.startsWith(navPath))) {
        window.localStorage.setItem(LAST_TAB_STORAGE_KEY, fullPath);
      }
    };

    persistCurrentTab();
    window.addEventListener("hashchange", persistCurrentTab);

    return () => {
      window.removeEventListener("hashchange", persistCurrentTab);
    };
  }, [navItems, pathname]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <main className="pb-16">{children}</main>
      <footer className="fixed bottom-0 left-0 w-full bg-black text-white px-4 py-2 shadow-lg">
        <nav className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                prefetch={true}
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center p-2 px-6 rounded-lg transition-colors duration-200 ${
                  pathname.includes(item.href)
                    ? "bg-gray-800 text-blue-400"
                    : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                }`}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
