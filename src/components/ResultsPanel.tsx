import { AlertTriangle, Shield, Lightbulb, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import InterventionCard from "./InterventionCard";
import RiskScoreCard from "./RiskScoreCard";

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

interface ResultsPanelProps {
  data: ResultData | null;
}

const ResultsPanel = ({ data }: ResultsPanelProps) => {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center space-y-3 opacity-50">
          <Shield className="h-16 w-16 mx-auto text-muted-foreground" />
          <h3 className="text-xl font-semibold text-muted-foreground">No Analysis Yet</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Fill in the form and click "Analyze Safety" to get road safety insights
          </p>
        </div>
      </div>
    );
  }

  const getIcon = (iconName: string) => {
    const icons = {
      shield: Shield,
      alert: AlertTriangle,
      lightbulb: Lightbulb,
    };
    return icons[iconName as keyof typeof icons] || Shield;
  };

  const handleDownload = () => {
    console.log("Downloading report...");
  };

  return (
    <div className="space-y-6 fade-in">
      <Card className="border-2 border-primary/20 bg-card/50">
        <CardHeader>
          <CardTitle className="text-primary">Safety Risk Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/90">{data.summary}</p>
        </CardContent>
      </Card>

      <RiskScoreCard score={data.riskScore} />

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-primary">AI-Generated Safety Interventions</h3>
        <div className="grid gap-3">
          {data.interventions.map((intervention, index) => (
            <InterventionCard
              key={index}
              icon={getIcon(intervention.icon)}
              title={intervention.title}
              description={intervention.description}
              severity={intervention.severity}
            />
          ))}
        </div>
      </div>

      <Button
        onClick={handleDownload}
        className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
      >
        <Download className="mr-2 h-4 w-4" />
        Download PDF Report
      </Button>
    </div>
  );
};

export default ResultsPanel;
