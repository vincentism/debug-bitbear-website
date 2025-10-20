"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookA, Sparkles, Users, Settings } from "lucide-react";
import { RecoilRoot } from "recoil";

const navItems = [
  // {
  //   href: "/teshop/yourcopilot/intelligent",
  //   label: "智体",
  //   icon: Sparkles,
  // },
  { href: "/teshop/yourcopilot/knowledge", label: "知识库", icon: BookA },
  { href: "/teshop/yourcopilot/groups", label: "群管理", icon: Users },
  { href: "/teshop/yourcopilot/settings", label: "设置", icon: Settings },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <RecoilRoot>
      <NextThemesProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
      >
        <div className="min-h-screen">
          <main className="container py-2">{children}</main>
          <footer className="fixed bottom-0 left-0 w-full z-50">
            <div className="mx-auto max-w-md px-3 py-3">
              <div className="rounded-2xl bg-background/80 backdrop-blur-lg border border-border/40 shadow-lg">
                <nav className="flex justify-around items-center p-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname.includes(item.href);
                    return (
                      <Link
                        prefetch={true}
                        key={item.href}
                        href={item.href}
                        className={`relative flex flex-col items-center justify-center w-full p-2 m-1 rounded-xl transition-all duration-200 ${
                          isActive
                            ? "text-primary bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        }`}
                      >
                        {/* {isActive && (
                        <span className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                      )} */}
                        <Icon
                          className={`w-5 h-5 ${
                            isActive ? "text-primary" : ""
                          }`}
                        />
                        <span className="text-xs mt-1 font-medium">
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>
          </footer>
        </div>
      </NextThemesProvider>
    </RecoilRoot>
  );
}
