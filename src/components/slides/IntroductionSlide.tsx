import { MessageSquare } from "lucide-react";

const IntroductionSlide = () => {
  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <MessageSquare className="h-10 w-10 text-primary" />
          <h2 className="text-5xl font-bold text-foreground">Introduction</h2>
        </div>
        
        <div className="space-y-6">
          <p className="text-2xl text-foreground/90 leading-relaxed">
            <span className="font-semibold text-primary">Model Context Protocol (MCP)</span> is an 
            open standard that enables seamless integration between AI applications and external tools.
          </p>
          
          <div className="bg-secondary/50 border-l-4 border-primary rounded-r-lg p-6 my-8">
            <p className="text-xl text-foreground/80 italic">
              "Think of MCP as a universal translator that allows AI systems to communicate 
              with databases, APIs, and tools in a standardized way."
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="p-4 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-primary mb-2">Standardized</h3>
              <p className="text-sm text-muted-foreground">Common protocol for all integrations</p>
            </div>
            <div className="p-4 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-primary mb-2">Flexible</h3>
              <p className="text-sm text-muted-foreground">Works with any tool or data source</p>
            </div>
            <div className="p-4 bg-card border border-border rounded-lg">
              <h3 className="font-semibold text-primary mb-2">Efficient</h3>
              <p className="text-sm text-muted-foreground">Reduces development complexity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroductionSlide;
