import { Lock, AlertTriangle, FileCode, Gauge } from "lucide-react";

const ChallengesSlide = () => {
  const challenges = [
    {
      icon: Lock,
      title: "Security & Authentication",
      points: [
        "Secure credential management",
        "Token-based authentication",
        "Access control & permissions",
      ],
    },
    {
      icon: FileCode,
      title: "Schema Validation",
      points: [
        "Type safety across systems",
        "Version compatibility",
        "Error handling standards",
      ],
    },
    {
      icon: Gauge,
      title: "Performance Optimization",
      points: [
        "Latency management",
        "Connection pooling",
        "Caching strategies",
      ],
    },
    {
      icon: AlertTriangle,
      title: "Error Management",
      points: [
        "Graceful degradation",
        "Retry logic & timeouts",
        "Comprehensive logging",
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-4">Challenges & Considerations</h2>
        <p className="text-xl text-muted-foreground mb-12">
          Important factors to address when implementing MCP
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-accent transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground pt-2">
                    {challenge.title}
                  </h3>
                </div>
                
                <ul className="space-y-2 ml-2">
                  {challenge.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 bg-accent rounded-full flex-shrink-0" />
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 p-6 bg-secondary/50 border-l-4 border-accent rounded-r-xl">
          <p className="text-lg text-foreground">
            <span className="font-semibold text-accent">Key Insight:</span> While these challenges exist, 
            MCP's standardized approach makes them easier to solve once rather than for each integration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChallengesSlide;
