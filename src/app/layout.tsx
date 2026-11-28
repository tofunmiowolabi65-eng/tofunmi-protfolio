import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tofunmi Owolabi — Developer & Digital Product Builder",
  description:
    "Selected projects and work by Tofunmi Owolabi, a full-stack developer building thoughtful digital products and useful web experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
