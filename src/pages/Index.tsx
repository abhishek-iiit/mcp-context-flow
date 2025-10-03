import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TitleSlide from "@/components/slides/TitleSlide";
import IntroductionSlide from "@/components/slides/IntroductionSlide";
import WhyMCPSlide from "@/components/slides/WhyMCPSlide";
import WhatItIsSlide from "@/components/slides/WhatItIsSlide";
import HowItWorksSlide from "@/components/slides/HowItWorksSlide";
import ArchitectureSlide from "@/components/slides/ArchitectureSlide";
import RealWorldSlide from "@/components/slides/RealWorldSlide";
import BenefitsSlide from "@/components/slides/BenefitsSlide";
import ChallengesSlide from "@/components/slides/ChallengesSlide";
import FutureSlide from "@/components/slides/FutureSlide";
import ConclusionSlide from "@/components/slides/ConclusionSlide";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    <TitleSlide key="title" />,
    <IntroductionSlide key="intro" />,
    <WhyMCPSlide key="why" />,
    <WhatItIsSlide key="what" />,
    <HowItWorksSlide key="how" />,
    <ArchitectureSlide key="architecture" />,
    <RealWorldSlide key="realworld" />,
    <BenefitsSlide key="benefits" />,
    <ChallengesSlide key="challenges" />,
    <FutureSlide key="future" />,
    <ConclusionSlide key="conclusion" />,
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      {/* Slide Container */}
      <div className="h-full w-full flex items-center justify-center p-8">
        <div className="w-full max-w-7xl h-full animate-in fade-in duration-500">
          {slides[currentSlide]}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="rounded-full bg-card/80 backdrop-blur-sm border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {/* Progress Indicator */}
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="rounded-full bg-card/80 backdrop-blur-sm border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-8 text-sm text-muted-foreground font-medium">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
};

export default Index;
