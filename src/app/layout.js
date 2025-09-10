import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/redux/Provider";
import { ToastContainer } from "react-toastify";
import ProtectRoute from "@/protectRoute/ProtectRoute";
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
  title: "Next Notes App",
  description: "Next Notes App with Next Js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StoreProvider>
          <ProtectRoute>
            <Navbar />
            <ToastContainer position="top-center" autoClose={1500} />
            {children}
          </ProtectRoute>
        </StoreProvider>
      </body>
    </html>
  );
}
