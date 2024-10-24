"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Package, Plus, Star, Zap } from "lucide-react";
import { Button } from "@/src/ui/components/ui/button";

interface Product {
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
  href: string;
}

const premiumIcon = (
  <img
    src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyBoZWlnaHQ9IjEyNSIgdmlld0JveD0iMCAwIDIwMCAxMjUiIHdpZHRoPSIyMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxkZWZzPjxwYXRoIGlkPSJwcmVtaXVtLXN0YXIiIGQ9Ik0gLTIuMDIgMS4xIEwgLTUuNDkgMC42MiBDIC01LjgxIDAuNTggLTYgMC40IC01Ljk5IC0wLjA0IEMgLTUuOTYgLTAuMzEgLTUuNzUgLTAuNTEgLTUuNDkgLTAuNTUgTCAtMi4wMiAtMS4wMiBDIC0xLjUzIC0xLjA5IC0xLjE1IC0xLjQ3IC0xLjA4IC0xLjk2IEwgLTAuNjEgLTUuNDMgQyAtMC41NiAtNS43NSAtMC4yNyAtNS45OCAwLjA2IC01LjkzIEMgMC4zMiAtNS45IDAuNTMgLTUuNjkgMC41NiAtNS40MyBMIDEuMDQgLTEuOTYgQyAxLjExIC0xLjQ3IDEuNDkgLTEuMDkgMS45NyAtMS4wMiBMIDUuNDQgLTAuNTUgQyA1Ljc3IC0wLjUxIDUuOTkgLTAuMjEgNS45NSAwLjEyIEMgNS45MSAwLjM4IDUuNzEgMC41OSA1LjQ0IDAuNjIgTCAxLjk3IDEuMSBDIDEuNDkgMS4xNiAxLjExIDEuNTUgMS4wNCAyLjAzIEwgMC41NiA1LjUgQyAwLjUyIDUuODIgMC4yMiA2LjA1IC0wLjEgNi4wMSBDIC0wLjM3IDUuOTcgLTAuNTcgNS43NiAtMC42MSA1LjUgTCAtMS4wOCAyLjAzIEMgLTEuMTUgMS41NSAtMS41MyAxLjE2IC0yLjAyIDEuMSBaIi8+PC9kZWZzPjxzdHlsZT5zdmcmZ3Q7Z3t0cmFuc2Zvcm06c2NhbGUodmFyKC0tcywxKSkgdHJhbnNsYXRlKHZhcigtLXgpLHZhcigtLXkpKTt0cmFuc2Zvcm0tb3JpZ2luOnZhcigtLXgpIHZhcigtLXkpO29wYWNpdHk6dmFyKC0tbywxKTtmaWxsOiMyMTljZmI7LS1rOmNhbGMoLTEgKiB2YXIoLS1pKSk7LS1iZHVyOnZhcigtLWQsM3MpOy0tYmRlbDpjYWxjKC4ycyAqIHZhcigtLWspKTstLW1kdXI6Y2FsYygxMCAqIHZhcigtLWJkdXIpKTstLW1kZWw6Y2FsYyh2YXIoLS1iZGVsKSArIGNhbGModmFyKC0tYmR1cikgKiB2YXIoLS1rKSkpO31nJmd0O2d7YW5pbWF0aW9uOnZhcigtLW1kdXIpIHN0ZXBzKDEpIHZhcigtLW1kZWwpIGluZmluaXRlIG1vdmUgfWcmZ3Q7ZyZndDt1c2V7YW5pbWF0aW9uOnZhcigtLWJkdXIpIGVhc2UgdmFyKC0tYmRlbCkgaW5maW5pdGUgYmxpbmt9QGtleWZyYW1lcyBibGlua3swJSx0b3tvcGFjaXR5OjA7dHJhbnNmb3JtOnNjYWxlKC4xKTt9NDUlLDU1JXtvcGFjaXR5OjE7dHJhbnNmb3JtOnNjYWxlKDEpfX1Aa2V5ZnJhbWVzIG1vdmV7MCUsdG97dHJhbnNmb3JtOnRyYW5zbGF0ZSgwLDApfTEwJXt0cmFuc2Zvcm06dHJhbnNsYXRlKC0zcHgsNnB4KX0yMCV7dHJhbnNmb3JtOnRyYW5zbGF0ZSg1cHgsLTJweCl9MzAle3RyYW5zZm9ybTp0cmFuc2xhdGUoN3B4LDRweCl9NDAle3RyYW5zZm9ybTp0cmFuc2xhdGUoLTZweCwxcHgpfTUwJXt0cmFuc2Zvcm06dHJhbnNsYXRlKDJweCwtN3B4KX02MCV7dHJhbnNmb3JtOnRyYW5zbGF0ZSgxcHgsM3B4KX03MCV7dHJhbnNmb3JtOnRyYW5zbGF0ZSgtNXB4LDVweCl9ODAle3RyYW5zZm9ybTp0cmFuc2xhdGUoNnB4LC02cHgpfTkwJXt0cmFuc2Zvcm06dHJhbnNsYXRlKDNweCwycHgpfX08L3N0eWxlPjxwYXRoIGZpbGw9IiMyMTljZmIiIGQ9Ik0gODcuNjQgNDYuMDcgTCA5Ni4zIDI5LjE3IEMgOTcuMyAyNy4yMiA5OS43MiAyNi40NCAxMDEuNyAyNy40MiBDIDEwMi40NyAyNy44MSAxMDMuMSAyOC40MyAxMDMuNDkgMjkuMiBMIDExMS42NyA0NS41IEMgMTEyLjMzIDQ2LjgzIDExMy42NCA0Ny43NCAxMTUuMTQgNDcuOTIgTCAxMzIuMjYgNDkuOTMgQyAxMzQuNTkgNTAuMiAxMzYuMjUgNTIuMjggMTM1Ljk3IDU0LjU3IEMgMTM1Ljg2IDU1LjUxIDEzNS40MiA1Ni4zOSAxMzQuNzMgNTcuMDUgTCAxMjEuMTkgNzAuMTMgQyAxMjAuNjUgNzAuNjYgMTIwLjM4IDcxLjQxIDEyMC40OCA3Mi4xNiBMIDEyMi43MyA4OS44MSBDIDEyMy4wNSA5Mi4zNCAxMjEuMjMgOTQuNjUgMTE4LjY2IDk0Ljk2IEMgMTE3LjY5IDk1LjA4IDExNi43IDk0LjkgMTE1Ljg0IDk0LjQ0IEwgMTAxLjU0IDg2Ljc4IEMgMTAwLjUxIDg2LjIzIDk5LjI2IDg2LjIxIDk4LjIxIDg2Ljc0IEwgODMuNCA5NC4xOSBDIDgxLjMxIDk1LjI0IDc4Ljc2IDk0LjQyIDc3LjY5IDkyLjM3IEMgNzcuMjkgOTEuNiA3Ny4xNSA5MC43MyA3Ny4yNyA4OS44OCBMIDc4LjQ2IDgxLjc4IEMgNzkuMDMgNzcuODIgODEuNTQgNzQuMzggODUuMTYgNzIuNTYgTCAxMDEuNjIgNjQuMzMgQyAxMDIuMDYgNjQuMTEgMTAyLjIzIDYzLjU4IDEwMi4wMSA2My4xNSBDIDEwMS44MyA2Mi44MSAxMDEuNDYgNjIuNjIgMTAxLjA5IDYyLjY4IEwgODAuOTYgNjUuNSBDIDc3Ljg4IDY1LjkzIDc0Ljc2IDY1LjA4IDcyLjM1IDYzLjE1IEwgNjUuNjUgNTcuNzkgQyA2My43NCA1Ni4yNiA2My40NSA1My41IDY1IDUxLjYxIEMgNjUuNzIgNTAuNzQgNjYuNzYgNTAuMTcgNjcuOSA1MC4wMiBMIDg1LjA4IDQ3Ljg2IEMgODYuMTggNDcuNzIgODcuMTQgNDcuMDUgODcuNjQgNDYuMDcgWiIvPjxnIHN0eWxlPSItLXg6NTMuOHB4Oy0teTo4NS40cHg7LS1pOjA7LS1kOjIuNHMiPjxnPjx1c2UgeGxpbms6aHJlZj0iI3ByZW1pdW0tc3RhciIvPjwvZz48L2c+PGcgc3R5bGU9Ii0teDo2My40cHg7LS15OjI2LjZweDstLWk6MTstLWQ6NC43cyI+PGc+PHVzZSB4bGluazpocmVmPSIjcHJlbWl1bS1zdGFyIi8+PC9nPjwvZz48ZyBzdHlsZT0iLS14OjE0NS42cHg7LS15Ojc5cHg7LS1zOjAuODstLWk6MjstLWQ6My4xcyI+PGc+PHVzZSB4bGluazpocmVmPSIjcHJlbWl1bS1zdGFyIi8+PC9nPjwvZz48ZyBzdHlsZT0iLS14OjExNC42cHg7LS15OjE5cHg7LS1zOjAuODstLWk6MzstLWQ6NS4wcyI+PGc+PHVzZSB4bGluazpocmVmPSIjcHJlbWl1bS1zdGFyIi8+PC9nPjwvZz48ZyBzdHlsZT0iLS14OjE0Mi4zcHg7LS15OjI5LjlweDstLW86MC40Oy0taTo0Oy0tZDoyLjhzIj48Zz48dXNlIHhsaW5rOmhyZWY9IiNwcmVtaXVtLXN0YXIiLz48L2c+PC9nPjxnIHN0eWxlPSItLXg6MTY2LjNweDstLXk6NTcuNnB4Oy0tbzowLjQ7LS1pOjU7LS1kOjMuNnMiPjxnPjx1c2UgeGxpbms6aHJlZj0iI3ByZW1pdW0tc3RhciIvPjwvZz48L2c+PGcgc3R5bGU9Ii0teDo0MC4zcHg7LS15OjQ2LjZweDstLXM6MC44Oy0tbzowLjM1Oy0taTo2Oy0tZDo0LjFzIj48Zz48dXNlIHhsaW5rOmhyZWY9IiNwcmVtaXVtLXN0YXIiLz48L2c+PC9nPjxnIHN0eWxlPSItLXg6MTE2LjVweDstLXk6MTEwLjJweDstLXM6MC43MjQ7LS1vOjAuMzU7LS1pOjc7LS1kOjIuNXMiPjxnPjx1c2UgeGxpbms6aHJlZj0iI3ByZW1pdW0tc3RhciIvPjwvZz48L2c+PGcgc3R5bGU9Ii0teDoyMnB4Oy0teTo2Ny43cHg7LS1zOjAuNTstLW86MC4zMzstLWk6ODstLWQ6NC4zcyI+PGc+PHVzZSB4bGluazpocmVmPSIjcHJlbWl1bS1zdGFyIi8+PC9nPjwvZz48ZyBzdHlsZT0iLS14Ojk1LjlweDstLXk6OTkuN3B4Oy0tczowLjU7LS1vOjAuMzM7LS1pOjk7LS1kOjMuOXMiPjxnPjx1c2UgeGxpbms6aHJlZj0iI3ByZW1pdW0tc3RhciIvPjwvZz48L2c+PC9zdmc+"
    alt="premium"
    className="w-15 h-15"
  ></img>
);

