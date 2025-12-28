import { cn } from "@/lib/utils";
import { 
  Lightbulb, 
  Clock, 
  BookOpen, 
  Target, 
  AlertTriangle,
  CheckCircle,
  TrendingUp
} from "lucide-react";

interface StudentData {
  studyHours: number;
  attendance: number;
  assignmentScore: number;
  pastGrades: number;
}

interface SuggestionsProps {
  studentData: StudentData | null;
  predictedGPA: number | null;
}

interface Suggestion {
  icon: typeof Lightbulb;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

export function Suggestions({ studentData, predictedGPA }: SuggestionsProps) {
  const getSuggestions = (): Suggestion[] => {
    if (!studentData) return [];

    const suggestions: Suggestion[] = [];

    if (studentData.studyHours < 4) {
      suggestions.push({
        icon: Clock,
        title: "Increase Study Hours",
        description: `Current: ${studentData.studyHours}hrs/day. Aim for at least 4-5 hours of focused study daily.`,
        priority: "high",
      });
    }

    if (studentData.attendance < 80) {
      suggestions.push({
        icon: BookOpen,
        title: "Improve Attendance",
        description: `Current: ${studentData.attendance}%. Regular class attendance is crucial for better understanding.`,
        priority: "high",
      });
    }

    if (studentData.assignmentScore < 70) {
      suggestions.push({
        icon: Target,
        title: "Focus on Assignments",
        description: `Current: ${studentData.assignmentScore}%. Complete all assignments on time and seek help when needed.`,
        priority: "medium",
      });
    }

    if (studentData.pastGrades < 75) {
      suggestions.push({
        icon: TrendingUp,
        title: "Review Past Material",
        description: `Strengthen foundations by reviewing topics from previous semesters.`,
        priority: "medium",
      });
    }

    if (suggestions.length === 0) {
      suggestions.push({
        icon: CheckCircle,
        title: "Great Progress!",
        description: "Keep up the excellent work. Consider challenging yourself with advanced topics.",
        priority: "low",
      });
    }

    return suggestions;
  };

  const suggestions = getSuggestions();

  const priorityStyles = {
    high: "border-l-destructive bg-destructive/5",
    medium: "border-l-warning bg-warning/5",
    low: "border-l-success bg-success/5",
  };

  const priorityIcons = {
    high: AlertTriangle,
    medium: Target,
    low: CheckCircle,
  };

  return (
    <div className="glass-card rounded-xl p-6 animate-fade-up" style={{ animationDelay: "400ms" }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg gradient-accent">
          <Lightbulb className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Smart Suggestions</h2>
          <p className="text-sm text-muted-foreground">AI-powered recommendations</p>
        </div>
      </div>

      {!studentData ? (
        <div className="text-center py-8">
          <Lightbulb className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">
            Submit student data to get personalized suggestions
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {suggestions.map((suggestion, index) => {
            const PriorityIcon = priorityIcons[suggestion.priority];
            return (
              <div
                key={index}
                className={cn(
                  "p-4 rounded-lg border-l-4 transition-all hover:shadow-md",
                  priorityStyles[suggestion.priority]
                )}
              >
                <div className="flex items-start gap-3">
                  <suggestion.icon className="h-5 w-5 text-foreground mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{suggestion.title}</h4>
                      <PriorityIcon className={cn(
                        "h-4 w-4",
                        suggestion.priority === "high" && "text-destructive",
                        suggestion.priority === "medium" && "text-warning",
                        suggestion.priority === "low" && "text-success"
                      )} />
                    </div>
                    <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}