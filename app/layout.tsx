import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";
import Header from "@/components/site/Header";
import CartDrawer from "@/components/cart/CartDrawer";

export const metadata = {
  title: "WSTet — Quà Tết sang trọng",
  description: "Demo ecommerce Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <CartProvider>
          <Header />
          <CartDrawer />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}