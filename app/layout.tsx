import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Sidebar from "./components/sidebar";

const bebasNeueProExpanded = localFont({
  src: [
    {
      path: "../public/fonts/Bebas-Neue-Pro-Expanded-Regular-BF66cf3d77b3b0c.ttf",
      weight: "400",
    },
    {
      path: "../public/fonts/Bebas-Neue-Pro-Expanded-Bold-BF66cf3d77b066f.ttf",
      weight: "700",
    },
  ],
  variable: "--font-bebas-expanded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GCG - Go Code Guide",
  description: "Guide for your GO exploration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={bebasNeueProExpanded.variable}>
      <body className="antialiased">
        <div style={{ display: "flex" }}>
          <Sidebar />
          <main style={{ flexGrow: 1, padding: "20px" }}>{children}</main>
        </div>
      </body>
    </html>
  );
}
