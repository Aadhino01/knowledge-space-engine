import { Button } from "@/components/ui/button";
import { Search, TrendingUp, Lightbulb } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroProps {
  onNavigate: (section: string) => void;
}

export const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.3
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0" style={{ background: 'var(--gradient-glow)' }} />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text glow-effect animate-fade-in">
          NASA Bioscience
          <br />
          Research Explorer
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Unlock insights from 608 NASA bioscience publications using AI-powered analysis
        </p>
        
        <p className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto">
          Explore scientific progress, identify knowledge gaps, and discover actionable insights for space missions
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-white hover:text-white shadow-glow transition-all"
            onClick={() => onNavigate('explorer')}
          >
            <Search className="mr-2 h-5 w-5" />
            Explore Publications
          </Button>
          
          <Button 
            size="lg" 
            variant="secondary"
            className="bg-secondary hover:bg-secondary/90"
            onClick={() => onNavigate('trends')}
          >
            <TrendingUp className="mr-2 h-5 w-5" />
            View Trends
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary/50 hover:bg-primary/10"
            onClick={() => onNavigate('insights')}
          >
            <Lightbulb className="mr-2 h-5 w-5" />
            Get Insights
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-lg border border-border">
            <div className="text-4xl font-bold gradient-text mb-2">608</div>
            <div className="text-sm text-muted-foreground">Research Publications</div>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-lg border border-border">
            <div className="text-4xl font-bold gradient-text mb-2">AI-Powered</div>
            <div className="text-sm text-muted-foreground">Analysis & Insights</div>
          </div>
          <div className="bg-card/50 backdrop-blur-sm p-6 rounded-lg border border-border">
            <div className="text-4xl font-bold gradient-text mb-2">Real-Time</div>
            <div className="text-sm text-muted-foreground">Interactive Search</div>
          </div>
        </div>
      </div>
    </div>
  );
};
