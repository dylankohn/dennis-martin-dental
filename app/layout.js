import "./globals.css";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { assetPath } from "../lib/assetPath";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Dennis Martin Dental",
    template: "%s · Dennis Martin Dental",
  },
  description:
    "One of the best dentist for combining quality techniques and new technology in dentistry at affordable fees.",
  keywords:
    "Lincoln dentist, waverly dentist, welcome, digital, best hygienist, insurance accepted, emergencies, children, adults, implants, whitening, crowns, bridges, partials, short waiting times",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f8f8",
};

export default function RootLayout({ children }) {
  const imageVars = {
    "--hero-image": `url(${assetPath("/images/hero.jpg")})`,
    "--page-photo": `url(${assetPath("/images/bright.jpg")})`,
  };

  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable}`}
      style={imageVars}
    >
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
