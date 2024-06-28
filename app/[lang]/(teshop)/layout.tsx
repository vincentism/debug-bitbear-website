"use client";

import "../../globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head></head>
      <body>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
        <main>{children}</main>
      </body>
    </html>
  );
}
