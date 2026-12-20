import { Fraunces, DM_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata = {
  title: "CaterPro – Catering Service Management Platform",
  description:
    "Explore catering packages, book your event and pay after the service is delivered.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="caterpro"
      className={`${fraunces.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-base-100 font-sans text-base-content antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}