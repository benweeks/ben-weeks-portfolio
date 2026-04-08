import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import CustomCursor from "@/components/CustomCursor";
import SmoothScrolling from "@/components/SmoothScrolling";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ben Weeks — Brand, Product & Motion Designer",
  description: "Toronto illustrator, typographer, product & motion designer. 20 years across brand strategy, product, illustration, and motion.",
};

import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/ftd2cry.css" />
      </head>
      <body>
        <ThemeToggle />
        <CustomCursor />
        <SmoothScrolling>
          {children}
          <Footer />
        </SmoothScrolling>
      </body>
    </html>
  );
}
