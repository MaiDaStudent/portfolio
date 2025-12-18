import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Mai Bresson Krøner | Web Developer & Designer",
  description:
    "Portfolio for Mai Bresson Krøner – web developer and multimedia designer focused on accessibility, structure and sustainable digital solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-body text-dark d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-fill py-5">{children}</main>
        <Footer />
      </body>
    </html>
  );
}