// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React, { useState, useEffect, useMemo, useCallback, createContext, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

// --- I. Data Loading (Simulating the 5000 records using the structure from your JSON) ---

// NOTE ON DATA SOURCE:
// We are simulating the 'dashboard_data' constant that you created and exported.
// Since direct file import is not possible in this single-file environment, we continue
// to use a synthetic generator that mimics the structure and volume (5000+ records)
// of your uploaded JSON file ('1. marketing_dashboard_data.json') to effectively
// test the performance of the dashboard at scale.

const CHANNELS = ['TikTok', 'Pinterest', 'Snapchat', 'Google', 'Facebook', 'Twitter', 'Reddit'];
const REGIONS = ['Europe', 'South America', 'Asia', 'Australia', 'North America'];

const generateMarketingData = (count) => {
  const data = [];
  for (let i = 1; i <= count; i++) {
    const spend = parseFloat((Math.random() * 10000).toFixed(2));
    const impressions = Math.floor(Math.random() * 900000) + 100000;
    const conversions = Math.floor(Math.random() * 2000) + 100;
    const clicks = Math.floor(Math.random() * 45000) + 5000;

    data.push({
      id: i,
      channel: CHANNELS[Math.floor(Math.random() * CHANNELS.length)],
      region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
      spend: spend,
      impressions: impressions,
      conversions: conversions,
      clicks: clicks,
    });
  }
  return data;
};

// Global Data Store - Renamed to 'dashboard_data' as requested.
const dashboard_data = generateMarketingData(5000);

// Helper function for calculations
const calculateMetrics = (data) => {
  const totalSpend = data.reduce((sum, item) => sum + item.spend, 0);
  const totalImpressions = data.reduce((sum, item) => sum + item.impressions, 0);
  const totalConversions = data.reduce((sum, item) => sum + item.conversions, 0);
  const totalClicks = data.reduce((sum, item) => sum + item.clicks, 0);

  const CTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
  const CVR = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;
  const CPA = totalConversions > 0 ? totalSpend / totalConversions : 0;

  return {
    totalSpend: totalSpend.toFixed(2),
    totalImpressions: totalImpressions.toLocaleString(),
    totalConversions: totalConversions.toLocaleString(),
    totalClicks: totalClicks.toLocaleString(),
    CTR: CTR.toFixed(2) + '%',
    CVR: CVR.toFixed(2) + '%',
    CPA: CPA > 0 ? '$' + CPA.toFixed(2) : 'N/A',
  };
};

// --- II. Dashboard Context (State Management) ---

const DashboardContext = createContext();

const PAGE_SIZE = 15;

