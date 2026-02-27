import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface InterventionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  severity: "safe" | "moderate" | "danger";
}

const InterventionCard = ({ icon: Icon, title, description, severity }: InterventionCardProps) => {
  const severityStyles = {
    safe: "border-success/30 bg-success/5",
    moderate: "border-warning/30 bg-warning/5",
    danger: "border-destructive/30 bg-destructive/5",
  };

  const iconStyles = {
    safe: "text-success",
    moderate: "text-warning",
    danger: "text-destructive",
  };

  const badgeStyles = {
    safe: "bg-success/20 text-success",
    moderate: "bg-warning/20 text-warning",
    danger: "bg-destructive/20 text-destructive",
  };

  return (
    <Card className={cn("border-2 transition-all hover:shadow-lg", severityStyles[severity])}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn("p-2 rounded-lg bg-card/50", iconStyles[severity])}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-semibold text-sm">{title}</h4>
              <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", badgeStyles[severity])}>
                {severity === "safe" ? "Low" : severity === "moderate" ? "Medium" : "High"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InterventionCard;
