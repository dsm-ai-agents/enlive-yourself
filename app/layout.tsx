import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Enlive Yourself — Data Science Mastermind",
  description:
    "Enlive Yourself is a registered company. We provide agent training, corporate training, done-for-you services, and consulting to individuals and businesses.",
  keywords: [
    "data science",
    "agent training",
    "corporate training",
    "consulting",
    "Enlive Yourself",
    "Data Science Mastermind",
  ],
  openGraph: {
    title: "Enlive Yourself — Data Science Mastermind",
    description:
      "Registered company providing data science training, consulting, and done-for-you services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
