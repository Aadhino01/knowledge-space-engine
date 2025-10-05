import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, ExternalLink, Loader2, Calendar, Bookmark, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";


interface Publication {
  Title: string;
  Link: string;
  Category?: string;
  Summary?: string;
  Year?: number;
  Tags?: string[];
}


interface PublicationsExplorerProps {
  showBookmarksOnly?: boolean;
}

export const PublicationsExplorer = ({ showBookmarksOnly = false }: PublicationsExplorerProps) => {


  const [publications, setPublications] = useState<Publication[]>([]);
  const [filteredPubs, setFilteredPubs] = useState<Publication[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    // Persist bookmarks in localStorage for navigation
    if (typeof window !== 'undefined') {
      const bms = localStorage.getItem('bookmarks');
      return bms ? JSON.parse(bms) : [];
    }
    return [];
  });
  const { toast } = useToast();
  // Toggle bookmark status for a publication
  const toggleBookmark = (title: string) => {
    setBookmarks((prev) => {
      const updated = prev.includes(title)
        ? prev.filter((t) => t !== title)
        : [...prev, title];
      localStorage.setItem('bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    loadPublications();
  }, []);

  useEffect(() => {
    let pubs = publications;
    if (showBookmarksOnly) {
      pubs = pubs.filter(pub => bookmarks.includes(pub.Title));
    }
    if (searchQuery.trim() === "") {
      setFilteredPubs(pubs);
    } else {
      const filtered = pubs.filter(pub =>
        pub.Title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredPubs(filtered);
    }
  }, [searchQuery, publications, showBookmarksOnly, bookmarks]);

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
          // Add mock data for demo card design
          return {
            Title: title,
            Link: link,
            Category: "Human Physiology",
            Summary: "This research paper investigates the effects of microgravity on pelvic bone loss. The study focuses on the mechanisms behind bone loss in a microgravity environment...",
            Year: 2025,
            Tags: ["microgravity", "bone loss", "osteoclasts", "osteocytes", "spaceflight", "NASA", "physiology"]
          };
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
        {filteredPubs.map((pub, index) => {
          // Tag display logic
          const maxTags = 3;
          const tagsToShow = pub.Tags ? pub.Tags.slice(0, maxTags) : [];
          const extraTags = pub.Tags && pub.Tags.length > maxTags ? pub.Tags.length - maxTags : 0;
          return (
            <a
              key={index}
              href={pub.Link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
              style={{ textDecoration: 'none' }}
            >
              <Card
                className="relative bg-[#101624] border-none shadow-lg p-6 flex flex-col justify-between min-h-[260px] group-hover:ring-2 group-hover:ring-primary/60 transition-all cursor-pointer"
              >
                {/* Top Row: Heart, Category, Arrow */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={bookmarks.includes(pub.Title) ? "Remove bookmark" : "Add bookmark"}
                      onClick={e => {
                        e.preventDefault(); // prevent card click
                        toggleBookmark(pub.Title);
                      }}
                      className="focus:outline-none"
                    >
                      <Bookmark
                        className={
                          bookmarks.includes(pub.Title)
                            ? "h-5 w-5 text-yellow-400 fill-yellow-400"
                            : "h-5 w-5 text-cyan-400/80"
                        }
                        fill={bookmarks.includes(pub.Title) ? "currentColor" : "none"}
                        strokeWidth={2}
                      />
                    </button>
                  </div>
                  <ArrowRight className="h-5 w-5 text-white/60 group-hover:text-primary transition-colors" />
                </div>
                {/* Title */}
                <div className="font-bold text-lg text-white mb-1 line-clamp-2">{pub.Title}</div>
                {/* Summary */}
                <div className="text-sm text-white/70 mb-4 line-clamp-2">{pub.Summary}</div>
                {/* Year and Tags */}
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1 text-white/50 text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {pub.Year}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tagsToShow.map((tag, i) => (
                      <span key={i} className="bg-[#232b3b] text-white/80 text-xs px-2 py-1 rounded-full">{tag}</span>
                    ))}
                    {extraTags > 0 && (
                      <span className="bg-[#232b3b] text-white/80 text-xs px-2 py-1 rounded-full">+{extraTags} more</span>
                    )}
                  </div>
                </div>
              </Card>
            </a>
          );
        })}
      </div>

      {filteredPubs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No publications found matching your search.</p>
        </div>
      )}
    </div>
  );
};
