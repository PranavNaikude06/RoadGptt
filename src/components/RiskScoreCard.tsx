import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface RiskScoreCardProps {
  score: number;
}

const RiskScoreCard = ({ score }: RiskScoreCardProps) => {
  const getRiskLevel = (score: number) => {
    if (score <= 3) return { level: "Low Risk", color: "text-success", bg: "bg-success/20" };
    if (score <= 7) return { level: "Moderate Risk", color: "text-warning", bg: "bg-warning/20" };
    return { level: "High Risk", color: "text-destructive", bg: "bg-destructive/20" };
  };

  const risk = getRiskLevel(score);

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-lg">Traffic Risk Score</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center">
          <div className={cn("text-6xl font-bold", risk.color)}>{score}</div>
          <div className="text-2xl text-muted-foreground ml-1">/10</div>
        </div>
        <div className={cn("text-center py-2 rounded-lg font-semibold", risk.bg, risk.color)}>
          {risk.level}
        </div>
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-1000 ease-out",
              score <= 3 ? "bg-success" : score <= 7 ? "bg-warning" : "bg-destructive"
            )}
            style={{ width: `${(score / 10) * 100}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default RiskScoreCard;
