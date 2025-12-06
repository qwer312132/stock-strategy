import { type StockDataPoint, type StrategyParams, type BacktestResult, type Trade } from '../types';

// 輔助函式：計算移動平均線
const calculateMA = (data: number[], period: number): (number | null)[] => {
  const ma: (number | null)[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < period - 1) {
      ma.push(null); // 數據不足
    } else {
      const slice = data.slice(i - period + 1, i + 1);
      const sum = slice.reduce((a, b) => a + b, 0);
      ma.push(sum / period);
    }
  }
  return ma;
};

// 執行回測的主函式
export const runBacktest = (
  data: StockDataPoint[],
  params: StrategyParams
): BacktestResult => {
  
  // 防呆：如果沒有數據，直接回傳空結果
  if (!data || data.length === 0) {
    return { totalReturn: 0, trades: [] };
  }

  const trades: Trade[] = [];
  const closePrices = data.map(d => d.close);

  // 1. 計算 MA
  const shortMA = calculateMA(closePrices, params.shortPeriod);
  const longMA = calculateMA(closePrices, params.longPeriod);

  let position: 'in' | 'out' = 'out'; // 'in' 表示持倉, 'out' 表示空手

  // 2. 找出交叉點並產生交易紀錄
  for (let i = params.longPeriod; i < data.length; i++) {
    // 確保當天和前一天的 MA 都有數據
    if (shortMA[i] && longMA[i] && shortMA[i - 1] && longMA[i - 1]) {
      
      // 黃金交叉: 短線 向上突破 長線 -> 買入
      if (
        position === 'out' &&
        shortMA[i - 1]! <= longMA[i - 1]! && // 使用 ! 斷言非空，因為上面已檢查
        shortMA[i]! > longMA[i]!
      ) {
        position = 'in';
        trades.push({
          type: 'buy',
          date: data[i].date,
          price: data[i].close,
        });
      }
      // 死亡交叉: 短線 向下突破 長線 -> 賣出
      else if (
        position === 'in' &&
        shortMA[i - 1]! >= longMA[i - 1]! &&
        shortMA[i]! < longMA[i]!
      ) {
        position = 'out';
        trades.push({
          type: 'sell',
          date: data[i].date,
          price: data[i].close,
        });
      }
    }
  }

  // 3. 計算總報酬率 (已實現損益)
  let balance = 1.0; // 初始資金為 1 (100%)
  let lastBuyPrice = 0;

  trades.forEach((trade) => {
    if (trade.type === 'buy') {
      lastBuyPrice = trade.price;
    } else if (trade.type === 'sell' && lastBuyPrice > 0) {
      // 計算單次交易報酬倍數 (例如賣 110, 買 100, 倍數為 1.1)
      const ratio = trade.price / lastBuyPrice;
      balance *= ratio; 
    }
  });

  // 如果最後手上還有持倉 (最後一筆是 buy)，我們需要用「最後一天的收盤價」來計算未實現損益
  // 這樣總報酬率才準確
  if (trades.length > 0 && trades[trades.length - 1].type === 'buy') {
    const lastPrice = data[data.length - 1].close;
    const ratio = lastPrice / lastBuyPrice;
    balance *= ratio;
  }

  // 轉換成百分比 (例如 1.25 -> 25%)
  const totalReturn = (balance - 1) * 100;

  return {
    totalReturn,
    trades,
  };
};