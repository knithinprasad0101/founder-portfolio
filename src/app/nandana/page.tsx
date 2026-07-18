import type { Metadata } from "next";
import { NandanaPage } from "@/components/portfolio/nandana-page";

export const metadata: Metadata = {
  title: "B NANDANA | Co-Founder & CEO of FW Concepts",
  description: "Official executive portfolio of B NANDANA, Co-Founder & CEO of FW Concepts. Leading our Education Consultancy division, traditional soda brand growth, and luxury resorts with trust and growth.",
  keywords: ["B NANDANA", "FW Concepts", "Co-Founder & CEO", "Education Consultancy", "Executive Portfolio", "JS Pride Goli Soda", "FW Resorts"],
  alternates: {
    canonical: "/nandana",
  },
  openGraph: {
    title: "B NANDANA | Co-Founder & CEO of FW Concepts",
    description: "Official executive portfolio of B NANDANA, Co-Founder & CEO of FW Concepts. Leading our Education Consultancy division, traditional soda brand growth, and luxury resorts with trust and growth.",
    url: "https://issac.fwconcepts.in/nandana",
    siteName: "B NANDANA Portfolio",
    images: [
      {
        url: "/images/nandana-portrait.png",
        width: 800,
        height: 800,
        alt: "B NANDANA Portrait",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "B NANDANA | Co-Founder & CEO of FW Concepts",
    description: "Official executive portfolio of B NANDANA, Co-Founder & CEO of FW Concepts. Leading our Education Consultancy division, traditional soda brand growth, and luxury resorts with trust and growth.",
    images: ["/images/nandana-portrait.png"],
  },
  icons: {
    icon: "/images/fw-logo.png",
    shortcut: "/images/fw-logo.png",
    apple: "/images/fw-logo.png",
  },
};

export default function Page() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "B NANDANA",
    "jobTitle": "Co-Founder & CEO",
    "worksFor": {
      "@type": "Organization",
      "name": "FW Concepts",
      "logo": "https://issac.fwconcepts.in/images/fw-logo.png"
    },
    "email": "B.nandana417@gmail.com",
    "url": "https://issac.fwconcepts.in/nandana",
    "knowsAbout": [
      "Education Consultancy",
      "Corporate Leadership",
      "Admissions Counseling",
      "Strategic Business Growth",
      "Traditional Brands",
      "Hospitality Planning"
    ],
    "description": "Co-Founder & CEO of FW Concepts leading the Education Consultancy division. Dedicated to helping students discover educational opportunities through innovation, trust, and personalized guidance."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <NandanaPage />
    </>
  );
}
