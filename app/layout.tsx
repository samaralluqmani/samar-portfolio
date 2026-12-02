import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Samar Alluqmani | AI & Data Portfolio";
const description =
  "Explore Samar Alluqmani’s projects in AI, data analysis, machine learning, and web development, along with her IT training and résumé.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Samar Alluqmani" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        {children}
        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-container">
            <div className="footer-brand">
              <span className="footer-logo">SA</span>

              <div>
                <strong>Samar Alluqmani</strong>
                <span>AI · Data · Technology</span>
              </div>
            </div>

            <p className="footer-copy">
              © {new Date().getFullYear()} Samar Alluqmani. All rights reserved.
            </p>

            <div className="footer-links">
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
