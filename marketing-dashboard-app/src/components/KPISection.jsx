// // import React from "react";
// // import { useDashboard } from "../context/DashboardContext";
// // import './../style.css'

// // export default function KPISection() {
// //   const { globalMetrics } = useDashboard();

// //   if (!globalMetrics) return null;

// //   return (
// //     <div style={styles.container}>
// //       <div style={styles.card}>
// //         <h3>Total Spend</h3>
// //         <p>{globalMetrics.spend?.toLocaleString() || 0}</p>
// //       </div>

// //       <div style={styles.card}>
// //         <h3>Total Impressions</h3>
// //         <p>{globalMetrics.impressions?.toLocaleString() || 0}</p>
// //       </div>

// //       <div style={styles.card}>
// //         <h3>Total Conversions</h3>
// //         <p>{globalMetrics.conversions?.toLocaleString() || 0}</p>
// //       </div>

// //       <div style={styles.card}>
// //         <h3>CTR</h3>
// //         <p>{globalMetrics.ctr || 0}%</p>
// //       </div>
// //     </div>
// //   );
// // }


// import React from "react";
// import { useDashboard } from "../context/DashboardContext";
// import "../styles.css";

// export default function KPISection() {
//   const { globalMetrics } = useDashboard();

//   if (!globalMetrics) return null;

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h3>Total Spend </h3>
//         <p>{globalMetrics.spend?.toLocaleString() || 0}</p>
//       </div>

//       <div style={styles.card}>
//         <h3>Total Impressions</h3>
//         <p>{globalMetrics.impressions?.toLocaleString() || 0}</p>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: { display: "flex", gap: "20px", marginBottom: "20px" },
//   card: {
//     padding: "20px",
//     background: "#fff",
//     borderRadius: "8px",
//     boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
//   },
// };


import { useDashboard } from "../context/DashboardContext";

export default function KPISection() {
  const { totalSpend, totalImpressions } = useDashboard();

  return (
    <div className="kpi-grid">
      <div className="kpi-card">
        <h3>Total Spend</h3>
        <p>{totalSpend.toLocaleString()}</p>
      </div>

      <div className="kpi-card">
        <h3>Total Impressions</h3>
        <p>{totalImpressions.toLocaleString()}</p>
      </div>
    </div>
  );
}
