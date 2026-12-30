
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elaine Muhombe | Full Stack Developer",
  description:
    "Personal portfolio of Elaine Muhombe, showcasing software engineering, full-stack development, DevOps, and AI engineering projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
