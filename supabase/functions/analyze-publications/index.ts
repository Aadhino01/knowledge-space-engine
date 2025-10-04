import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { publications, analysisType } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log(`Analyzing ${publications?.length || 0} publications with type: ${analysisType}`);

    let systemPrompt = "";
    let userPrompt = "";

    if (analysisType === "summary") {
      systemPrompt = "You are a NASA bioscience research analyst. Provide concise, scientific summaries focusing on key findings and implications.";
      userPrompt = `Analyze these NASA bioscience publications and provide a comprehensive summary of key findings, research themes, and scientific impact:\n\n${JSON.stringify(publications.slice(0, 20))}`;
    } else if (analysisType === "trends") {
      systemPrompt = "You are a NASA research trends analyst. Identify patterns, research trajectories, and emerging areas in bioscience.";
      userPrompt = `Analyze these NASA bioscience publications and identify: 1) Major research trends, 2) Emerging areas, 3) Knowledge gaps, 4) Areas of scientific consensus or disagreement:\n\n${JSON.stringify(publications.slice(0, 30))}`;
    } else if (analysisType === "insights") {
      systemPrompt = "You are a NASA mission planning advisor. Extract actionable insights from bioscience research relevant to space missions.";
      userPrompt = `From these NASA bioscience publications, extract actionable insights for mission planners including: 1) Critical health considerations, 2) Mitigation strategies, 3) Areas requiring further research:\n\n${JSON.stringify(publications.slice(0, 25))}`;
    } else if (analysisType === "search") {
      const { query } = await req.json();
      systemPrompt = "You are a NASA research database assistant. Search and analyze publications based on user queries.";
      userPrompt = `Search query: "${query}"\n\nFind and analyze relevant publications from this dataset:\n\n${JSON.stringify(publications)}`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your Lovable workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const analysis = data.choices[0].message.content;

    console.log("Analysis completed successfully");

    return new Response(
      JSON.stringify({ analysis }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in analyze-publications:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
