import type { Metadata } from "next";
import { Prata, Poppins } from "next/font/google";
import "./globals.css";

const prata = Prata({
  variable: "--font-prata",
  weight: "400",
  subsets: ["latin"],
  display: "block",
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "block",
});

export const metadata: Metadata = {
  title: {
    default: "Danielle Canchola - Web Engineer",
    template: "%s | Danielle Canchola",
  },
  description: "A portfolio of work by Danielle Canchola, Chicago-based front-end web engineer.",
  openGraph: {
    title: "Danielle Canchola - Web Engineer",
    description: "A portfolio of work by Danielle Canchola, Chicago-based front-end web engineer.",
    type: "website",
    siteName: "Danielle Canchola",
  },
  twitter: {
    card: "summary_large_image",
  },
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
