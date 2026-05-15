import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-instrument" });

export const metadata = {
  title: "Usama Bin Tahir | Full Stack Developer — React, Next.js, Node.js",
  description:
    "Full Stack Developer with 4+ years building real-time enterprise dashboards, fleet telematics, and scalable web apps across Saudi Arabia, UAE, and the US. UET Silver Medalist. Open to remote opportunities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

