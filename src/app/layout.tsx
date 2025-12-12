import "./globals.css";
import type { Metadata } from "next";
import { CMSProvider } from "./context/CMSContext";
import { ThemeProvider } from "./context/ThemeContext";

export const metadata: Metadata = {
  title: "XYZ Innovations",
  description: "Landing Page + Admin Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <CMSProvider>{children}</CMSProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
