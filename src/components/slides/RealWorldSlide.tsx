import { Building2, Globe, FileCheck } from "lucide-react";

const RealWorldSlide = () => {
  const useCases = [
    {
      icon: Building2,
      title: "ERP & Accounting",
      scenario: "Invoice & Expense Management",
      details: [
        "AI agent processes invoice requests",
        "MCP connects to accounting system",
        "Automated invoice generation & tracking",
        "Real-time expense reporting",
      ],
    },
    {
      icon: Globe,
      title: "API Gateway",
      scenario: "Dynamic Tool Integration",
      details: [
        "Central gateway for multiple APIs",
        "Dynamic tool discovery",
        "Context-aware routing",
        "Unified authentication & logging",
      ],
    },
    {
      icon: FileCheck,
      title: "KYC / Insurance",
      scenario: "Document Workflow Automation",
      details: [
        "Document verification via AI",
        "Extract & validate KYC information",
        "Automated insurance claim processing",
        "Compliance checking & audit trails",
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-foreground mb-4">Real-World Implementation</h2>
        <p className="text-xl text-muted-foreground mb-12">
          Practical use cases across industries
        </p>
        
        <div className="space-y-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div
                key={index}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 p-4 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-10 w-10 text-primary group-hover:text-primary-foreground" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-foreground mb-1">
                      {useCase.title}
                    </h3>
                    <p className="text-accent font-medium mb-4">
                      {useCase.scenario}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {useCase.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="mt-1.5 h-2 w-2 bg-primary rounded-full flex-shrink-0" />
                          <p className="text-sm text-muted-foreground">{detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RealWorldSlide;
