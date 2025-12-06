import React, { useState } from 'react';
import { type StrategyParams, type BacktestResult } from './types';
import { mockData } from './data/mockStockData';
import { runBacktest } from './utils/backtestEngine';

// 1. 解開這裡的註解，引用您的組件
import { StrategyConfig } from './components/StrategyConfig';
import { ResultsDashboard } from './components/ResultsDashboard';
import { TradeLog } from './components/TradeLog';
import { ChartDisplay } from './components/ChartDisplay';

function App() {
  // 使用者輸入的策略參數
  const [params, setParams] = useState<StrategyParams>({
    shortPeriod: 5,
    longPeriod: 10,
  });

  // 回測的結果
  const [result, setResult] = useState<BacktestResult | null>(null);

  // 處理按鈕點擊
  const handleRunBacktest = () => {
    const backtestResult = runBacktest(mockData, params);
    setResult(backtestResult);
  };

  return (
    // 加一點樣式讓版面置中比較好看
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      
      <header style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1>React 均線策略回測工具</h1>
      </header>

      {/* 2. 替換掉原本的手動 input，改用組件 */}
      <StrategyConfig params={params} setParams={setParams} />

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button 
          onClick={handleRunBacktest}
          style={{
            padding: '10px 20px', 
            fontSize: '16px', 
            cursor: 'pointer',
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          開始回測
        </button>
      </div>

      {/* 3. 替換掉原本的空 div，改用圖表組件 */}
      {/* 注意：這裡多傳了一個 params 屬性，這是為了讓圖表能畫出正確的均線 */}
      <ChartDisplay 
        data={mockData} 
        trades={result?.trades || []} 
        params={params}
      />

      {/* 4. 結果區塊：如果有結果才顯示 */}
      {result && (
        <div style={{ marginTop: '30px' }}>
          <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>回測結果</h2>
          
          {/* 替換原本的 <p> */}
          <ResultsDashboard result={result} />
          
          {/* 替換原本的 <ul> */}
          <TradeLog trades={result.trades} />
        </div>
      )}
    </div>
  );
}

export default App;