import { useState } from "react";
import Navbar from "@/components/Navbar";
import InputForm from "@/components/InputForm";
import ResultsPanel from "@/components/ResultsPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FormData {
  roadType: string;
  trafficLevel: string;
  lighting: string;
  accidentHistory: string;
  weather: string;
  regionType: string;
}

interface ResultData {
  summary: string;
  riskScore: number;
  interventions: Array<{
    icon: "shield" | "alert" | "lightbulb";
    title: string;
    description: string;
    severity: "safe" | "moderate" | "danger";
  }>;
}

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ResultData | null>(null);

  const handleAnalyze = async (data: FormData) => {
    setIsLoading(true);

    setTimeout(() => {
      // Generate mock risk score based on inputs
      let riskScore = 5;

      if (data.trafficLevel === "severe") riskScore += 2;
      else if (data.trafficLevel === "high") riskScore += 1;

      if (data.lighting === "none") riskScore += 2;
      else if (data.lighting === "poor") riskScore += 1;

      if (data.accidentHistory === "major") riskScore += 2;
      else if (data.accidentHistory === "frequent") riskScore += 1;

      if (data.weather === "snowy" || data.weather === "foggy") riskScore += 1;

      riskScore = Math.min(10, Math.max(1, riskScore));

      const mockResults: ResultData = {
        summary: `Based on the analysis of a ${data.roadType} in a ${data.regionType} area with ${data.trafficLevel} traffic levels under ${data.weather} weather conditions, the road presents ${riskScore <= 3 ? "minimal" : riskScore <= 7 ? "moderate" : "significant"} safety concerns. The ${data.lighting} lighting conditions and ${data.accidentHistory} accident history have been factored into this assessment.`,
        riskScore,
        interventions: [
          {
            icon: "lightbulb",
            title: "Improve Road Lighting",
            description: data.lighting === "poor" || data.lighting === "none"
              ? "Install additional street lights and reflective road markers to enhance visibility during night hours."
              : "Current lighting is adequate. Regular maintenance checks recommended.",
            severity: data.lighting === "none" ? "danger" : data.lighting === "poor" ? "moderate" : "safe",
          },
          {
            icon: "alert",
            title: "Traffic Management",
            description: data.trafficLevel === "severe" || data.trafficLevel === "high"
              ? "Implement smart traffic signals and consider adding dedicated lanes to reduce congestion and improve flow."
              : "Traffic flow is manageable. Continue monitoring during peak hours.",
            severity: data.trafficLevel === "severe" ? "danger" : data.trafficLevel === "high" ? "moderate" : "safe",
          },
          {
            icon: "shield",
            title: "Safety Infrastructure",
            description: data.accidentHistory === "major" || data.accidentHistory === "frequent"
              ? "Add guardrails, speed bumps, and warning signs. Consider road surface improvements and better lane markings."
              : "Basic safety measures are in place. Regular audits recommended to maintain standards.",
            severity: data.accidentHistory === "major" ? "danger" : data.accidentHistory === "frequent" ? "moderate" : "safe",
          },
        ],
      };

      setResults(mockResults);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <Card className="sticky top-24 border-2">
              <CardHeader>
                <CardTitle className="text-primary text-xl">Road Safety Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <InputForm onAnalyze={handleAnalyze} isLoading={isLoading} />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-8">
            <ResultsPanel data={results} />
          </div>
        </div>
      </main>

      <footer className="border-t border-border mt-16 py-6 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Primordial | Built for Hackathon 2025 🚀
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
