import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Load Lounge — Moving Made Simple",
  description:
    "Get an instant moving estimate in under 60 seconds. Transparent pricing, fully insured, Melbourne wide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
