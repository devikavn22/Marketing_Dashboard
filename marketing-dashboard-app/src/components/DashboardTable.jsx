// // import React, { Fragment } from "react";
// // import { useDashboard } from "../context/DashboardContext";
// // import SortArrow from "./ui/SortArrow";

// import { useDashboard } from "../context/DashboardContext";

// // /**
// //  * Renders a table grouped by region. Region rows are collapsible (show channels when expanded).
// //  * Uses paginatedRegions from context to control which regions are shown per page.
// //  */
// // export default function DashboardTable() {
// //   const { groupedData, paginatedRegions, expandedRegions, toggleRegion, sortConfig, handleSort } = useDashboard();

// //   return (
// //     <section className="table-section">
// //       <table className="data-table" role="table" aria-label="Marketing data table">
// //         <thead>
// //           <tr>
// //             <th className="th" onClick={() => handleSort("region")}>
// //               Region <SortArrow direction={sortConfig.key === "region" ? sortConfig.direction : null} />
// //             </th>
// //             <th className="th" onClick={() => handleSort("channel")}>
// //               Channel <SortArrow direction={sortConfig.key === "channel" ? sortConfig.direction : null} />
// //             </th>
// //             <th className="th" onClick={() => handleSort("spend")}>
// //               Spend <SortArrow direction={sortConfig.key === "spend" ? sortConfig.direction : null} />
// //             </th>
// //             <th className="th" onClick={() => handleSort("impressions")}>
// //               Impressions <SortArrow direction={sortConfig.key === "impressions" ? sortConfig.direction : null} />
// //             </th>
// //             <th className="th" onClick={() => handleSort("conversions")}>
// //               Conversions <SortArrow direction={sortConfig.key === "conversions" ? sortConfig.direction : null} />
// //             </th>
// //             <th className="th" onClick={() => handleSort("clicks")}>
// //               Clicks <SortArrow direction={sortConfig.key === "clicks" ? sortConfig.direction : null} />
// //             </th>
// //           </tr>
// //         </thead>

// //         <tbody>
// //           {paginatedRegions.length === 0 && (
// //             <tr>
// //               <td colSpan="6" className="no-data">
// //                 No data to show
// //               </td>
// //             </tr>
// //           )}

// //           {paginatedRegions.map((region) => {
// //             const regionItems = groupedData[region] || [];
// //             const isExpanded = !!expandedRegions[region];

// //             // Region aggregate totals
// //             const totals = regionItems.reduce(
// //               (acc, it) => {
// //                 acc.spend += it.spend;
// //                 acc.impressions += it.impressions;
// //                 acc.conversions += it.conversions;
// //                 acc.clicks += it.clicks;
// //                 return acc;
// //               },
// //               { spend: 0, impressions: 0, conversions: 0, clicks: 0 }
// //             );

// //             return (
// //               <Fragment key={region}>
// //                 <tr className="region-row" onClick={() => toggleRegion(region)}>
// //                   <td className="td region-cell">
// //                     <button className="region-toggle" aria-expanded={isExpanded}>
// //                       {isExpanded ? "▾" : "▸"}
// //                     </button>
// //                     <span className="region-name">{region}</span>
// //                   </td>
// //                   <td className="td">—</td>
// //                   <td className="td">{`$${totals.spend.toFixed(2)}`}</td>
// //                   <td className="td">{totals.impressions.toLocaleString()}</td>
// //                   <td className="td">{totals.conversions.toLocaleString()}</td>
// //                   <td className="td">{totals.clicks.toLocaleString()}</td>
// //                 </tr>

// //                 {isExpanded &&
// //                   regionItems.map((ch) => (
// //                     <tr className="channel-row" key={ch.id}>
// //                       <td className="td indent-cell" />
// //                       <td className="td">{ch.channel}</td>
// //                       <td className="td">{`$${ch.spend.toFixed(2)}`}</td>
// //                       <td className="td">{ch.impressions.toLocaleString()}</td>
// //                       <td className="td">{ch.conversions.toLocaleString()}</td>
// //                       <td className="td">{ch.clicks.toLocaleString()}</td>
// //                     </tr>
// //                   ))}
// //               </Fragment>
// //             );
// //           })}
// //         </tbody>
// //       </table>
// //     </section>
// //   );
// // }


// export default function DashboardTable() {
//   const { paginatedData } = useDashboard();

//   // SAFETY CHECK
//   if (!Array.isArray(paginatedData)) {
//     console.error("DashboardTable expected array but got:", paginatedData);
//     return <p>No data available</p>;
//   }

//   if (paginatedData.length === 0) {
//     return <p>No rows found</p>;
//   }

//   return (
//     <table>
//       <tbody>
//         {paginatedData.map(row => (
//           <tr key={row.id}>
//             <td>{row.region}</td>
//             <td>{row.channel}</td>
//             <td>{row.spend}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }


import { useState } from "react";
import { useDashboard } from "../context/DashboardContext";

export default function DashboardTable() {
  const { filteredData } = useDashboard();
  const [expandedRegion, setExpandedRegion] = useState(null);

  const grouped = filteredData.reduce((acc, row) => {
    if (!acc[row.region]) acc[row.region] = [];
    acc[row.region].push(row);
    return acc;
  }, {});

  return (
    <div className="table-wrapper">
      <h3>Data Table</h3>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Region</th>
            <th>Channel</th>
            <th>Spend</th>
            <th>Impressions</th>
          </tr>
        </thead>

        <tbody>
          {Object.keys(grouped).map((region) => (
            <Fragment key={region}>
              <tr
                className="region-row"
                onClick={() =>
                  setExpandedRegion(expandedRegion === region ? null : region)
                }
              >
                <td colSpan={4}>{region}</td>
              </tr>

              {expandedRegion === region &&
                grouped[region].map((row) => (
                  <tr key={row.id} className="child-row">
                    <td></td>
                    <td>{row.channel}</td>
                    <td>{row.spend}</td>
                    <td>{row.impressions}</td>
                  </tr>
                ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
