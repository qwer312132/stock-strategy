// src/types/index.ts

/** 每天的股價資料 (K線) */
export interface StockDataPoint {
  date: string;       // 日期
  open: number;
  high: number;
  low: number;
  close: number;      // 我們主要會用收盤價
  volume: number;
}

/** 策略參數 (使用者輸入的) */
export interface StrategyParams {
  shortPeriod: number;  // 短天期 (例如 50)
  longPeriod: number;   // 長天期 (例如 200)
}

/** 一筆交易紀錄 */
export interface Trade {
  type: 'buy' | 'sell';
  date: string;
  price: number;
}

/** 最終的回測結果 */
export interface BacktestResult {
  totalReturn: number;    // 總報酬率 (%)
  trades: Trade[];        // 所有的交易紀錄
  // ... 未來可以擴充，例如 勝率、最大回撤等
}
