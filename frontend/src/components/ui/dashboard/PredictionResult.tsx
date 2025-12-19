import { cn } from "@/lib/utils";
import { GraduationCap, Target, TrendingUp } from "lucide-react";

interface PredictionResultProps {
  predictedGPA: number | null;
  actualGPA?: number;
}

export function PredictionResult({ predictedGPA, actualGPA = 3.2 }: PredictionResultProps) {
  if (predictedGPA === null) {
    return (
      <div className="glass-card rounded-xl p-6 animate-fade-up flex flex-col items-center justify-center min-h-[280px]">
        <div className="p-4 rounded-full bg-muted mb-4">
          <Target className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold font-display text-foreground mb-2">
          No Prediction Yet
        </h3>
        <p className="text-sm text-muted-foreground text-center">
          Enter student data and click "Predict GPA" to see results
        </p>
      </div>
    );
  }

  const getGPAStatus = (gpa: number) => {
    if (gpa >= 3.7) return { label: "Excellent", color: "text-success" };
    if (gpa >= 3.0) return { label: "Good", color: "text-accent" };
    if (gpa >= 2.0) return { label: "Average", color: "text-warning" };
    return { label: "Needs Improvement", color: "text-destructive" };
  };

  const status = getGPAStatus(predictedGPA);
  const percentage = (predictedGPA / 4.0) * 100;

  return (
    <div className="glass-card rounded-xl p-6 animate-scale-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg gradient-accent">
          <GraduationCap className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Prediction Result</h2>
          <p className="text-sm text-muted-foreground">ML-based GPA prediction</p>
        </div>
      </div>

      <div className="text-center py-6">
        <div className="relative inline-flex items-center justify-center">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-muted"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${percentage * 3.52} 352`}
              className="text-accent transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold font-display text-foreground">
              {predictedGPA.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">out of 4.0</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mb-6">
        <TrendingUp className={cn("h-5 w-5", status.color)} />
        <span className={cn("text-lg font-semibold", status.color)}>
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-muted rounded-lg p-4 text-center">
          <p className="text-2xl font-bold font-display text-foreground">{predictedGPA.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">Predicted GPA</p>
        </div>
        <div className="bg-muted rounded-lg p-4 text-center">
          <p className="text-2xl font-bold font-display text-foreground">{actualGPA.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">Current Avg</p>
        </div>
      </div>
    </div>
  );
}
