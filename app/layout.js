import { Poppins } from "next/font/google";

import "./globals.css";
import Navbar from "@/components/Navbar";

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "The Grand Points — nová homepage",
  description:
    "Weby, e-shopy a systémy, ktoré nielen dobre vyzerajú — predávajú. Návrh zdarma a nezáväzne.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sk">
      <body className={`${poppins.variable} font-sans font-light antialiased`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
