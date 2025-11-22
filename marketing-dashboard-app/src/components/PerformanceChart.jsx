// // import React, { useMemo } from "react";
// // import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
// // import { useDashboard } from "../context/DashboardContext";

// // /**
// //  * Aggregates spend/conversions per channel and renders a bar chart.
// //  */
// // export default function PerformanceChart() {
// //   const { groupedData } = useDashboard();

// //   const data = useMemo(() => {
// //     const map = {};
// //     Object.values(groupedData).forEach((items) => {
// //       items.forEach((it) => {
// //         if (!map[it.channel]) map[it.channel] = { spend: 0, conversions: 0, name: it.channel };
// //         map[it.channel].spend += it.spend;
// //         map[it.channel].conversions += it.conversions;
// //       });
// //     });
// //     return Object.keys(map).map((k) => ({ name: k, spend: +map[k].spend.toFixed(2), conversions: map[k].conversions }));
// //   }, [groupedData]);

// //   return (
// //     <section className="chart-section">
// //       <h3 className="chart-title">Performance Insights — Channel Overview</h3>
// //       <div className="chart-wrapper">
// //         <ResponsiveContainer width="100%" height={320}>
// //           <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
// //             <CartesianGrid strokeDasharray="3 3" />
// //             <XAxis dataKey="name" tick={{ fontSize: 12 }} />
// //             <YAxis />
// //             <Tooltip />
// //             <Legend />
// //             <Bar dataKey="spend" name="Total Spend" />
// //             <Bar dataKey="conversions" name="Conversions" />
// //           </BarChart>
// //         </ResponsiveContainer>
// //       </div>
// //     </section>
// //   );
// // }


// import { useDashboard } from "../context/DashboardContext";

// export default function PerformanceChart() {
//   const { paginatedData } = useDashboard();

//   // FIX: ensure paginatedData is an array
//   if (!Array.isArray(paginatedData)) {
//     console.error("PerformanceChart expected array but got:", paginatedData);
//     return <p>No data available for chart.</p>;
//   }

//   const items = paginatedData;

//   const chartData = items.map(item => ({
//     channel: item.channel,
//     clicks: item.clicks,
//     conversions: item.conversions,
//   }));

//   return (
//     <div>
//       <h3>Performance Chart</h3>
//       {/* your recharts code here */}
//     </div>
//   );
// }
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useDashboard } from "../context/DashboardContext";

export default function PerformanceChart() {
  const { filteredData } = useDashboard();

  return (
    <div className="chart-container">
      <h3>Performance Chart</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={filteredData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="region" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="impressions" stroke="blue" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
