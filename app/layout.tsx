import type { Metadata } from "next";
import { Special_Gothic_Expanded_One, Jost } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const gothic = Special_Gothic_Expanded_One({
  variable: "--font-gothic",
  subsets: ["latin"],
  weight: "400",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

const description =
  "Frontend developer building responsive, accessible web applications with Next.js, React and TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dheecodes.vercel.app"),
  title: {
    default: "Divine E. Obiorah | Frontend Developer",
    template: "%s | Divine E. Obiorah",
  },
  description,
  keywords: [
    "Divine E. Obiorah",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
  ],
  authors: [{ name: "Divine E. Obiorah" }],
  openGraph: {
    title: "Divine E. Obiorah | Frontend Developer",
    description,
    url: "/",
    siteName: "Divine E. Obiorah",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divine E. Obiorah | Frontend Developer",
    description,
    creator: "@Dheecodes",
  },
  verification: {
    google: "UVrMMM_sQeR2yx9y0ZmGvPOVMA9VaB8C0mhODHPue9s",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${gothic.variable} ${jost.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
