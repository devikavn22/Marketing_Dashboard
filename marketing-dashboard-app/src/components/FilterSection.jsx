// // import React from "react";
// // import { useDashboard } from "../context/DashboardContext";

// // export  function FilterSection() {
// //   const { filters, handleFilterChange, handleClearFilters, groupedData } = useDashboard();

// //   // build options from groupedData
// //   const regions = Object.keys(groupedData);
// //   const channelsSet = new Set();
// //   regions.forEach((r) => groupedData[r].forEach((it) => channelsSet.add(it.channel)));
// //   const channels = Array.from(channelsSet).sort();

// //   return (
// //     <section className="filter-section">
// //       <div className="filter-field">
// //         <label className="filter-label">Region</label>
// //         <select
// //           className="filter-select"
// //           name="region"
// //           value={filters.region}
// //           onChange={(e) => handleFilterChange("region", e.target.value)}
// //         >
// //           <option value="">All Regions</option>
// //           {regions.map((r) => (
// //             <option key={r} value={r}>
// //               {r}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       <div className="filter-field">
// //         <label className="filter-label">Channel</label>
// //         <select
// //           className="filter-select"
// //           name="channel"
// //           value={filters.channel}
// //           onChange={(e) => handleFilterChange("channel", e.target.value)}
// //         >
// //           <option value="">All Channels</option>
// //           {channels.map((c) => (
// //             <option key={c} value={c}>
// //               {c}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       <div className="filter-actions">
// //         <button className="btn btn-ghost" onClick={handleClearFilters}>
// //           Reset
// //         </button>
// //       </div>
// //     </section>
// //   );
// // }


// import React from "react";
// import { useDashboard } from "../context/DashboardContext";

// export default function FilterSection() {
//   const { filters, handleFilterChange } = useDashboard();

//   return (
//     <div className="filter-section">
//       <input
//         placeholder="Filter by region"
//         value={filters.region}
//         onChange={(e) => handleFilterChange("region", e.target.value)}
//       />

//       <input
//         placeholder="Filter by channel"
//         value={filters.channel}
//         onChange={(e) => handleFilterChange("channel", e.target.value)}
//       />
//     </div>
//   );
// }


import { useDashboard } from "../context/DashboardContext";
import Input from "./ui/Input";

export default function FilterSection() {
  const { regionFilter, setRegionFilter, channelFilter, setChannelFilter } =
    useDashboard();

  return (
    <div className="filter-section">
      <Input
        value={regionFilter}
        placeholder="Filter by region"
        onChange={(e) => setRegionFilter(e.target.value)}
      />

      <Input
        value={channelFilter}
        placeholder="Filter by channel"
        onChange={(e) => setChannelFilter(e.target.value)}
      />
    </div>
  );
}
