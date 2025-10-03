const ArchitectureSlide = () => {
  return (
    <div className="h-full flex flex-col justify-center px-12 md:px-24">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-5xl font-bold text-foreground mb-4">Architecture</h2>
        <p className="text-xl text-muted-foreground mb-12">
          Visual representation of MCP system components
        </p>
        
        {/* Architecture Diagram */}
        <div className="relative bg-secondary/30 rounded-2xl p-8 border border-border">
          {/* Client Layer */}
          <div className="mb-8">
            <div className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-lg mb-4 font-semibold">
              Client Layer
            </div>
            <div className="grid grid-cols-3 gap-4">
              {["AI Application", "Chat Interface", "Agent System"].map((item, i) => (
                <div key={i} className="bg-card border-2 border-primary/30 rounded-lg p-4 text-center">
                  <p className="font-medium text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Connection Arrow */}
          <div className="flex justify-center my-4">
            <div className="text-6xl text-primary/30">↓</div>
          </div>
          
          {/* MCP Gateway */}
          <div className="mb-8">
            <div className="bg-gradient-primary text-white rounded-xl p-6 text-center shadow-xl">
              <div className="text-lg font-semibold mb-2">MCP Gateway / Protocol Layer</div>
              <div className="text-sm opacity-90">Standardized Communication Interface</div>
            </div>
          </div>
          
          {/* Connection Arrow */}
          <div className="flex justify-center my-4">
            <div className="text-6xl text-accent/30">↓</div>
          </div>
          
          {/* Server Layer */}
          <div className="mb-8">
            <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-lg mb-4 font-semibold">
              Server Layer
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["MCP Server 1", "MCP Server 2"].map((item, i) => (
                <div key={i} className="bg-card border-2 border-accent/30 rounded-lg p-4 text-center">
                  <p className="font-medium text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Connection Arrow */}
          <div className="flex justify-center my-4">
            <div className="text-6xl text-primary/30">↓</div>
          </div>
          
          {/* Tools Layer */}
          <div>
            <div className="inline-block bg-muted text-muted-foreground px-4 py-2 rounded-lg mb-4 font-semibold">
              Tools & Resources
            </div>
            <div className="grid grid-cols-4 gap-3">
              {["Database", "APIs", "Files", "Services"].map((item, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-3 text-center">
                  <p className="text-sm font-medium text-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground italic">
            Bidirectional communication flow through standardized protocol
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureSlide;
