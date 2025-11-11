import { PieChart, Pie, Cell, Tooltip } from "recharts";
import "./_ProgressChart.scss"

export const ProgressChart: React.FC<{ progress: number }> = ({ progress }) => {
  const data = [
    { name: "Completed", value: Number(progress.toFixed(2)) },
    { name: "Remaining", value: Number((100 - progress).toFixed(2)) },
  ];

  const COLORS = ["#3b82f6", "#e2e8f0"];

  return (
    <div className="progress-chart">
  <PieChart width={200} height={200}>
    <Pie
      dataKey="value"
      data={data}
      cx="50%"
      cy="50%"
      outerRadius={80}
      label
    >
      {data.map((entry, i) => (
        <Cell key={i} fill={COLORS[i % COLORS.length]} />
      ))}
    </Pie>

    {/* ✅ Custom tooltip with 2 decimal places */}
    <Tooltip
      formatter={(value: number) => `${value.toFixed(2)}%`}
      labelStyle={{ color: "#333", fontWeight: 600 }}
      contentStyle={{
        backgroundColor: "#fff",
        borderRadius: "8px",
        border: "1px solid #ddd",
        fontSize: "0.9rem",
      }}
    />
  </PieChart>
</div>
  );
};
