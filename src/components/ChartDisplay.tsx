import React, { useMemo } from 'react';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';
import { type StockDataPoint, type Trade, type StrategyParams } from '../types';

interface Props {
  data: StockDataPoint[];
  trades: Trade[];
  params: StrategyParams;
}

export const ChartDisplay: React.FC<Props> = ({ data, trades, params }) => {
  
  // 為了畫圖，我們需要把 MA 的值算出來合併到 data 裡
  // 這裡使用 useMemo 優化效能，只在參數改變時重新計算
  const chartData = useMemo(() => {
    return data.map((point, index, array) => {
      // 簡單計算 MA (這段邏輯跟 backtestEngine 重複，正式專案通常會抽取共用)
      const getMA = (period: number) => {
        if (index < period - 1) return null;
        const slice = array.slice(index - period + 1, index + 1);
        const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
        return sum / period;
      };

      return {
        ...point,
        maShort: getMA(params.shortPeriod),
        maLong: getMA(params.longPeriod),
      };
    });
  }, [data, params]);

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3>股價走勢圖</h3>
      <ResponsiveContainer>
        <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" minTickGap={30} />
          {/* 使用 domain=['auto', 'auto'] 讓 Y 軸自動調整範圍，不然線會擠成一團 */}
          <YAxis domain={['auto', 'auto']} /> 
          <Tooltip />
          <Legend />

          {/* 股價線 (收盤價) */}
          <Line type="monotone" dataKey="close" stroke="#8884d8" dot={false} name="收盤價" strokeWidth={2} />

          {/* 短期均線 */}
          <Line type="monotone" dataKey="maShort" stroke="#ff7300" dot={false} name={`MA ${params.shortPeriod}`} />

          {/* 長期均線 */}
          <Line type="monotone" dataKey="maLong" stroke="#387908" dot={false} name={`MA ${params.longPeriod}`} />

          {/* 標記買賣點 */}
          {trades.map((trade, index) => (
            <ReferenceDot
              key={index}
              x={trade.date}
              y={trade.price}
              r={5}
              fill={trade.type === 'buy' ? 'red' : 'green'}
              stroke="none"
              label={{ position: 'top', value: trade.type === 'buy' ? 'B' : 'S' }}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};