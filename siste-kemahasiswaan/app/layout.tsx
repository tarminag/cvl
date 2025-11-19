import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SISTE - Sistem Informasi Kemahasiswaan",
  description: "Aplikasi Pengelolaan Data Bidang Kemahasiswaan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
