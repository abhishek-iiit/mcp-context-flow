import { Server, Code2, Database, Plug } from "lucide-react";

const WhatItIsSlide = () => {
  const components = [
    {
      icon: Code2,
      title: "Protocol Standard",
      description: "Defines how AI clients communicate with tools and services",
    },
    {
      icon: Server,
      title: "MCP Server",
      description: "Exposes tools, resources, and capabilities to AI systems",
    },
    {
      icon: Database,
      title: "Context Management",
      description: "Maintains state and context across interactions",
    },
    {
      icon: Plug,
      title: "Tool Registry",
      description: "Discovers and connects to available tools dynamically",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-5xl">
        <h2 className="text-5xl font-bold text-foreground mb-4">What It Is</h2>
        <p className="text-xl text-muted-foreground mb-12">
          Core components and concepts of MCP
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {components.map((component, index) => {
            const Icon = component.icon;
            return (
              <div
                key={index}
                className="relative p-6 bg-card border border-border rounded-xl hover:border-primary transition-all group"
              >
                <div className="absolute top-4 right-4 text-6xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                  {index + 1}
                </div>
                <div className="relative z-10">
                  <div className="inline-flex p-3 bg-primary/10 rounded-lg mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {component.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {component.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="p-6 bg-secondary/50 border-l-4 border-accent rounded-r-xl">
          <p className="text-lg text-foreground">
            <span className="font-semibold text-accent">Key Definition:</span> MCP is a client-server 
            protocol that standardizes how AI applications access tools, databases, and external services 
            through a unified interface.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhatItIsSlide;
