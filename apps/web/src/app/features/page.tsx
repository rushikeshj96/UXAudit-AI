import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturesPage from "@/components/features/FeaturesPage";

export const metadata: Metadata = {
  title: "Features — UXAudit AI",
  description:
    "Explore all features of UXAudit AI: AI-powered UX analysis, WCAG accessibility audits, conversion optimization, PDF reports, and more.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <FeaturesPage />
      </main>
      <Footer />
    </>
  );
}
