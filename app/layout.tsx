import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CREATORS ARCHIVE — YouTube's biggest creators", template: "%s — CREATORS ARCHIVE" },
  description: "An interactive archive of the channels and creators that shaped YouTube.",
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
