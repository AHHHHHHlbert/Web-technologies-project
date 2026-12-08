import "./globals.css";
import { type ReactNode } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

type LayoutProps = { children: ReactNode };

export default function RootLayout(props: LayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-4">{props.children}</main>
        <Footer />
      </body>
    </html>
  );
}
