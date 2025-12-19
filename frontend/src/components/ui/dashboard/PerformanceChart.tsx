import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from "recharts";
import { BarChart3 } from "lucide-react";

const mockData = [
  { month: "Jan", actual: 75, predicted: 72 },
  { month: "Feb", actual: 78, predicted: 76 },
  { month: "Mar", actual: 72, predicted: 74 },
  { month: "Apr", actual: 80, predicted: 79 },
  { month: "May", actual: 85, predicted: 82 },
  { month: "Jun", actual: 82, predicted: 84 },
];

interface PerformanceChartProps {
  predictedGPA: number | null;
}

export function PerformanceChart({ predictedGPA }: PerformanceChartProps) {
  const chartData = predictedGPA 
    ? [...mockData, { month: "Now", actual: 80, predicted: predictedGPA * 25 }]
    : mockData;

  return (
    <div className="glass-card rounded-xl p-6 animate-fade-up" style={{ animationDelay: "200ms" }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg gradient-primary">
          <BarChart3 className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Performance Comparison</h2>
          <p className="text-sm text-muted-foreground">Actual vs Predicted Performance (%)</p>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="month" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
            />
            <Legend />
            <Bar 
              dataKey="actual" 
              name="Actual" 
              fill="hsl(var(--primary))" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="predicted" 
              name="Predicted" 
              fill="hsl(var(--accent))" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TrendChart() {
  const trendData = [
    { week: "W1", gpa: 2.8 },
    { week: "W2", gpa: 2.9 },
    { week: "W3", gpa: 3.1 },
    { week: "W4", gpa: 3.0 },
    { week: "W5", gpa: 3.2 },
    { week: "W6", gpa: 3.4 },
    { week: "W7", gpa: 3.3 },
    { week: "W8", gpa: 3.5 },
  ];

  return (
    <div className="glass-card rounded-xl p-6 animate-fade-up" style={{ animationDelay: "300ms" }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg gradient-accent">
          <BarChart3 className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">GPA Trend</h2>
          <p className="text-sm text-muted-foreground">Weekly progress overview</p>
        </div>
      </div>

      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="week" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[2, 4]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Line 
              type="monotone" 
              dataKey="gpa" 
              stroke="hsl(var(--accent))" 
              strokeWidth={3}
              dot={{ fill: "hsl(var(--accent))", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "hsl(var(--accent))" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
