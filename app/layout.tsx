import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

// Load fonts
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({ 
  subsets: ["latin"], 
  variable: "--font-oswald", 
  display: "swap",
});

export const metadata: Metadata = {
  title: "BLSSD Barbershop | Palm Desert",
  description: "Expert grooming and distinct style in Palm Desert, CA. Book your appointment today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${oswald.variable} antialiased bg-[#050505] text-white`}>
        {children}
      </body>
    </html>
  );
}