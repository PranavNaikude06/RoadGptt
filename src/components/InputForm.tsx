import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface FormData {
  roadType: string;
  trafficLevel: string;
  lighting: string;
  accidentHistory: string;
  weather: string;
  regionType: string;
}

interface InputFormProps {
  onAnalyze: (data: FormData) => void;
  isLoading: boolean;
}

const InputForm = ({ onAnalyze, isLoading }: InputFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    roadType: "",
    trafficLevel: "",
    lighting: "",
    accidentHistory: "",
    weather: "",
    regionType: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(formData);
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isFormValid = Object.values(formData).every((value) => value !== "");

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="roadType">Road Type 🚗</Label>
        <Select value={formData.roadType} onValueChange={(value) => updateField("roadType", value)}>
          <SelectTrigger id="roadType">
            <SelectValue placeholder="Select road type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="highway">Highway</SelectItem>
            <SelectItem value="urban">Urban Street</SelectItem>
            <SelectItem value="rural">Rural Road</SelectItem>
            <SelectItem value="hill">Hill Road</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="trafficLevel">Traffic Level 🚦</Label>
        <Select value={formData.trafficLevel} onValueChange={(value) => updateField("trafficLevel", value)}>
          <SelectTrigger id="trafficLevel">
            <SelectValue placeholder="Select traffic level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="moderate">Moderate</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="severe">Severe</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lighting">Lighting Condition 💡</Label>
        <Select value={formData.lighting} onValueChange={(value) => updateField("lighting", value)}>
          <SelectTrigger id="lighting">
            <SelectValue placeholder="Select lighting condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="excellent">Excellent</SelectItem>
            <SelectItem value="average">Average</SelectItem>
            <SelectItem value="poor">Poor</SelectItem>
            <SelectItem value="none">None</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="accidentHistory">Accident History ⚠️</Label>
        <Select value={formData.accidentHistory} onValueChange={(value) => updateField("accidentHistory", value)}>
          <SelectTrigger id="accidentHistory">
            <SelectValue placeholder="Select accident history" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            <SelectItem value="minor">Minor</SelectItem>
            <SelectItem value="frequent">Frequent</SelectItem>
            <SelectItem value="major">Major</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="weather">Weather Condition ☁️</Label>
        <Select value={formData.weather} onValueChange={(value) => updateField("weather", value)}>
          <SelectTrigger id="weather">
            <SelectValue placeholder="Select weather condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="clear">Clear</SelectItem>
            <SelectItem value="rainy">Rainy</SelectItem>
            <SelectItem value="foggy">Foggy</SelectItem>
            <SelectItem value="snowy">Snowy</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="regionType">Region Type 🏙️</Label>
        <Select value={formData.regionType} onValueChange={(value) => updateField("regionType", value)}>
          <SelectTrigger id="regionType">
            <SelectValue placeholder="Select region type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="urban">Urban</SelectItem>
            <SelectItem value="semiUrban">Semi-Urban</SelectItem>
            <SelectItem value="rural">Rural</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button 
        type="submit" 
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg h-12"
        disabled={!isFormValid || isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Analyzing road data...
          </>
        ) : (
          "Analyze Safety"
        )}
      </Button>
    </form>
  );
};

export default InputForm;
