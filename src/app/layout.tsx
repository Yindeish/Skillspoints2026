import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";

// Charge la police Inter et l'expose dans la variable CSS --font-inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Skillspoints",
  description: "Skillspoints application",
};

type Props = {
  children: ReactNode;
};

const RootLayout = (props: Props) => {
  return (
    <html lang="fr" className={inter.variable}>
      <body>
        {props.children}
        <Toaster />
      </body>
    </html>
  );
};

export default RootLayout;