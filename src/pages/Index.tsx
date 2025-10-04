import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { PublicationsExplorer } from "@/components/PublicationsExplorer";
import { AIAnalysis } from "@/components/AIAnalysis";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const Index = () => {
  const [currentSection, setCurrentSection] = useState<string>("home");
  const [publications, setPublications] = useState<Array<{ Title: string; Link: string }>>([]);

  useEffect(() => {
    loadPublications();
  }, []);

  const loadPublications = async () => {
    try {
      const response = await fetch('/data/publications.csv');
      const text = await response.text();
      const lines = text.split('\n').slice(1);
      
      const pubs = lines
        .filter(line => line.trim())
        .map(line => {
          const match = line.match(/^"?([^"]+)"?,(.+)$/);
          if (match) {
            return {
              Title: match[1].replace(/^"/, '').replace(/"$/, ''),
              Link: match[2].trim()
            };
          }
          return null;
        })
        .filter((pub): pub is { Title: string; Link: string } => pub !== null);
      
      setPublications(pubs);
    } catch (error) {
      console.error("Error loading publications:", error);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case "explorer":
        return <PublicationsExplorer />;
      case "trends":
      case "insights":
        return <AIAnalysis publications={publications} />;
      case "knowledge":
        return <KnowledgeGraph />;
      default:
        return <Hero onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="min-h-screen">
      {currentSection !== "home" && (
        <div className="fixed top-4 left-4 z-50">
          <Button
            onClick={() => setCurrentSection("home")}
            variant="outline"
            className="border-primary/50 hover:bg-primary/10 backdrop-blur-sm"
          >
            <Home className="mr-2 h-4 w-4" />
            Home
          </Button>
        </div>
      )}
      
      {currentSection !== "home" && (
        <nav className="fixed top-4 right-4 z-50 flex gap-2">
          <Button
            onClick={() => setCurrentSection("explorer")}
            variant={currentSection === "explorer" ? "default" : "outline"}
            className={currentSection === "explorer" 
              ? "bg-primary hover:bg-primary/90" 
              : "border-primary/50 hover:bg-primary/10 backdrop-blur-sm"
            }
            size="sm"
          >
            Explorer
          </Button>
          <Button
            onClick={() => setCurrentSection("trends")}
            variant={currentSection === "trends" ? "default" : "outline"}
            className={currentSection === "trends" 
              ? "bg-primary hover:bg-primary/90" 
              : "border-primary/50 hover:bg-primary/10 backdrop-blur-sm"
            }
            size="sm"
          >
            Analysis
          </Button>
          <Button
            onClick={() => setCurrentSection("knowledge")}
            variant={currentSection === "knowledge" ? "default" : "outline"}
            className={currentSection === "knowledge" 
              ? "bg-primary hover:bg-primary/90" 
              : "border-primary/50 hover:bg-primary/10 backdrop-blur-sm"
            }
            size="sm"
          >
            Knowledge Graph
          </Button>
        </nav>
      )}
      
      {renderSection()}
    </div>
  );
};

export default Index;
