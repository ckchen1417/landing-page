import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Family Vet Clinic | Professional Veterinary Care in Bucharest",
  description: "Professional veterinary care for your beloved pets. Located at Strada Maria Rosetti 26A, Bucharest. Call 0720.123.123 to make an appointment.",
  keywords: "veterinary, vet clinic, pet care, Bucharest, animal hospital, pet health",
  openGraph: {
    title: "Family Vet Clinic | Professional Veterinary Care",
    description: "Professional veterinary care for your beloved pets in Bucharest",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