const starIcon = (
  <img
    src="data:image/svg+xml;charset=utf-8;base64,PHN2ZyBoZWlnaHQ9IjIwIiB2aWV3Qm94PSIwIDAgMjAgMjAiIHdpZHRoPSIyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PGRlZnM+PHBhdGggaWQ9ImEiIGQ9Im02LjAyIDQuOTkgMi4yMS00LjQyYy4yNS0uNTEuODYtLjcyIDEuMzctLjQ2LjIuMS4zNi4yNy40Ni40N2wyLjA4IDQuMjZjLjE3LjM0LjUuNTguODguNjNsNC4zNi41MmMuNTkuMDggMS4wMi42Mi45NSAxLjIyLS4wMy4yNC0uMTQuNDctLjMyLjY1bC0zLjQ1IDMuNDJjLS4xNC4xMy0uMi4zMy0uMTguNTNsLjU3IDQuNjFjLjA5LjY2LS4zOCAxLjI3LTEuMDMgMS4zNS0uMjUuMDMtLjUtLjAyLS43Mi0uMTRsLTMuNjQtMmMtLjI2LS4xNC0uNTgtLjE1LS44NS0uMDFsLTMuNzcgMS45NWMtLjUzLjI3LTEuMTguMDYtMS40NS0uNDgtLjExLS4yLS4xNC0uNDMtLjExLS42NWwuMy0yLjEyYy4xNS0xLjA0Ljc5LTEuOTMgMS43MS0yLjQxbDQuMTktMi4xNWMuMTEtLjA2LjE1LS4yLjEtLjMxLS4wNS0uMDktLjE0LS4xNC0uMjQtLjEybC01LjEyLjc0Yy0uNzguMTEtMS41OC0uMTEtMi4xOS0uNjJsLTEuNzEtMS40Yy0uNDktLjQtLjU2LTEuMTItLjE3LTEuNjIuMTktLjIyLjQ1LS4zNy43NC0uNDFsNC4zOC0uNTdjLjI4LS4wMy41Mi0uMjEuNjUtLjQ2eiIvPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjI1JSIgeDI9Ijc0LjkyJSIgeTE9Ii44MjUlIiB5Mj0iMTA3Ljg2JSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZkOTUxIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmZiMjIyIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImMiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSIwJSIgeTI9Ijk5LjglIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNlNThmMGQiLz48c3RvcCBvZmZzZXQ9Ii45OTk2IiBzdG9wLWNvbG9yPSIjZWI3OTE1Ii8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJkIiBoZWlnaHQ9IjExMC42JSIgd2lkdGg9IjExMC4zJSIgeD0iLTUuMiUiIHk9Ii01LjMlIj48ZmVPZmZzZXQgZHg9IjEiIGR5PSIxIiBpbj0iU291cmNlQWxwaGEiIHJlc3VsdD0ic2hhZG93T2Zmc2V0SW5uZXIxIi8+PGZlQ29tcG9zaXRlIGluPSJzaGFkb3dPZmZzZXRJbm5lcjEiIGluMj0iU291cmNlQWxwaGEiIGsyPSItMSIgazM9IjEiIG9wZXJhdG9yPSJhcml0aG1ldGljIiByZXN1bHQ9InNoYWRvd0lubmVySW5uZXIxIi8+PGZlQ29sb3JNYXRyaXggaW49InNoYWRvd0lubmVySW5uZXIxIiB0eXBlPSJtYXRyaXgiIHZhbHVlcz0iMCAwIDAgMCAxIDAgMCAwIDAgMSAwIDAgMCAwIDEgMCAwIDAgMC42NTcgMCIvPjwvZmlsdGVyPjwvZGVmcz48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEuMzg5IDEuMzg5KSI+PHVzZSBmaWxsPSJ1cmwoI2IpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHhsaW5rOmhyZWY9IiNhIi8+PHVzZSBmaWxsPSIjMDAwIiBmaWx0ZXI9InVybCgjZCkiIHhsaW5rOmhyZWY9IiNhIi8+PHVzZSBzdHJva2U9InVybCgjYykiIHN0cm9rZS13aWR0aD0iLjg5IiB4bGluazpocmVmPSIjYSIvPjwvZz48L3N2Zz4="
    alt="stars"
    className="w-5 h-5"
  />
);

const products = [
  {
    icon: <Package className="w-5 h-5" />,
    title: "Telegram Premium",
    description: <span>Telegram Premium 订阅</span>,
    href: "/teshop/tinystore/buy/telegram-premium",
  },
  {
    icon: starIcon,
    title: "Telegram Stars",
    description: <span>Telegram Stars 星星</span>,
    href: "/teshop/tinystore/buy/telegram-stars",
  },
];

export default function ProductList() {
  const router = useRouter();

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-300">产品列表</h1>
      </div>
      <div className="flex justify-center items-center mb-6">{premiumIcon}</div>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer"
            onClick={() => router.push(product.href)}
          >
            {/* 左侧图标 */}
            <div className="text-gray-300">{product.icon}</div>

            {/* 中间内容区 */}
            <div className="flex-1">
              <h3 className="font-medium text-sm text-gray-100">
                {product.title}
              </h3>
              <p className="text-sm text-gray-400">{product.description}</p>
            </div>

            {/* 右侧箭头 */}
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        ))}
      </div>
    </div>
  );
}
