"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, Package, HelpCircle, Languages } from "lucide-react";

const navItems = [
  { href: "/teshop/transchat/translate", label: "翻译", icon: Languages },
  { href: "/teshop/transchat/groups", label: "群聊", icon: Users },
  { href: "/teshop/transchat/tickets", label: "套餐", icon: Package },
  { href: "/teshop/transchat/help", label: "帮助", icon: HelpCircle },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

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
