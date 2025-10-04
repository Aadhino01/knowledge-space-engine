import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, Lightbulb, BarChart3 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface AIAnalysisProps {
  publications: Array<{ Title: string; Link: string }>;
}

export const AIAnalysis = ({ publications }: AIAnalysisProps) => {
  const [analysis, setAnalysis] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState<string>("");
  const { toast } = useToast();

  const runAnalysis = async (type: string) => {
    setLoading(true);
    setActiveType(type);
    setAnalysis("");

    try {
      const { data, error } = await supabase.functions.invoke('analyze-publications', {
        body: { 
          publications: publications.slice(0, 50),
          analysisType: type 
        }
      });

      if (error) throw error;

      if (data?.error) {
        toast({
          title: "Analysis Error",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      setAnalysis(data.analysis);
      toast({
        title: "Analysis Complete",
        description: `${type.charAt(0).toUpperCase() + type.slice(1)} analysis generated successfully`,
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Error",
        description: "Failed to generate analysis. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold mb-4 gradient-text">AI-Powered Analysis</h2>
      <p className="text-muted-foreground mb-8">
        Leverage AI to extract insights, identify trends, and discover patterns across NASA bioscience research
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card 
          className="bg-card/80 backdrop-blur-sm border-border cursor-pointer hover:border-primary/50 transition-all hover:shadow-glow"
          onClick={() => runAnalysis('summary')}
        >
          <CardHeader>
            <BarChart3 className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Research Summary</CardTitle>
            <CardDescription>
              Comprehensive overview of key findings and scientific impact
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-white hover:text-white"
              disabled={loading}
            >
              {loading && activeType === 'summary' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Generate Summary
            </Button>
          </CardContent>
        </Card>

        <Card 
          className="bg-card/80 backdrop-blur-sm border-border cursor-pointer hover:border-primary/50 transition-all hover:shadow-glow"
          onClick={() => runAnalysis('trends')}
        >
          <CardHeader>
            <TrendingUp className="h-10 w-10 text-accent mb-2" />
            <CardTitle>Trend Analysis</CardTitle>
            <CardDescription>
              Identify research patterns, emerging areas, and knowledge gaps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full bg-secondary hover:bg-secondary/90 text-white hover:text-white"
              disabled={loading}
            >
              {loading && activeType === 'trends' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Analyze Trends
            </Button>
          </CardContent>
        </Card>

        <Card 
          className="bg-card/80 backdrop-blur-sm border-border cursor-pointer hover:border-primary/50 transition-all hover:shadow-glow"
          onClick={() => runAnalysis('insights')}
        >
          <CardHeader>
            <Lightbulb className="h-10 w-10 text-accent mb-2" />
            <CardTitle>Mission Insights</CardTitle>
            <CardDescription>
              Actionable recommendations for space mission planning
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline"
              className="w-full border-primary/30 hover:bg-primary/10 text-white hover:text-white"
              disabled={loading}
            >
              {loading && activeType === 'insights' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Extract Insights
            </Button>
          </CardContent>
        </Card>
      </div>

      {analysis && (
        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>
              AI-generated {activeType} from NASA bioscience publications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <p className="whitespace-pre-wrap text-foreground">{analysis}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
