import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, ExternalLink, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Publication {
  Title: string;
  Link: string;
}

export const PublicationsExplorer = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [filteredPubs, setFilteredPubs] = useState<Publication[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadPublications();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredPubs(publications);
    } else {
      const filtered = publications.filter(pub =>
        pub.Title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredPubs(filtered);
    }
  }, [searchQuery, publications]);

  const loadPublications = async () => {
    try {
      const response = await fetch('/data/publications.csv');
      const text = await response.text();
      const lines = text.split('\n').slice(1); // Skip header
      
      const pubs: Publication[] = lines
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
        .filter((pub): pub is Publication => pub !== null && pub.Title.length > 0);
      
      console.log(`Loaded ${pubs.length} publications`);
      setPublications(pubs);
      setFilteredPubs(pubs);
      setLoading(false);
      
      toast({
        title: "Publications Loaded",
        description: `Successfully loaded ${pubs.length} publications`,
      });
    } catch (error) {
      console.error("Error loading publications:", error);
      toast({
        title: "Error",
        description: "Failed to load publications",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h2 className="text-4xl font-bold mb-4 gradient-text">Publications Explorer</h2>
        <p className="text-muted-foreground mb-6">
          Browse and search through {publications.length} NASA bioscience publications
        </p>
        
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search publications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
        
        <p className="text-sm text-muted-foreground mt-2">
          Showing {filteredPubs.length} of {publications.length} publications
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPubs.map((pub, index) => (
          <Card 
            key={index} 
            className="bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all hover:shadow-glow"
          >
            <CardHeader>
              <CardTitle className="text-lg line-clamp-2">{pub.Title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="w-full border-primary/30 hover:bg-primary/10 text-white hover:text-white"
              >
                <a href={pub.Link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Publication
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPubs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No publications found matching your search.</p>
        </div>
      )}
    </div>
  );
};
