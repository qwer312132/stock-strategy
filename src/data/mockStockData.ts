// src/data/mockStockData.ts

import { type StockDataPoint } from '../types'; // 記得引入型別

// --- 輔助函式：日期格式化 ---
const formatDate = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// --- 核心函式：生成假資料 ---
/**
 * 隨機生成連續的模擬股價資料 (StockDataPoint)
 * @param days 要生成的交易日天數
 * @param initialPrice 起始價格
 * @param maxVolatility 每日價格的最大變動百分比 (例如 0.02 代表 2%)
 */
export const generateMockData = (
  days: number,
  initialPrice: number,
  maxVolatility: number = 0.02 
): StockDataPoint[] => {
  
  const mockData: StockDataPoint[] = [];
  // 以當前日期往前推 days 天作為起始日
  const currentDate = new Date();
  currentDate.setDate(currentDate.getDate() - days);

  let lastClose = initialPrice;

  for (let i = 0; i < days; i++) {
    // 增加一天
    currentDate.setDate(currentDate.getDate() + 1);
    const dateStr = formatDate(currentDate);

    // 1. 計算隨機價格變動
    // 隨機變動百分比 (例如在 -0.02 到 +0.02 之間)
    const delta = (Math.random() * 2 - 1) * maxVolatility; 
    
    // 計算收盤價 (Close)
    let close = lastClose * (1 + delta);
    close = parseFloat(close.toFixed(2)); // 保留兩位小數

    // 2. 模擬 Open, High, Low
    // 開盤價 (Open) 接近昨天的收盤價
    let open = lastClose * (1 + (Math.random() * 0.005 - 0.0025)); 
    open = parseFloat(open.toFixed(2));

    // 當日的高點 (High) 和低點 (Low)
    const dailyDelta = Math.abs(close * 0.01); // 當日波動約為 1%
    const high = parseFloat(Math.max(open, close) + Math.random() * dailyDelta);
    const low = parseFloat(Math.min(open, close) - Math.random() * dailyDelta);

    // 3. 模擬交易量 (Volume)
    const volume = Math.floor(Math.random() * 2500) + 500; // 500 到 3000 之間

    mockData.push({
      date: dateStr,
      open: open,
      high: high,
      low: low,
      close: close,
      volume: volume,
    });
    
    // 更新上一個收盤價
    lastClose = close;
  }

  return mockData;
};


// --- 使用範例：這是你最終需要匯出的資料 ---
export const mockData = generateMockData(
    300, // 生成 300 天的數據
    150  // 起始價格為 150
);