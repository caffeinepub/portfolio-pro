import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { mergeWithSample, sampleData } from "./data/sampleData";
import { usePortfolioData } from "./hooks/useQueries";

import AboutSection from "./components/portfolio/AboutSection";
import ContactSection from "./components/portfolio/ContactSection";
import FilesSection from "./components/portfolio/FilesSection";
import Footer from "./components/portfolio/Footer";
import HeroSection from "./components/portfolio/HeroSection";
import LoadingSkeleton from "./components/portfolio/LoadingSkeleton";
// Portfolio sections
import Navigation from "./components/portfolio/Navigation";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import SkillsSection from "./components/portfolio/SkillsSection";
import VideosSection from "./components/portfolio/VideosSection";

// Admin
import AdminPanel from "./components/admin/AdminPanel";

type View = "portfolio" | "admin";

export default function App() {
  const [view, setView] = useState<View>("portfolio");

  const { data: portfolioDataRaw, isLoading } = usePortfolioData();

  const portfolioData = portfolioDataRaw
    ? mergeWithSample(portfolioDataRaw)
    : sampleData;

  const showLoading = isLoading && !portfolioDataRaw;

  return (
    <>
      <AnimatePresence mode="wait">
        {view === "portfolio" ? (
          <div key="portfolio">
            {/* Navigation */}
            <Navigation onAdminClick={() => setView("admin")} />

            {/* Main content */}
            <main>
              {showLoading ? (
                <LoadingSkeleton />
              ) : (
                <>
                  <HeroSection portfolioInfo={portfolioData.portfolioInfo!} />
                  <AboutSection portfolioInfo={portfolioData.portfolioInfo!} />
                  <SkillsSection skills={portfolioData.skills} />
                  <ProjectsSection projects={portfolioData.projects} />
                  <VideosSection videos={portfolioData.videos} />
                  <FilesSection files={portfolioData.files} />
                  <ContactSection socialLinks={portfolioData.socialLinks} />
                </>
              )}
            </main>

            <Footer />
          </div>
        ) : (
          <AdminPanel key="admin" onBack={() => setView("portfolio")} />
        )}
      </AnimatePresence>

      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.13 0.01 255)",
            border: "1px solid oklch(0.22 0.02 255)",
            color: "oklch(0.96 0.01 220)",
          },
        }}
      />
    </>
  );
}
