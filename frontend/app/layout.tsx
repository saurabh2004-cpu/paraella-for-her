import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { MyUserContextProvider } from "@/context/MyUserContext";
import { ToastContainer } from "react-toastify";
import WhatsAppIcon from "@/components/Layout/WhatsAppIcon";
import CallIcon from "@/components/Layout/CallIcon";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Para Ella - Women’s Health & Urogynaecology Clinic",
  description:
    "Dedicated to women’s intimate health, urogynaecology, reconstructive and sexual medicine care that restores confidence and wellbeing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      > */}
      <head>
        {/* <link rel="icon" href="/Images/logo1.png" type="image/x-icon" /> */}
        <link rel="icon" href="/Images/logo1.png" type="image/png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/Images/logo1.png" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/Images/logo1.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/Images/logo1.png"
        />
      </head>
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        <MyUserContextProvider>
          <ToastContainer />
          <Header />
          {children}
          <CallIcon />
          <WhatsAppIcon />
          <Footer />
        </MyUserContextProvider>
      </body>
    </html>
  );
}
