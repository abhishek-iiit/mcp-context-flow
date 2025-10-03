import { ArrowRight } from "lucide-react";

const HowItWorksSlide = () => {
  const steps = [
    {
      number: "1",
      title: "Client Request",
      description: "AI application sends a request to MCP client",
      color: "bg-primary",
    },
    {
      number: "2",
      title: "Protocol Translation",
      description: "MCP client formats request using standard protocol",
      color: "bg-accent",
    },
    {
      number: "3",
      title: "Server Processing",
      description: "MCP server routes to appropriate tool/resource",
      color: "bg-primary",
    },
    {
      number: "4",
      title: "Tool Execution",
      description: "External tool processes the request",
      color: "bg-accent",
    },
    {
      number: "5",
      title: "Response Return",
      description: "Results flow back through MCP to the client",
      color: "bg-primary",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-4">How It Works</h2>
        <p className="text-xl text-muted-foreground mb-12">
          The step-by-step flow of MCP communication
        </p>
        
        <div className="relative">
          {/* Flow Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary opacity-20" />
          
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="relative flex items-start gap-6 group">
                {/* Step Number */}
                <div className={`relative z-10 flex-shrink-0 w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                  {step.number}
                </div>
                
                {/* Step Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-lg text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                
                {/* Arrow for all but last */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 -bottom-3 transform -translate-x-1/2 text-muted-foreground/30">
                    <ArrowRight className="h-6 w-6 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-12 p-6 bg-gradient-primary rounded-xl text-white">
          <p className="text-lg">
            🔄 This entire process happens transparently, allowing AI applications to focus on logic rather than integration details
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksSlide;
