import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ClerkProvider } from "@clerk/nextjs"
import { shadesOfPurple } from '@clerk/themes'

import { Inter } from "next/font/google";
const inter = Inter({ subsets:["latin"] });

export const metadata: Metadata = {
  title: "Planexa",
  description: "A team management platform ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider appearance={{
        baseTheme: shadesOfPurple,
        variables: {
          colorPrimary: "#3b82f6",
          colorBackground: "#1a202c",
          colorInputBackground: "#2D3748",
          colorInputText: "#F3F4F6",
        },
        elements: {
          formButtonPrimary: "bg-purple-600 hover:bg-purple-700 text-white",
          card: "bg-gray-800",
          headerTitle: "text-blue-400",
          headerSubtitle: "text-gray-400",
        },
      }} >
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className}`}>
         <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
         </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}