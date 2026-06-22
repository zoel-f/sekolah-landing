import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sekolah-landing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sekolah Unggul Nusantara — Membentuk Generasi Berkarakter",
    template: "%s | Sekolah Unggul Nusantara",
  },
  description:
    "Landing page sekolah modern dengan pendidikan berkualitas, fasilitas lengkap, dan guru berpengalaman. Daftar sekarang untuk tahun ajaran baru.",
  keywords: [
    "sekolah",
    "pendidikan",
    "sekolah unggulan",
    "pendaftaran siswa baru",
    "PPDB",
    "sekolah menengah atas",
  ],
  authors: [{ name: "Sekolah Unggul Nusantara" }],
  creator: "Sekolah Unggul Nusantara",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    title: "Sekolah Unggul Nusantara — Membentuk Generasi Berkarakter",
    description:
      "Pendidikan berkualitas dengan fasilitas modern dan guru berpengalaman. Daftar sekarang.",
    siteName: "Sekolah Unggul Nusantara",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sekolah Unggul Nusantara",
    description: "Pendidikan berkualitas dengan fasilitas modern.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="min-h-screen bg-[#0A0A0A] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
