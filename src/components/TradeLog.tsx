import React from 'react';
import { type Trade } from '../types';

interface Props {
  trades: Trade[];
}

export const TradeLog: React.FC<Props> = ({ trades }) => {
  if (trades.length === 0) {
    return <p>尚無交易紀錄</p>;
  }

  return (
    <div style={styles.container}>
      <h3>交易明細</h3>
      <table style={styles.table}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={styles.th}>日期</th>
            <th style={styles.th}>動作</th>
            <th style={styles.th}>價格</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
              <td style={styles.td}>{trade.date}</td>
              <td style={{
                ...styles.td,
                color: trade.type === 'buy' ? '#d32f2f' : '#388e3c',
                fontWeight: 'bold'
              }}>
                {trade.type === 'buy' ? '買入 (Buy)' : '賣出 (Sell)'}
              </td>
              <td style={styles.td}>{trade.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    marginTop: '20px',
    overflowX: 'auto' as const,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    border: '1px solid #ddd',
  },
  th: {
    padding: '10px',
    textAlign: 'left' as const,
    borderBottom: '2px solid #ddd',
  },
  td: {
    padding: '10px',
  },
};