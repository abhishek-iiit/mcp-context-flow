import { Sparkles } from "lucide-react";

const TitleSlide = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-primary opacity-10 animate-pulse" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
      
      <div className="relative z-10 space-y-8 px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Modern AI Integration</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent leading-tight">
          Model Context Protocol
        </h1>
        
        <div className="space-y-2">
          <p className="text-2xl md:text-3xl font-semibold text-foreground">
            What It Is, How It Works
          </p>
          <p className="text-2xl md:text-3xl font-semibold text-foreground">
            & Real-World Implementation
          </p>
        </div>
        
        <div className="h-1 w-32 mx-auto bg-gradient-primary rounded-full mt-8" />
        
        <p className="text-lg text-muted-foreground mt-6">
          Standardizing AI Tool Integration for the Modern Era
        </p>
      </div>
    </div>
  );
};

export default TitleSlide;
