"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoadingScreen } from "./loading-screen";
import { Header } from "./header";
import { Hero } from "./hero";
import { About } from "./about";
import { CompanyOverview } from "./company-overview";
import { CoreValues } from "./core-values";
import { CurrentlyBuilding } from "./currently-building";
import { Philosophy } from "./philosophy";
import { Journey } from "./journey";
import { Gallery } from "./gallery";
import { Contact } from "./contact";
import { Footer } from "./footer";
import { founderData } from "@/data/founder";

export function PortfolioPage() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-background text-foreground select-none">
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col min-h-screen w-full relative"
          >
            {/* Global Sticky Header */}
            <Header founderName={founderData.name} />

            {/* Main Sections Stack */}
            <main className="flex-grow w-full">
              <Hero
                name={founderData.name}
                role={founderData.role}
                companyName={founderData.companyName}
                motto={founderData.motto}
                intro={founderData.intro}
                imageUrl={founderData.imageUrl}
              />
              <About bio={founderData.bio} />
              <CompanyOverview />
              <CoreValues values={founderData.coreValuesAndVision} />
              <CurrentlyBuilding ventures={founderData.currentlyBuilding} />
              <Philosophy philosophy={founderData.leadershipPhilosophy} />
              <Journey journey={founderData.journey} />
              <Gallery images={founderData.gallery} />
              <Contact
                name={founderData.name}
                role={founderData.role}
                companyName={founderData.companyName}
                email={founderData.email}
              />
            </main>

            {/* Corporate Footer */}
            <Footer
              companyName={founderData.companyName}
              motto={founderData.motto}
              socialLinks={founderData.socialLinks}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default PortfolioPage;
