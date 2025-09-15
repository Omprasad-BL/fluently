import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import {Toaster} from '@/components/ui/sonner'
import { ExitModel } from "@/components/modals/exit-modal";
import { HeartsModal } from "@/components/modals/hearts-modal";
import { PracticeModal } from "@/components/modals/practice-modal";
const inter = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fluently",
  description: "A Language Learning WebApp which make Peoples Love Multilingual",
   icons: {
    icon: [
      {
        media: '(prefers-color-scheme: light)',
        url: '/challenge.png', // Path relative to public/
        href: '/challenge.png',
      },
      {
        media: '(prefers-color-scheme: dark)',
        url: '/challenge.png', // Path relative to public/
        href: '/challenge.png',
      },
    ],
    apple: '/challenge.png', // Path relative to public/
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
      <body className={inter.className}>
        <Toaster/>
        <ExitModel/>
        <HeartsModal/>
        <PracticeModal/>
        {children}</body>
    </html>
    </ClerkProvider>
    
  );
}
