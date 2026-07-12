import { useState } from "react";

function PredictionTable({ result }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  if (!result) return null;

  let filtered = result.Results.filter((item) => {
    const matchSearch = item.Transaction
      .toString()
      .includes(search);

    const matchFilter =
      filter === "All"
        ? true
        : item.Prediction === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

        <input
          type="text"
          placeholder="Search Transaction ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:w-80"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option>All</option>
          <option>Fraud</option>
          <option>Genuine</option>
        </select>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-3 text-left">
                Transaction
              </th>

              <th className="p-3 text-left">
                Prediction
              </th>

              <th className="p-3 text-left">
                Confidence
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.slice(0, 50).map((item, index) => (

              <tr
                key={index}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-3">
                  {item.Transaction}
                </td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      item.Prediction === "Fraud"
                        ? "bg-red-600"
                        : "bg-green-600"
                    }`}
                  >
                    {item.Prediction}
                  </span>

                </td>

                <td>

                  {item.Confidence}%

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default PredictionTable;