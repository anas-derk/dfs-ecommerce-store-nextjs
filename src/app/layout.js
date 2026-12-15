import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "متجر آفاق الإلكتروني | نظام التصنيفات الذكي بـ DFS",
  description:
    "متجر إلكتروني تفاعلي يطبق خوارزمية DFS للبحث عن التصنيفات، بناء مسار التنقل Breadcrumbs، وتجميع منتجات الأقسام الرئيسية.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}
