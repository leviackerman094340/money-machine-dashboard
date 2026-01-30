import { NextSSRPlugin } from "@next/ssr-plugin";
import "./globals.css";

export const metadata = { title: "Money Machine Dashboard", description: "Track your online income" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">
        <NextSSRPlugin />
        {children}
      </body>
    </html>
  );
}
