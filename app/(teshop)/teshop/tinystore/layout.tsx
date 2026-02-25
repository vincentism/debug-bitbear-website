"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HelpCircle, ShoppingCart, Sparkles } from "lucide-react";

const navItems = [
  { href: "/teshop/tinystore/buy", label: "购买", icon: ShoppingCart },
  { href: "/teshop/tinystore/share", label: "分享返利", icon: Sparkles },
  { href: "/teshop/tinystore/help", label: "帮助", icon: HelpCircle },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <div className="min-h-dvh bg-gray-900">
        <main className="pb-[calc(4rem+env(safe-area-inset-bottom))]">{children}</main>
        <footer className="fixed bottom-0 left-0 w-full bg-black text-white px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-lg">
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
    </NextThemesProvider>
  );
}
