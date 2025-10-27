import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Linkly — Free, Fast & Simple URL Shortener",
  description:
    "Linkly is a simple and fast URL shortener that lets you shorten long links, share them easily, and track clicks — all for free.",
}; 

export default function RootLayout({ children }) {
  return ( 
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased  bg-purple-50`}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}

