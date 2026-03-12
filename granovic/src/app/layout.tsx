import type { Metadata } from "next";
import { Audiowide, Golos_Text } from "next/font/google";
import localFont from "next/font/local";
import NavBar from "@/components/NavBar/NavBar";
import "./globals.css";

const audiowide = Audiowide({
  weight:"400",
  variable:"--font-audiowide",
  subsets: ["latin"],
});

const golostext = Golos_Text({
  weight:"400",
  variable:"--font-golos-text",
  subsets: ["latin"]
})


export const metadata: Metadata = {
  title: "Granovic",
  description: "Padaria e Confeitaria",
};

const lufga = localFont({
  src: [
    {
      path:'../../public/Lufga/Fontspring-DEMO-lufga-regular.otf', 
      weight: '400',
      style:'normal'
    }
    
  ], 
  variable:'--font-lufga',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
      className={`${audiowide.variable} ${golostext.variable} ${lufga.variable}`}>
        <NavBar/>
        {children}
      </body>
    </html>
  );
}
