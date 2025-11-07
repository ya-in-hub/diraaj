import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PropTrade Capital - Elite Proprietary Trading Firm",
  description: "Join PropTrade Capital, the leading proprietary trading firm. Access cutting-edge technology, comprehensive risk management, and unparalleled capital support for traders worldwide.",
  keywords: ["proprietary trading", "prop trading", "trading firm", "forex trading", "stock trading", "trading capital", "PropTrade Capital"],
  authors: [{ name: "PropTrade Capital Team" }],
  icons: {
    icon: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  openGraph: {
    title: "PropTrade Capital - Elite Proprietary Trading Firm",
    description: "Access cutting-edge technology and capital support for traders worldwide",
    url: "https://proptradecapital.com",
    siteName: "PropTrade Capital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PropTrade Capital",
    description: "Elite proprietary trading firm with cutting-edge technology",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
