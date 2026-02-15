import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jiménez & Asociados | Abogados de Confianza",
  description:
    "Bufete de abogados con más de 20 años de experiencia. Especialistas en derecho penal, civil, laboral, familiar, comercial e inmobiliario. Consulta gratuita.",
  keywords:
    "abogado, bufete, derecho penal, derecho civil, derecho laboral, consulta legal, abogados de confianza",
  openGraph: {
    title: "Jiménez & Asociados | Abogados de Confianza",
    description:
      "Bufete de abogados con más de 20 años de experiencia en derecho penal, civil, laboral y más.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
