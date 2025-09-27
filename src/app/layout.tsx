import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Autamedica Admin Portal',
  description: 'Panel de administración para la plataforma Autamedica Healthcare Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        {children}
      </body>
    </html>
  );
}