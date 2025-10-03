import { Sparkles, Shield, Boxes, Zap, Users, TrendingUp } from "lucide-react";

const BenefitsSlide = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Simplicity",
      description: "Single protocol for all integrations",
    },
    {
      icon: Shield,
      title: "Standardization",
      description: "Consistent interface across tools",
    },
    {
      icon: Boxes,
      title: "Interoperability",
      description: "Works with any system or service",
    },
    {
      icon: Zap,
      title: "Scalability",
      description: "Easily add new tools and capabilities",
    },
    {
      icon: Users,
      title: "Developer Friendly",
      description: "Reduced complexity & faster development",
    },
    {
      icon: TrendingUp,
      title: "Future-Proof",
      description: "Open standard with growing ecosystem",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-4">Benefits</h2>
        <p className="text-xl text-muted-foreground mb-12">
          Why organizations are adopting MCP
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden bg-card border border-border rounded-xl p-6 hover:border-primary transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/10"
              >
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity" />
                
                <div className="relative z-10 text-center">
                  <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 p-6 bg-gradient-primary rounded-xl text-white text-center">
          <p className="text-lg font-medium">
            ✨ MCP reduces integration time by up to 70% while improving maintainability
          </p>
        </div>
      </div>
    </div>
  );
};

export default BenefitsSlide;
