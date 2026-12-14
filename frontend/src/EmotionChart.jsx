import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function EmotionChart({ stats }) {

  const data = [
    {
      name: "Fear",
      value: stats.fear
    },
    {
      name: "Sadness",
      value: stats.sadness
    },
    {
      name: "Anger",
      value: stats.anger
    },
    {
      name: "Joy",
      value: stats.joy
    }
  ];

  const COLORS = [
    "#ef4444",
    "#3b82f6",
    "#f59e0b",
    "#22c55e"
  ];

  return (
    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <PieChart>

        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label
        >
          {data.map(
            (
              entry,
              index
            ) => (
              <Cell
                key={index}
                fill={
                  COLORS[index]
                }
              />
            )
          )}
        </Pie>

        <Tooltip />

        <Legend />

      </PieChart>
    </ResponsiveContainer>
  );
}

export default EmotionChart;