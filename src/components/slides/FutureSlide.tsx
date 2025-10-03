import { Rocket, Network, Building, Globe2 } from "lucide-react";

const FutureSlide = () => {
  const trends = [
    {
      icon: Network,
      title: "AI Ecosystems",
      description: "MCP becomes the standard for AI tool integration across platforms",
      timeline: "2024-2025",
    },
    {
      icon: Globe2,
      title: "Multi-Agent Orchestration",
      description: "Coordinating multiple AI agents through unified MCP interfaces",
      timeline: "2025-2026",
    },
    {
      icon: Building,
      title: "Enterprise Adoption",
      description: "Large-scale deployment in enterprise AI infrastructure",
      timeline: "2026+",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <Rocket className="h-12 w-12 text-primary" />
          <h2 className="text-5xl font-bold text-foreground">Future of MCP</h2>
        </div>
        <p className="text-xl text-muted-foreground mb-12">
          Where the protocol is heading
        </p>
        
        <div className="space-y-6 mb-12">
          {trends.map((trend, index) => {
            const Icon = trend.icon;
            return (
              <div
                key={index}
                className="relative bg-card border border-border rounded-xl p-6 hover:border-primary transition-all group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                
                <div className="relative z-10 flex items-start gap-6">
                  <div className="flex-shrink-0 p-4 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-semibold text-foreground">
                        {trend.title}
                      </h3>
                      <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                        {trend.timeline}
                      </span>
                    </div>
                    <p className="text-lg text-muted-foreground">
                      {trend.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-secondary/50 rounded-lg">
            <div className="text-3xl font-bold text-primary mb-1">1000+</div>
            <div className="text-sm text-muted-foreground">Expected Tools</div>
          </div>
          <div className="text-center p-4 bg-secondary/50 rounded-lg">
            <div className="text-3xl font-bold text-accent mb-1">50+</div>
            <div className="text-sm text-muted-foreground">Major Platforms</div>
          </div>
          <div className="text-center p-4 bg-secondary/50 rounded-lg">
            <div className="text-3xl font-bold text-primary mb-1">10M+</div>
            <div className="text-sm text-muted-foreground">Developers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutureSlide;
