import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { PredictionForm } from "@/components/ui/dashboard/PredictionForm";
import { PredictionResult } from "@/components/ui/dashboard/PredictionResult";
import { PerformanceChart, TrendChart } from "@/components/ui/dashboard/PerformanceChart";
import { Suggestions } from "@/components/ui/dashboard/Suggestions";
import { Users, TrendingUp, Award, BookOpen } from "lucide-react";

interface StudentData {
  studyHours: number;
  attendance: number;
  assignmentScore: number;
  pastGrades: number;
}

const Index = () => {
  const [predictedGPA, setPredictedGPA] = useState<number | null>(null);
  const [studentData, setStudentData] = useState<StudentData | null>(null);

  const handlePredict = (data: StudentData, gpa: number) => {
    setStudentData(data);
    setPredictedGPA(gpa);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Students"
            value="1,248"
            icon={<Users className="h-6 w-6" />}
            trend={12}
          />
          <StatsCard
            title="Avg. Prediction Accuracy"
            value="94.2%"
            icon={<TrendingUp className="h-6 w-6" />}
            trend={3}
          />
          <StatsCard
            title="Top Performers"
            value="156"
            icon={<Award className="h-6 w-6" />}
            trend={8}
          />
          <StatsCard
            title="Avg. Study Hours"
            value="5.2 hrs"
            icon={<BookOpen className="h-6 w-6" />}
          />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <PredictionForm onPredict={handlePredict} />
          </div>
          <div className="lg:col-span-1">
            <PredictionResult predictedGPA={predictedGPA} />
          </div>
          <div className="lg:col-span-1">
            <Suggestions studentData={studentData} predictedGPA={predictedGPA} />
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceChart predictedGPA={predictedGPA} />
          <TrendChart />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            Student Performance & GPA Predictor — Powered by ML regression models
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Index;
