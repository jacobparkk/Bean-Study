import type { Metadata } from "next";
import "./globals.css";
import '../css/style.css';
import Nav from "@/components/Nav";
import { Providers } from "@/components/Providers";
import "@/app/(sync)/startup";

export const metadata: Metadata = {
  title: "BeanStudy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Providers>
          <Nav />
          {children}
        </Providers>
      </body>
    </html>
  );
}
