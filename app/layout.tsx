import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { DeleteAlertProvider } from "@/components/providers/delete-alert-provider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BLOGZENX – Smart Ideas for Modern Readers",
  description: "Explore the latest online trends, viral news, and internet updates on BLOGZENX. Stay informed with fresh, simple, and easy-to-understand content.",
  keywords: "BLOGZENX, online trends blog, money tips blog, daily life blog, lifestyle tips, online earning ideas, side hustle ideas, business tips, trending topics online, viral updates, smart money moves, digital trends, modern lifestyle blog, practical ideas blog, internet trends, growth tips, online insights",
  openGraph: {
    images: ["/bogzenx.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/twitter-card.png"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <DeleteAlertProvider>
          {children}
          <Toaster />
        </DeleteAlertProvider>
      </body>
      <Script strategy="lazyOnload" id="my-script">
        {`
        window._browsee = window._browsee || function () { (_browsee.q = _browsee.q || []).push(arguments) };
        _browsee('init', ${process.env.BROWSEE_API_KEY}); 
    `}
      </Script>
      <Script
        strategy="lazyOnload"
        src={"https://cdn.browsee.io/js/browsee.min.js"}
      />
    </html>
  );
}
