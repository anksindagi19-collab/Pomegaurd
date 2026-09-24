import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SITE_URL = "https://pomegaurd.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PomeGaurd — AI Pomegranate Disease Detection",
    template: "%s | PomeGaurd",
  },
  description:
    "PomeGaurd uses on-device AI to instantly detect pomegranate fruit diseases — Alternaria, Anthracnose, Bacterial Blight, Cercospora — from a single photo, with treatment and prevention guidance.",
  keywords: [
    "PomeGaurd",
    "pomegranate disease detection",
    "AI plant disease detection",
    "agricultural AI",
    "crop health",
    "TensorFlow.js",
    "plant pathology",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "PomeGaurd — AI Pomegranate Disease Detection",
    description:
      "Instantly detect pomegranate fruit diseases from a photo using on-device AI, with treatment and prevention guidance.",
    url: SITE_URL,
    siteName: "PomeGaurd",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PomeGaurd — AI Pomegranate Disease Detection",
    description:
      "Instantly detect pomegranate fruit diseases from a photo using on-device AI, with treatment and prevention guidance.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="pg-shell">
          <Navbar />
          <main className="pg-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
