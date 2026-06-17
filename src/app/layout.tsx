import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "United Energy Group — Locked-in energy rates. For 50 years.",
  description:
    "UEG is rebuilding how homeowners pay for power — no credit checks, no upfront cost, no rate hikes. Prepaid lease, locked rate, 50-year horizon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
