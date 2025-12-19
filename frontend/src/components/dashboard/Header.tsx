import { GraduationCap } from "lucide-react";

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-3">
        <GraduationCap size={32} />
        <div>
          <h1 className="text-3xl font-bold">Student Performance Predictor</h1>
          <p className="text-blue-100 mt-1">Predict and improve your academic performance</p>
        </div>
      </div>
    </header>
  );
}
