import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Couture Collection",
  description: "A luxury fashion destination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