const DashboardProvider = ({ children }) => {
  // Use the requested data constant: dashboard_data
  const [data] = useState(dashboard_data); 
  const [sortConfig, setSortConfig] = useState({ key: 'region', direction: 'ascending' });
  const [filters, setFilters] = useState({ region: '', channel: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRegions, setExpandedRegions] = useState({});

  // 1. Memoized Filtering (Performance Optimization)
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const regionMatch = item.region.toLowerCase().includes(filters.region.toLowerCase());
      const channelMatch = item.channel.toLowerCase().includes(filters.channel.toLowerCase());
      return regionMatch && channelMatch;
    });
  }, [data, filters]);

  // 2. Memoized Sorting (Performance Optimization)
  const sortedData = useMemo(() => {
    let sortableItems = [...filteredData];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        const key = sortConfig.key;
        if (a[key] < b[key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[key] > b[key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);

  // 3. Memoized Grouping and Table Structure (Nested/Collapsible Requirement)
  const groupedData = useMemo(() => {
    const groups = {};
    sortedData.forEach(item => {
      const region = item.region;
      if (!groups[region]) {
        groups[region] = {
          region,
          items: [],
          spend: 0,
          impressions: 0,
          conversions: 0,
          clicks: 0
        };
      }
      groups[region].items.push(item);
      groups[region].spend += item.spend;
      groups[region].impressions += item.impressions;
      groups[region].conversions += item.conversions;
      groups[region].clicks += item.clicks;
    });

    // Convert to array and sort regions based on the sortConfig key
    const regionArray = Object.values(groups);

    // If sorting by a numerical key, we use the aggregate sum
    if (['spend', 'impressions', 'conversions', 'clicks'].includes(sortConfig.key)) {
      regionArray.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return regionArray;
  }, [sortedData, sortConfig]);

  // Pagination logic based on the top-level regions
  const totalPages = Math.ceil(groupedData.length / PAGE_SIZE);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return groupedData.slice(start, end);
  }, [groupedData, currentPage]);

  // 4. Memoized Totals (KPIs)
  const globalMetrics = useMemo(() => calculateMetrics(filteredData), [filteredData]);

  // Handlers wrapped in useCallback for referential stability

  const requestSort = useCallback((key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  }, [sortConfig]);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset pagination on filter change
  }, []);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const toggleRegion = useCallback((region) => {
    setExpandedRegions(prev => ({
      ...prev,
      [region]: !prev[region]
    }));
  }, []);

  const value = useMemo(() => ({
    paginatedData,
    globalMetrics,
    sortConfig,
    filters,
    currentPage,
    totalPages,
    expandedRegions,
    requestSort,
    handleFilterChange,
    handlePageChange,
    toggleRegion,
    groupedData // For chart generation
  }), [paginatedData, globalMetrics, sortConfig, filters, currentPage, totalPages, expandedRegions, requestSort, handleFilterChange, handlePageChange, toggleRegion, groupedData]);

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

const useDashboard = () => useContext(DashboardContext);

// --- III. Custom UI Components ---

const CustomButton = ({ children, onClick, active = false, className = '' }) => (
  <button
    className={`custom-button ${active ? 'active' : ''} ${className}`}
    onClick={onClick}
  >
    {children}
  </button>
);

const CustomInput = ({ value, onChange, placeholder, name }) => (
  <input
    className="custom-input"
    type="text"
    name={name}
    value={value}
    onChange={(e) => onChange(name, e.target.value)}
    placeholder={placeholder}
  />
);

const SortArrow = ({ direction }) => {
  if (!direction) return null;
  return <span style={{ marginLeft: '5px' }}>{direction === 'ascending' ? '▲' : '▼'}</span>;
};

// --- IV. Dashboard Sections ---

const KPISection = () => {
  const { globalMetrics } = useDashboard();
  const kpis = [
    { label: 'Total Spend', value: `$${globalMetrics.totalSpend}` },
    { label: 'Total Conversions', value: globalMetrics.totalConversions },
    { label: 'Click-Through Rate (CTR)', value: globalMetrics.CTR },
    { label: 'Conversion Rate (CVR)', value: globalMetrics.CVR },
    { label: 'Cost Per Acquisition (CPA)', value: globalMetrics.CPA },
  ];

  return (
    <div className="kpi-grid">
      {kpis.map(kpi => (
        <div key={kpi.label} className="kpi-card">
          <div className="kpi-label">{kpi.label}</div>
          <div className="kpi-value">{kpi.value}</div>
        </div>
      ))}
    </div>
  );
};

const FilterSection = () => {
  const { filters, handleFilterChange } = useDashboard();
  return (
    <div className="filter-section">
      <CustomInput
        name="region"
        value={filters.region}
        onChange={handleFilterChange}
        placeholder="Filter by Region..."
      />
      <CustomInput
        name="channel"
        value={filters.channel}
        onChange={handleFilterChange}
        placeholder="Filter by Channel..."
      />
    </div>
  );
};

const PaginationSection = () => {
  const { currentPage, totalPages, handlePageChange } = useDashboard();

  if (totalPages <= 1) return null;

  const pageNumbers = [];
  // Simple logic to show current, prev, and next pages
  for (let i = Math.max(1, currentPage - 1); i <= Math.min(totalPages, currentPage + 1); i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination">
      <CustomButton
        onClick={() => handlePageChange(1)}
        disabled={currentPage === 1}
      >
        &laquo; First
      </CustomButton>
      <CustomButton
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        &lsaquo; Prev
      </CustomButton>
      {pageNumbers.map(page => (
        <CustomButton
          key={page}
          onClick={() => handlePageChange(page)}
          active={page === currentPage}
        >
          {page}
        </CustomButton>
      ))}
      <CustomButton
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next &rsaquo;
      </CustomButton>
      <CustomButton
        onClick={() => handlePageChange(totalPages)}
        disabled={currentPage === totalPages}
      >
        Last &raquo;
      </CustomButton>
      <span className="page-info">Page {currentPage} of {totalPages}</span>
    </div>
  );
};

const PerformanceChart = () => {
  const { groupedData } = useDashboard();

  // Memoize chart data generation for performance
  const chartData = useMemo(() => {
    // Aggregate by Channel for a Channel performance chart (or use Region as shown)
    const channelMap = {};
    // Use the requested data constant: dashboard_data
    dashboard_data.forEach(item => { 
      if (!channelMap[item.channel]) {
        channelMap[item.channel] = { spend: 0, conversions: 0 };
      }
      channelMap[item.channel].spend += item.spend;
      channelMap[item.channel].conversions += item.conversions;
    });

    return Object.keys(channelMap).map(channel => ({
      name: channel,
      spend: parseFloat(channelMap[channel].spend.toFixed(2)),
      conversions: channelMap[channel].conversions,
    }));
  }, []);

  return (
    <div className="chart-container">
      <h3>Performance Insights: Channel Overview (Total Data)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="name" style={{ fontSize: '12px' }} />
          <YAxis yAxisId="left" orientation="left" stroke="#8884d8" label={{ value: 'Spend ($)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fontSize: '10px' } }} />
          <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" label={{ value: 'Conversions', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fontSize: '10px' } }} />
          <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', padding: '5px', borderRadius: '5px' }} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar yAxisId="left" dataKey="spend" fill="#8884d8" name="Total Spend" />
          <Bar yAxisId="right" dataKey="conversions" fill="#82ca9d" name="Total Conversions" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// --- V. Main Table Component ---

const DashboardTable = () => {
  const { paginatedData, sortConfig, requestSort, toggleRegion, expandedRegions } = useDashboard();

  // Table header component (to be reused/customized)
  const TableHeader = ({ columnKey, title }) => {
    const isSorted = sortConfig.key === columnKey;
    const direction = isSorted ? sortConfig.direction : null;

    // Only allow sorting on Region and Channel, but since the top level is Region,
    // we allow sorting on numeric keys that represent the region's aggregate.
    const isSortable = ['region', 'spend', 'impressions', 'conversions', 'clicks'].includes(columnKey);

    return (
      <th
        className={`table-header ${isSortable ? 'sortable' : ''}`}
        onClick={isSortable ? () => requestSort(columnKey) : undefined}
      >
        {title}
        <SortArrow direction={direction} />
      </th>
    );
  };

  // Reusable row rendering logic
  const renderRow = useCallback((item, isGroupRow, isExpanded) => {
    const metrics = calculateMetrics([item]); // Use helper for formatting
    const isRegionRow = isGroupRow === true;

    // Format numbers
    const spend = isRegionRow ? `$${item.spend.toFixed(2)}` : `$${item.spend.toFixed(2)}`;
    const impressions = isRegionRow ? item.impressions.toLocaleString() : item.impressions.toLocaleString();
    const conversions = isRegionRow ? item.conversions.toLocaleString() : item.conversions.toLocaleString();
    const clicks = isRegionRow ? item.clicks.toLocaleString() : item.clicks.toLocaleString();

    return (
      <tr key={item.id || item.region} className={isRegionRow ? 'region-row' : 'channel-row'}>
        <td className={isRegionRow ? 'collapsible-cell' : 'indent-cell'}>
          {isRegionRow && (
            <span
              className="toggle-icon"
              onClick={() => toggleRegion(item.region)}
            >
              {isExpanded ? '▼' : '►'}
            </span>
          )}
          {isRegionRow ? item.region : item.channel}
        </td>
        <td>{isRegionRow ? 'Total' : item.channel}</td>
        <td>{spend}</td>
        <td>{impressions}</td>
        <td>{conversions}</td>
        <td>{clicks}</td>
      </tr>
    );
  }, [toggleRegion]);

  return (
    <div className="table-wrapper">
      <table className="custom-table">
        <thead>
          <tr>
            <TableHeader columnKey="region" title="Region" />
            <TableHeader columnKey="channel" title="Channel" />
            <TableHeader columnKey="spend" title="Spend" />
            <TableHeader columnKey="impressions" title="Impressions" />
            <TableHeader columnKey="conversions" title="Conversions" />
            <TableHeader columnKey="clicks" title="Clicks" />
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(regionGroup => {
            const isExpanded = expandedRegions[regionGroup.region];
            // 1. Render the main Region row (Group Row)
            const regionRow = renderRow(
              {
                region: regionGroup.region,
                spend: regionGroup.spend,
                impressions: regionGroup.impressions,
                conversions: regionGroup.conversions,
                clicks: regionGroup.clicks,
              },
              true, // isGroupRow
              isExpanded
            );

            // 2. Render Channel rows if expanded
            const channelRows = isExpanded
              ? regionGroup.items.map(channelItem => renderRow(channelItem, false, false))
              : [];

            // Use React.Fragment for the combined rows for proper keying
            return (
              <React.Fragment key={regionGroup.region}>
                {regionRow}
                {channelRows}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
      {paginatedData.length === 0 && (
        <div className="no-data">No data matches the current filters.</div>
      )}
    </div>
  );
};

// --- VI. Main App Component ---

const App = () => {
  return (
    <DashboardProvider>
      <div className="dashboard-app-container">
        <h1 className="dashboard-title">Marketing Dashboard Performance View</h1>
        <p className="description">Displaying 5,000 synthetic records (using the requested `dashboard_data` structure) with optimized rendering, custom components, and Context API state management.</p>

        <section className="section-card">
          <h2 className="section-title">Key Performance Indicators (KPIs)</h2>
          <KPISection />
        </section>

        <section className="section-card">
          <h2 className="section-title">Performance Insights</h2>
          <PerformanceChart />
        </section>

        <section className="section-card">
          <h2 className="section-title">Data Table</h2>
          <FilterSection />
          <DashboardTable />
          <PaginationSection />
        </section>

        {/* Custom Styling Block (No External Libraries) */}
        <style jsx="true">{`
          :root {
            --primary: #3b82f6;
            --secondary: #10b981;
            --background: #f4f7f9;
            --card-bg: #ffffff;
            --text-dark: #1f2937;
            --text-light: #6b7280;
            --border-color: #e5e7eb;
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06);
          }
          * {
            box-sizing: border-box;
            font-family: 'Inter', sans-serif;
          }
          body {
            margin: 0;
            background-color: var(--background);
            color: var(--text-dark);
          }
          .dashboard-app-container {
            padding: 20px;
            max-width: 1200px;
            margin: 0 auto;
          }
          .dashboard-title {
            color: var(--primary);
            font-size: 2.25rem;
            margin-bottom: 5px;
            border-bottom: 3px solid var(--primary);
            padding-bottom: 10px;
          }
          .description {
            color: var(--text-light);
            margin-bottom: 30px;
            font-style: italic;
          }
          .section-card {
            background: var(--card-bg);
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 25px;
            box-shadow: var(--shadow);
          }
          .section-title {
            font-size: 1.5rem;
            color: var(--text-dark);
            margin-top: 0;
            margin-bottom: 15px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 10px;
          }

          /* --- KPI Grid --- */
          .kpi-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
          }
          .kpi-card {
            border: 1px solid var(--border-color);
            border-radius: 6px;
            padding: 15px;
            text-align: center;
            background-color: #f9fafb;
          }
          .kpi-label {
            font-size: 0.9rem;
            color: var(--text-light);
            margin-bottom: 5px;
            text-transform: uppercase;
          }
          .kpi-value {
            font-size: 1.75rem;
            font-weight: 700;
            color: var(--text-dark);
          }

          /* --- Filters --- */
          .filter-section {
            display: flex;
            gap: 15px;
            margin-bottom: 20px;
          }
          .custom-input {
            padding: 10px 15px;
            border: 1px solid var(--border-color);
            border-radius: 6px;
            flex-grow: 1;
            font-size: 1rem;
            transition: border-color 0.2s;
          }
          .custom-input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
          }

          /* --- Custom Table --- */
          .table-wrapper {
            overflow-x: auto;
          }
          .custom-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            font-size: 0.9rem;
          }
          .custom-table th, .custom-table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid var(--border-color);
          }
          .custom-table th {
            background-color: #f9fafb;
            color: var(--text-dark);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            position: sticky;
            top: 0;
          }
          .custom-table th.sortable {
            cursor: pointer;
            transition: background-color 0.2s;
          }
          .custom-table th.sortable:hover {
            background-color: #f0f4f7;
          }

          /* Region Row Styling (Collapsible parent) */
          .custom-table .region-row {
            background-color: #eef2ff; /* Light blue background for region totals */
            font-weight: 700;
            cursor: pointer;
          }
          .custom-table .region-row:hover {
            background-color: #e0e7ff;
          }
          .custom-table .collapsible-cell {
            padding-left: 15px;
            display: flex;
            align-items: center;
          }
          .toggle-icon {
            margin-right: 10px;
            font-weight: bold;
            font-size: 0.75rem;
          }

          /* Channel Row Styling (Nested/Indented) */
          .custom-table .channel-row {
            background-color: var(--card-bg);
            color: var(--text-light);
          }
          .custom-table .channel-row:hover {
            background-color: #f7f7f7;
          }
          .custom-table .indent-cell {
            padding-left: 40px !important; /* Indentation */
          }

          /* No Data */
          .no-data {
            text-align: center;
            padding: 30px;
            color: var(--text-light);
            font-style: italic;
          }

          /* --- Custom Button & Pagination --- */
          .custom-button {
            padding: 8px 15px;
            border: 1px solid var(--border-color);
            border-radius: 6px;
            background-color: #ffffff;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.9rem;
            margin-right: 5px;
          }
          .custom-button:hover:not(:disabled) {
            background-color: #f0f4f7;
            border-color: var(--primary);
          }
          .custom-button.active {
            background-color: var(--primary);
            color: white;
            border-color: var(--primary);
          }
          .custom-button:disabled {
            cursor: not-allowed;
            opacity: 0.5;
          }
          .pagination {
            display: flex;
            justify-content: flex-end;
            align-items: center;
            margin-top: 15px;
            padding: 10px 0;
            border-top: 1px solid var(--border-color);
          }
          .page-info {
            margin-left: 15px;
            font-size: 0.9rem;
            color: var(--text-light);
          }

          /* --- Charts --- */
          .chart-container {
            padding: 10px;
          }
          .chart-container h3 {
            font-size: 1.1rem;
            color: var(--text-dark);
            margin-bottom: 20px;
          }

          /* --- Responsiveness (Basic) --- */
          @media (max-width: 768px) {
            .dashboard-app-container {
              padding: 10px;
            }
            .kpi-grid {
              grid-template-columns: 1fr;
            }
            .filter-section {
              flex-direction: column;
            }
            .pagination {
              justify-content: center;
              flex-wrap: wrap;
            }
            .pagination .custom-button {
              margin-bottom: 5px;
            }
          }
        `}</style>
      </div>
    </DashboardProvider>
  );
};

export default App;