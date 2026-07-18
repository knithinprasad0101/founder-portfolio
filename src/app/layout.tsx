import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Y ISSAC | Founder of FW Concepts",
  description: "Official portfolio of Y ISSAC, Founder of FW Concepts. Building sustainable businesses across multiple industries through innovation, quality, and customer trust.",
  keywords: ["Y ISSAC", "FW Concepts", "Founder Portfolio", "Entrepreneur", "JS Pride Goli Soda", "Education Consultancy", "FW Concepts Resorts"],
  metadataBase: new URL("https://issac.fwconcepts.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Y ISSAC | Founder of FW Concepts",
    description: "Official portfolio of Y ISSAC, Founder of FW Concepts. Building sustainable businesses across multiple industries through innovation, quality, and customer trust.",
    url: "https://issac.fwconcepts.in",
    siteName: "Y ISSAC Portfolio",
    images: [
      {
        url: "/images/fw-logo.png",
        width: 800,
        height: 800,
        alt: "FW Concepts Gold Crest",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Y ISSAC | Founder of FW Concepts",
    description: "Official portfolio of Y ISSAC, Founder of FW Concepts. Building sustainable businesses across multiple industries through innovation, quality, and customer trust.",
    images: ["/images/fw-logo.png"],
  },
  icons: {
    icon: "/images/fw-logo.png",
    shortcut: "/images/fw-logo.png",
    apple: "/images/fw-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Person schema definition
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Y ISSAC",
    "jobTitle": "Founder",
    "worksFor": {
      "@type": "Organization",
      "name": "FW Concepts",
      "logo": "https://issac.fwconcepts.in/images/fw-logo.png"
    },
    "email": "jspridebapatla@gmail.com",
    "url": "https://issac.fwconcepts.in",
    "knowsAbout": [
      "Entrepreneurship",
      "Venture Capital",
      "Business Scaling",
      "Traditional Brands",
      "Consultancy Services",
      "Hospitality Planning"
    ],
    "description": "Founder of FW Concepts dedicated to building sustainable businesses across multiple industries through innovation, quality, and customer trust."
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        
        {/* Inject JSON-LD Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
