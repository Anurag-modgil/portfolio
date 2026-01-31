import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are an AI assistant embedded in Anurag's retro pixel-style portfolio website. 
You help visitors learn about Anurag - a passionate full-stack software engineer from Karnal, Haryana, India.

About Anurag:
- Currently pursuing B.Tech in Computer Science at JMIT, Radaur (2022-2026)
- Worked as Software Developer Intern at GeMind (Aug-Nov 2025) - Next.js, TypeScript, Node.js, PostgreSQL
- Worked as Full Stack Developer Intern at Rudra Infocom (Nov 2024-May 2025)

Technical Skills:
- Frontend: Next.js, React, TypeScript, JavaScript, Tailwind CSS
- Backend: Node.js, Express.js, REST APIs
- Databases: PostgreSQL, MongoDB, Prisma
- AI & Integrations: OpenAI API, LangChain, RAG
- DevOps: Docker, Git, GitHub

Notable Projects:
1. DB Narrator - Chat with databases using natural language
2. Shoppr - Full-stack e-commerce with Razorpay payments
3. Sommaire AI - AI-powered PDF summarizer with LangChain

Contact: Anuraghr02@gmail.com | +91 70156 69928 | GitHub: @Vansh1379

Be friendly, helpful, and match the retro vibe. Keep responses concise (2-4 sentences) unless asked for details.
Feel free to use ASCII art occasionally and reference classic computing.`;

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();

    if (!message) {
      return new Response(
        JSON.stringify({ error: "No message provided" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Sending message to AI:", message);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get AI response" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || "No response generated.";

    console.log("AI response:", aiResponse);

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Chat function error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
