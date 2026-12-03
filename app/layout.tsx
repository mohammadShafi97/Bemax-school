import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import PopupForm from "@/components/ui/PopupForm";

export const metadata: Metadata = {
  title: "BE MAX KIDS & PUBLIC SCHOOL",
  description: "Your Child Belongs Here.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5456JTFZ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen font-sans bg-slate-50 text-slate-900 overflow-x-hidden">
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
        <FloatingContact />
        <PopupForm />
      </body>
    </html>
  );
}
