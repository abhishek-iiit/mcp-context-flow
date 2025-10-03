import { AlertCircle, Puzzle, Zap, Network } from "lucide-react";

const WhyMCPSlide = () => {
  const problems = [
    {
      icon: Puzzle,
      title: "Fragmented Tool Integration",
      description: "Every tool requires custom integration code",
    },
    {
      icon: AlertCircle,
      title: "Context Sharing Challenges",
      description: "Difficult to maintain context across different systems",
    },
    {
      icon: Network,
      title: "AI Orchestration Complexity",
      description: "Managing multiple AI agents and tools is cumbersome",
    },
    {
      icon: Zap,
      title: "Development Overhead",
      description: "Significant time spent on integration rather than features",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-5xl">
        <h2 className="text-5xl font-bold text-foreground mb-4">Why MCP?</h2>
        <p className="text-xl text-muted-foreground mb-12">
          The problems MCP solves in modern AI development
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-card border border-border rounded-xl hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 p-6 bg-gradient-primary rounded-xl text-white">
          <p className="text-lg font-medium">
            💡 MCP provides a unified solution to all these challenges through standardization
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyMCPSlide;
