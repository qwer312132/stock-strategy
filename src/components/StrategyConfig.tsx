import React from 'react';
import { type StrategyParams } from '../types';

interface Props {
  params: StrategyParams;
  setParams: (params: StrategyParams) => void;
}

export const StrategyConfig: React.FC<Props> = ({ params, setParams }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParams({
      ...params,
      [name]: parseInt(value) || 0, // 防止刪除變空值時報錯
    });
  };

  return (
    <div style={styles.container}>
      <h3>策略參數設定</h3>
      <div style={styles.inputGroup}>
        <label>
          短天期均線 (MA Short):
          <input
            type="number"
            name="shortPeriod"
            value={params.shortPeriod}
            onChange={handleChange}
            style={styles.input}
          />
        </label>
      </div>
      <div style={styles.inputGroup}>
        <label>
          長天期均線 (MA Long):
          <input
            type="number"
            name="longPeriod"
            value={params.longPeriod}
            onChange={handleChange}
            style={styles.input}
          />
        </label>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '20px',
    backgroundColor: '#f9f9f9',
  },
  inputGroup: {
    marginBottom: '10px',
  },
  input: {
    marginLeft: '10px',
    padding: '5px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
};