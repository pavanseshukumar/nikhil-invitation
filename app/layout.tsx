import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nikhil & Maidhili - Wedding Invitation",
  description:
    "Join us in celebrating our special day. Save the date and RSVP for our wedding celebration.",
  keywords: ["wedding", "invitation", "save the date", "RSVP"],
  openGraph: {
    title: "Nikhil & Maidhili - Wedding Invitation",
    description: "Join us in celebrating our special day",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased font-sans text-charcoal bg-cream`}
      >
        {children}
      </body>
    </html>
  );
}
