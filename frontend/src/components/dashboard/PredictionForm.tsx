import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator, BookOpen, Clock, Award, TrendingUp } from "lucide-react";

interface StudentData {
  studyHours: number;
  attendance: number;
  assignmentScore: number;
  pastGrades: number;
}

interface PredictionFormProps {
  onPredict: (data: StudentData, predictedGPA: number) => void;
}

export function PredictionForm({ onPredict }: PredictionFormProps) {
  const [formData, setFormData] = useState<StudentData>({
    studyHours: 5,
    attendance: 85,
    assignmentScore: 75,
    pastGrades: 70,
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulated ML prediction (weighted formula)
    const predictedGPA = Math.min(4.0, Math.max(0,
      (formData.studyHours * 0.15) +
      (formData.attendance * 0.025) +
      (formData.assignmentScore * 0.015) +
      (formData.pastGrades * 0.015)
    ));
    
    onPredict(formData, Number(predictedGPA.toFixed(2)));
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-6 animate-fade-up">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg gradient-primary">
          <Calculator className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Student Input</h2>
          <p className="text-sm text-muted-foreground">Enter student performance metrics</p>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-foreground">
              <Clock className="h-4 w-4 text-accent" />
              Daily Study Hours
            </Label>
            <span className="text-sm font-semibold text-accent">{formData.studyHours} hrs</span>
          </div>
          <Slider
            value={[formData.studyHours]}
            onValueChange={([value]) => setFormData({ ...formData, studyHours: value })}
            max={12}
            min={0}
            step={0.5}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-foreground">
              <BookOpen className="h-4 w-4 text-accent" />
              Attendance Rate
            </Label>
            <span className="text-sm font-semibold text-accent">{formData.attendance}%</span>
          </div>
          <Slider
            value={[formData.attendance]}
            onValueChange={([value]) => setFormData({ ...formData, attendance: value })}
            max={100}
            min={0}
            step={1}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-foreground">
              <Award className="h-4 w-4 text-accent" />
              Assignment Score
            </Label>
            <span className="text-sm font-semibold text-accent">{formData.assignmentScore}%</span>
          </div>
          <Slider
            value={[formData.assignmentScore]}
            onValueChange={([value]) => setFormData({ ...formData, assignmentScore: value })}
            max={100}
            min={0}
            step={1}
            className="cursor-pointer"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2 text-foreground">
              <TrendingUp className="h-4 w-4 text-accent" />
              Past Grades Average
            </Label>
            <span className="text-sm font-semibold text-accent">{formData.pastGrades}%</span>
          </div>
          <Slider
            value={[formData.pastGrades]}
            onValueChange={([value]) => setFormData({ ...formData, pastGrades: value })}
            max={100}
            min={0}
            step={1}
            className="cursor-pointer"
          />
        </div>
      </div>

      <Button 
        type="submit"
        disabled={isLoading}
        className="w-full gradient-accent text-accent-foreground font-semibold py-6 text-base hover:opacity-90 transition-all duration-100 shadow-lg active:translate-y-1 active:shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Calculator className="mr-2 h-5 w-5" />
        {isLoading ? "Predicting…" : "Predict GPA"}
      </Button>
    </form>
  );
}