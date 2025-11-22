export const calculateMetrics = (data) => {
  const totalSpend = data.reduce((sum, item) => sum + item.spend, 0);
  const totalImpressions = data.reduce((sum, item) => sum + item.impressions, 0);
  const totalConversions = data.reduce((sum, item) => sum + item.conversions, 0);
  const totalClicks = data.reduce((sum, item) => sum + item.clicks, 0);

  return {
    totalSpend: totalSpend.toFixed(2),
    totalImpressions: totalImpressions.toLocaleString(),
    totalConversions: totalConversions.toLocaleString(),
    totalClicks: totalClicks.toLocaleString(),
    CTR: ((totalClicks / totalImpressions) * 100).toFixed(2) + '%',
    CVR: ((totalConversions / totalClicks) * 100).toFixed(2) + '%',
    CPA: totalConversions > 0 ? '$' + (totalSpend / totalConversions).toFixed(2) : 'N/A',
  };
};
