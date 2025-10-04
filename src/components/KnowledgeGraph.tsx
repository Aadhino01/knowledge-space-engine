import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import knowledgeGraphImg from "@/assets/knowledge-graph.jpg";

export const KnowledgeGraph = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold mb-4 gradient-text">Knowledge Graph Visualization</h2>
      <p className="text-muted-foreground mb-8">
        Explore connections and relationships between research areas
      </p>

      <Card className="bg-card/80 backdrop-blur-sm border-border">
        <CardHeader>
          <CardTitle>Research Connections</CardTitle>
          <CardDescription>
            Interactive visualization of research themes and their relationships
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div 
            className="w-full h-[600px] rounded-lg bg-cover bg-center relative overflow-hidden"
            style={{ backgroundImage: `url(${knowledgeGraphImg})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-foreground text-sm">
                This visualization represents the interconnected nature of NASA bioscience research,
                showing how different studies relate to topics like microgravity effects, bone health,
                stem cell research, and space adaptation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="text-lg">Microgravity Effects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Studies on bone loss, muscle atrophy, and cellular changes in space
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="text-lg">Stem Cell Research</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Research on cell differentiation and regeneration in space environments
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="text-lg">Plant Biology</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Studies on plant growth, gravitropism, and space agriculture
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle className="text-lg">Radiation Effects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Research on space radiation impacts on biological systems
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
