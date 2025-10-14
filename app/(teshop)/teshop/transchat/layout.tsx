"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Users, Package, HelpCircle, Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const hash = typeof window !== "undefined" ? window.location.hash : "";

  useEffect(() => {
    router.replace(`/teshop/transchat/groups${hash}`);
  }, [router, hash]);

  const pathname = usePathname();

  const navItems = [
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
  ];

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
