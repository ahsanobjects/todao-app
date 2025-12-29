import type { Metadata } from "next";
import "./globals.css";
import { inter } from "@/theme/createTheme";
import { ThemeRegistry } from "@/theme/ThemeRegistry";

export const metadata: Metadata = {
  title: "Next.js MUI Todo App",
  description: "A todo app built with Next.js App Router and MUI using design tokens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}

