import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

export const metadata: Metadata = {
  title: "Magnum Travel & Tourism | Trusted Travel Partner in Dubai",
  description:
    "Magnum Travel and Tourism offers hassle-free UAE tourist visa processing, flight bookings, hotel reservations, Umrah packages, and customized luxury holiday tours. Opp. Marriott Marquis, Business Bay, Dubai.",
  keywords: [
    "Magnum Travel",
    "Tourism Dubai",
    "Dubai Visa Processing",
    "UAE Tourist Visa",
    "Global Visa Assistance",
    "Holiday Packages",
    "Umrah Packages Dubai",
    "Hotel Booking Dubai",
    "Desert Safari",
  ],
  authors: [{ name: "Magnum Travel" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Magnum Travel & Tourism | Dubai",
    description: "Book UAE Tourist Visas, Flight Tickets, Hotels, and customized holiday packages. Opp. Marriott Marquis, Business Bay, Dubai.",
    url: "https://magnumtourism.com",
    siteName: "Magnum Travel and Tourism",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magnum Travel & Tourism | Dubai",
    description: "Your trusted visa and holiday partner in Dubai.",
  },
  alternates: {
    canonical: "https://magnumtourism.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className="font-poppins bg-background text-foreground antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
