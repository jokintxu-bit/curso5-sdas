import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Situaciones de Aprendizaje · American School of Bilbao (LOMLOE)',
  description:
    'Plataforma educativa modular y socrática para Situaciones de Aprendizaje de Educación Primaria (LOMLOE) en American School of Bilbao. Autoría y diseño pedagógico: Jokin Bitorika.',
  authors: [{ name: 'Jokin Bitorika' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
