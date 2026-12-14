import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Plataforma de Situaciones de Aprendizaje · 5.º Primaria (LOMLOE)',
  description:
    'Plataforma educativa modular y socrática para Situaciones de Aprendizaje de 5.º de Educación Primaria (LOMLOE), 100 % determinista y sin IA generativa externa.',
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
