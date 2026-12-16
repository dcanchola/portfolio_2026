import type { Metadata } from "next";
import { Prata, Poppins } from "next/font/google";
import "./globals.scss";

const prata = Prata({
  variable: "--font-prata",
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Danielle Canchola - Web Engineer",
  description: "A portfolio of work by Danielle Canchola, Chicago-based front-end web engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className='h-full antialiased'
    >
      <body className={`min-h-full flex flex-col ${prata.variable} ${poppins.variable}`}>{children}</body>
    </html>
  );
}
