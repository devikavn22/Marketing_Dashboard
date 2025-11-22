
// import { createContext, useContext, useState, useMemo, useCallback } from "react";
// // import dashboard_data from "../data/dashboard_data.json";
// import { dashboard_data } from "../data/dashboard_data.js";

// import { calculateMetrics } from "../utils/calculateMetrics";

// export const DashboardContext = createContext();
// const PAGE_SIZE = 15;

// export const DashboardProvider = ({ children }) => {
//   const [data] = useState(dashboard_data);
//   const [sortConfig, setSortConfig] = useState({ key: 'region', direction: 'ascending' });
//   const [filters, setFilters] = useState({ region: '', channel: '' });
//   const [currentPage, setCurrentPage] = useState(1);
//   const [expandedRegions, setExpandedRegions] = useState({});

//   // Filtering
//   const filteredData = useMemo(() => {
//     return data.filter(item => {
//       const regionMatch = item.region.toLowerCase().includes(filters.region.toLowerCase());
//       const channelMatch = item.channel.toLowerCase().includes(filters.channel.toLowerCase());
//       return regionMatch && channelMatch;
//     });
//   }, [data, filters]);

//   // Sorting
//   const sortedData = useMemo(() => {
//     let sortableItems = [...filteredData];
//     if (sortConfig.key) {
//       sortableItems.sort((a, b) => {
//         const key = sortConfig.key;
//         if (a[key] < b[key]) return sortConfig.direction === "ascending" ? -1 : 1;
//         if (a[key] > b[key]) return sortConfig.direction === "ascending" ? 1 : -1;
//         return 0;
//       });
//     }
//     return sortableItems;
//   }, [filteredData, sortConfig]);

//   // Grouping
//   const groupedData = useMemo(() => {
//     const groups = {};
//     sortedData.forEach(item => {
//       const region = item.region;
//       if (!groups[region]) {
//         groups[region] = {
//           region, items: [],
//           spend: 0, impressions: 0, conversions: 0, clicks: 0
//         };
//       }
//       groups[region].items.push(item);
//       groups[region].spend += item.spend;
//       groups[region].impressions += item.impressions;
//       groups[region].conversions += item.conversions;
//       groups[region].clicks += item.clicks;
//     });

//     const regionArray = Object.values(groups);

//     if (['spend', 'impressions', 'conversions', 'clicks'].includes(sortConfig.key)) {
//       regionArray.sort((a, b) => {
//         if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "ascending" ? -1 : 1;
//         if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "ascending" ? 1 : -1;
//         return 0;
//       });
//     }

//     return regionArray;
//   }, [sortedData, sortConfig]);

//   // Pagination
//   const totalPages = Math.ceil(groupedData.length / PAGE_SIZE);
//   const paginatedData = useMemo(() => {
//     const start = (currentPage - 1) * PAGE_SIZE;
//     return groupedData.slice(start, start + PAGE_SIZE);
//   }, [groupedData, currentPage]);

//   // KPIs
//   const globalMetrics = useMemo(() => calculateMetrics(filteredData), [filteredData]);

//   // Handlers
//   const requestSort = useCallback((key) => {
//     let direction = "ascending";
//     if (sortConfig.key === key && sortConfig.direction === "ascending") {
//       direction = "descending";
//     }
//     setSortConfig({ key, direction });
//   }, [sortConfig]);

//   const handleFilterChange = useCallback((key, value) => {
//     setFilters(prev => ({ ...prev, [key]: value }));
//     setCurrentPage(1);
//   }, []);

//   const handlePageChange = useCallback((page) => {
//     setCurrentPage(page);
//   }, []);

//   const toggleRegion = useCallback((region) => {
//     setExpandedRegions(prev => ({
//       ...prev,
//       [region]: !prev[region]
//     }));
//   }, []);

//   const value = useMemo(() => ({
//     paginatedData, globalMetrics, sortConfig, filters, currentPage, totalPages,
//     expandedRegions, requestSort, handleFilterChange, handlePageChange,
//     toggleRegion, groupedData
//   }), [
//     paginatedData, globalMetrics, sortConfig, filters, currentPage, totalPages,
//     expandedRegions, requestSort, handleFilterChange, handlePageChange,
//     toggleRegion, groupedData
//   ]);

//   return (
//     <DashboardContext.Provider value={value}>
//       {children}
//     </DashboardContext.Provider>
//   );
// };

// export const useDashboard = () => useContext(DashboardContext);


import { createContext, useContext, useState, useMemo } from "react";
import { marketingData } from "../data/marketingData";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [regionFilter, setRegionFilter] = useState("");
  const [channelFilter, setChannelFilter] = useState("");

  // ---- Filtered Data ----
  const filteredData = useMemo(() => {
    return marketingData.filter((item) => {
      const matchesRegion = regionFilter
        ? item.region.toLowerCase().includes(regionFilter.toLowerCase())
        : true;

      const matchesChannel = channelFilter
        ? item.channel.toLowerCase().includes(channelFilter.toLowerCase())
        : true;

      return matchesRegion && matchesChannel;
    });
  }, [regionFilter, channelFilter]);

  // ---- KPI Values ----
  const totalSpend = filteredData.reduce((acc, cur) => acc + cur.spend, 0);
  const totalImpressions = filteredData.reduce(
    (acc, cur) => acc + cur.impressions,
    0
  );

  return (
    <DashboardContext.Provider
      value={{
        filteredData,
        regionFilter,
        setRegionFilter,
        channelFilter,
        setChannelFilter,
        totalSpend,
        totalImpressions,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
