import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Lune de miel — Dubaï · Offre privée',
  description: 'Célébrez votre lune de miel au sommet du Burj Khalifa. 5 jours, 4 nuits, offre privée.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
