import { useEffect, useState } from "react";
import API from "../api";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement
);

export default function TeacherDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/analytics").then(res => setData(res.data));
  }, []);

  if (!data) {
    return <div className="text-center mt-10">Loading analytics...</div>;
  }

  return (
    <div className="space-y-10">

      <h2 className="text-2xl font-bold">Teacher Dashboard</h2>

      <div className="grid md:grid-cols-2 gap-8">

<div className="bg-white p-6 rounded shadow">
  <h3 className="font-semibold mb-4">Views Per Article</h3>

  <div className="relative h-72">
    <Bar
      data={{
        labels: data.viewsPerArticle.map(v => v._id),
        datasets: [{
          label: "Views",
          data: data.viewsPerArticle.map(v => v.totalViews),
          backgroundColor: [
  "#3b82f6",
]
        }]
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false
      }}
    />
  </div>
</div>

<div className="bg-white p-6 rounded shadow">
  <h3 className="font-semibold mb-4">Category Distribution</h3>

  <div className="relative h-72">
    <Pie
      data={{
        labels: data.categoryStats.map(c => c._id),
        datasets: [{
          data: data.categoryStats.map(c => c.totalViews),
           backgroundColor: [
      "#3b82f6", // blue
      "#10b981", // green
      "#f59e0b", // yellow
      "#ef4444", // red
      "#8b5cf6", // purple
      "#06b6d4"  // cyan
    ],
    borderWidth: 1
        }]
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false
      }}
    />
  </div>
</div>

      </div>

<div className="bg-white p-6 rounded shadow">
  <h3 className="font-semibold mb-4">Daily Reading Trend</h3>

  <div className="relative h-72">
    <Line
      data={{
        labels: data.dailyTrend.map(d => d._id),
        datasets: [{
          label: "Daily Views",
          data: data.dailyTrend.map(d => d.totalViews),
               borderColor: "#3b82f6",
backgroundColor: "rgba(59,130,246,0.2)",
fill: true,
tension: 0.4,
        }]
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false
      }}
    />
  </div>
</div>

    </div>
  );
}