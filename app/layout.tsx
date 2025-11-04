import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Audiophile E-commerce Store",
  description: "Your one-stop shop for high-quality audio gear",
  icons: {
    icon: "/assets/earphone.png", // /public/icon.png
    shortcut: "/assets/earphone.png", // /public/shortcut-icon.png
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased`}>
        <ConvexClientProvider>
          <CartProvider>{children}</CartProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
