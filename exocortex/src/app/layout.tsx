import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Exocortex',
  description: 'Digital Symbiont Interface',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
