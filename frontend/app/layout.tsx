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
        <link rel="icon" href="/Images/logo2.png" type="image/x-icon" />
      </head>
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        <MyUserContextProvider>
          <ToastContainer />
          <Header />
          {children}
          <CallIcon />
          <WhatsAppIcon />
          <script
            id="messenger-widget-b"
            src="https://cdn.botpenguin.com/website-bot.js"
            defer
          >
            69ae89ba50dbfb04e378b5e8,69ae8994c24147937d316a62
          </script>
          <Footer />
        </MyUserContextProvider>
      </body>
    </html>
  );
}
