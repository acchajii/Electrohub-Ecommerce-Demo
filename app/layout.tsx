import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ElectroHub — Tech, thoughtfully selected",
  description: "Discover thoughtfully selected technology, audio, computing and everyday essentials at ElectroHub.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
