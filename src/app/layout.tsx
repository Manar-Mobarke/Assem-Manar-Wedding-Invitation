import type { Metadata } from "next";
import { Aref_Ruqaa, Tajawal } from "next/font/google";
import "./globals.css";

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "دعوة زفاف عاصم و منار",
  description: "بقلوبٍ يملؤها الفرح، نتشرف بدعوتكم لمشاركتنا ليلة العمر — الجمعة 12 مارس 2027 في قاعة مالديفيا.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${arefRuqaa.variable} ${tajawal.variable}`}>
      <body suppressHydrationWarning className="bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
