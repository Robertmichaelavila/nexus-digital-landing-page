import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from './../assets/styles/main.module.scss';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Nexus Digital", 
  description: "Comece sua jornada digital conosco",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        <div className={styles.container}>
          <div className={styles.box}>
            <Navbar />
            <main className={styles.main}>
              {children}
            </main>
          </div>
        </div>
        <Footer />
      </body>
    </html>
  );
}