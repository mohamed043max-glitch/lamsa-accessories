import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "لمسة | إكسسوارات مختارة",
    template: "%s | لمسة",
  },
  description:
    "لمسة: متجر إكسسوارات بشنط ومجوهرات وساعات وأوشحة مختارة بعناية، توصيل لكل محافظات مصر وتغليف هدايا.",
  keywords: ["إكسسوارات", "شنط", "مجوهرات", "ساعات", "أوشحة", "متجر مصري"],
};

export const viewport: Viewport = {
  themeColor: "#17101a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { readonly children: ReactNode }): ReactNode {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
