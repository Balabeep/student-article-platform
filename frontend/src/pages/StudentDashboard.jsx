import { useEffect, useState } from "react";
import API from "../api";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function StudentDashboard() {
  const [highlights, setHighlights] = useState([]);

  useEffect(() => {
    API.get("/student/highlights")
      .then(res => setHighlights(res.data));
  }, []);

  // 🔥 Group highlights by article
  const grouped = highlights.reduce((acc, h) => {
    const title = h.articleId.title;
    acc[title] = (acc[title] || 0) + 1;
    return acc;
  }, {});

  const chartData = {
    labels: Object.keys(grouped),
    datasets: [{
      data: Object.values(grouped),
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
  };

  return (
    <div className="space-y-8">

      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-2xl font-bold mb-6">
          Your Highlights
        </h3>

        {highlights.length === 0 ? (
          <p className="text-gray-500">
            No highlights yet. Start reading articles!
          </p>
        ) : (
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">Article</th>
                <th className="p-2 border">Text</th>
                <th className="p-2 border">Note</th>
              </tr>
            </thead>
            <tbody>
              {highlights.map(h => (
                <tr key={h._id} className="hover:bg-gray-100">
                  <td className="p-2 border">{h.articleId.title}</td>
                  <td className="p-2 border">{h.text}</td>
                  <td className="p-2 border">{h.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 📊 Chart Section */}
      {highlights.length > 0 && (
<div className="bg-white p-6 rounded shadow">
  <h3 className="font-semibold mb-4">
    Highlights Distribution
  </h3>

  <div className="relative h-72">
    <Pie
      data={chartData}
      options={{
        responsive: true,
        maintainAspectRatio: false
      }}
    />
  </div>
</div>
      )}

    </div>
  );
}