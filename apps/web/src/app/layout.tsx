import type { Metadata } from "next";

import "./styles.css";

export const metadata: Metadata = {
  title: "Wave Factory — Production Assistant",
  description: "Review-first AI production briefs for focused studio decisions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
