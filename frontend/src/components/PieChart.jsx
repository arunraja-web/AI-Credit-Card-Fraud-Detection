import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

function Chart({ fraud, genuine }) {

  const data = [
    {
      name: "Fraud",
      value: fraud,
    },
    {
      name: "Genuine",
      value: genuine,
    },
  ];

  const COLORS = ["#ef4444", "#22c55e"];

  return (
    <div className="bg-white rounded-xl shadow p-5 mt-8">

      <h2 className="text-xl font-bold mb-4">
        Fraud Analysis
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default Chart;