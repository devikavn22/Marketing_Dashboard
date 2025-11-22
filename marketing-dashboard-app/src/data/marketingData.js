export const CHANNELS = ['TikTok','Pinterest','Snapchat','Google','Facebook','Twitter','Reddit'];

export const REGIONS = ['Europe','South America','Asia','Australia','North America'];

export const generateMarketingData = (count) => {
  const data = [];
  for (let i = 1; i <= count; i++) {
    data.push({
      id: i,
      channel: CHANNELS[Math.floor(Math.random() * CHANNELS.length)],
      region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
      spend: parseFloat((Math.random() * 10000).toFixed(2)),
      impressions: Math.floor(Math.random() * 900000) + 100000,
      conversions: Math.floor(Math.random() * 2000) + 100,
      clicks: Math.floor(Math.random() * 45000) + 5000,
    });
  }
  return data;
};

export const dashboard_data = generateMarketingData(5000);
