import { Shield } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-primary">RoadSense 360</h1>
              <p className="text-xs text-muted-foreground">by Team Primordial</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30">
            <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-accent">Powered by AI</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-2">AI-powered Road Safety Insights</p>
      </div>
    </nav>
  );
};

export default Navbar;
