import { useEffect } from "react";
import { useLocation } from "react-router";
import HomeHero from "../components/HomeHero";
import IndustryExpertise from "../components/IndustryExpertise";
import TrainingCourses from "../components/TrainingCourses";
import ContactSection from "../components/ContactSection";

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [hash]);

  return (
    <div dir="rtl">
      <HomeHero />
      <IndustryExpertise />
      <TrainingCourses />
      <ContactSection />
    </div>
  );
}
