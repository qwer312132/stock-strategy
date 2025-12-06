import React from 'react';
import { type BacktestResult } from '../types';

interface Props {
  result: BacktestResult;
}

export const ResultsDashboard: React.FC<Props> = ({ result }) => {
  // 根據報酬率決定顏色
  const returnColor = result.totalReturn >= 0 ? '#d32f2f' : '#388e3c'; // 台股慣例：紅漲綠跌

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h4>總報酬率</h4>
        <div style={{ ...styles.value, color: returnColor }}>
          {result.totalReturn.toFixed(2)} %
        </div>
      </div>
      <div style={styles.card}>
        <h4>總交易次數</h4>
        <div style={styles.value}>{result.trades.length} 次</div>
      </div>
      <div style={styles.card}>
        <h4>獲利交易</h4>
        <div style={styles.value}>
           {/* 這裡簡單計算一下勝率邏輯，未來可以在 backtestEngine 算好傳進來 */}
           {result.trades.filter(t => t.type === 'sell').length} 次 (已結算)
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px',
  },
  card: {
    flex: 1,
    padding: '15px',
    border: '1px solid #eee',
    borderRadius: '8px',
    textAlign: 'center' as const,
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  value: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginTop: '10px',
  },
};