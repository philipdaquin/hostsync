import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HostSync - Airbnb Calendar Sync",
  description: "Sync all your short-term rental calendars in one place",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}