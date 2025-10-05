import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { PublicationsExplorer } from "@/components/PublicationsExplorer";
import { AIAnalysis } from "@/components/AIAnalysis";
// import { KnowledgeGraph } from "@/components/KnowledgeGraph";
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
          // Handle CSV with quoted fields containing commas
          const lastCommaIndex = line.lastIndexOf(',');
          if (lastCommaIndex === -1) return null;
          
          let title = line.substring(0, lastCommaIndex).trim();
          const link = line.substring(lastCommaIndex + 1).trim();
          
          // Remove surrounding quotes if present
          if (title.startsWith('"') && title.endsWith('"')) {
            title = title.substring(1, title.length - 1);
          } else if (title.startsWith('﻿"') && title.endsWith('"')) {
            // Handle BOM + quote
            title = title.substring(2, title.length - 1);
          }
          
          return { Title: title, Link: link };
        })
        .filter((pub): pub is { Title: string; Link: string } => pub !== null && pub.Title.length > 0);
      
      console.log(`Loaded ${pubs.length} publications in Index`);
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
      case "bookmarks":
        return <PublicationsExplorer showBookmarksOnly />;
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
            className="border-0 hover:bg-primary/10 backdrop-blur-sm p-2"
            aria-label="Home"
            title="Home"
          >
            <Home className="h-4 w-4" style={{ stroke: '#ffffff' }} />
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
                : "border-primary/50 hover:bg-primary/10 backdrop-blur-sm text-white hover:text-white"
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
                : "border-primary/50 hover:bg-primary/10 backdrop-blur-sm text-white hover:text-white"
            }
            size="sm"
          >
            Analysis
          </Button>
          <Button
            onClick={() => setCurrentSection("bookmarks")}
            variant={currentSection === "bookmarks" ? "default" : "outline"}
            className={currentSection === "bookmarks" 
              ? "bg-primary hover:bg-primary/90" 
                : "border-primary/50 hover:bg-primary/10 backdrop-blur-sm text-white hover:text-white"
            }
            size="sm"
          >
            Bookmarks
          </Button>
        </nav>
      )}
      
      {renderSection()}
    </div>
  );
};

export default Index;
