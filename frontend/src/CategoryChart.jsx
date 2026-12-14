import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function CategoryChart({ stats }) {

  const data = [
    {
      name: "Career",
      value: stats.career,
    },
    {
      name: "Education",
      value: stats.education,
    },
    {
      name: "Mental Health",
      value: stats.mental_health,
    },
    {
      name: "Relationship",
      value: stats.relationship,
    },
  ];

  const COLORS = [
    "#2563eb",
    "#22c55e",
    "#ef4444",
    "#a855f7",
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
                key={`cell-${index}`}
                fill={
                  COLORS[
                    index %
                      COLORS.length
                  ]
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

export default CategoryChart;