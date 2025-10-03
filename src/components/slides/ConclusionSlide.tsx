import { Check, ArrowRight } from "lucide-react";

const ConclusionSlide = () => {
  const keyTakeaways = [
    "MCP standardizes AI-tool integration through a unified protocol",
    "Simplifies development and reduces integration complexity",
    "Enables scalable, interoperable AI ecosystems",
    "Growing adoption across industries and platforms",
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <div className="inline-block p-4 bg-gradient-primary rounded-full mb-6">
            <Check className="h-12 w-12 text-white" />
          </div>
          <h2 className="text-5xl font-bold text-foreground mb-4">Conclusion</h2>
          <p className="text-2xl text-muted-foreground">
            The future of AI integration is standardized
          </p>
        </div>
        
        <div className="space-y-4 mb-12">
          {keyTakeaways.map((takeaway, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary transition-all text-left group"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                <Check className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
              </div>
              <p className="text-lg text-foreground">{takeaway}</p>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-primary rounded-2xl p-8 text-white">
          <p className="text-2xl font-semibold mb-4">
            Ready to implement MCP in your projects?
          </p>
          <p className="text-lg opacity-90 mb-6">
            Start building with standardized AI integrations today
          </p>
          <div className="flex items-center justify-center gap-2 text-lg font-medium">
            <span>Learn more at modelcontextprotocol.io</span>
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>
        
        <div className="mt-12 text-sm text-muted-foreground">
          Thank you for your attention! 🙏
        </div>
      </div>
    </div>
  );
};

export default ConclusionSlide;
