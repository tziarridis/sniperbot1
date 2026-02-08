
export interface TokenData {
  mint: string;
  symbol: string;
  name: string;
  decimals: number;
  supply: number;
  liquidity: number;
  price: number;
  created: number;
  riskScore?: number;
  warnings?: string[];
  isHoneypot?: boolean;
}

export interface Trade {
  id: string;
  mint: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  amount: number;
  price: number;
  timestamp: number;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  txId?: string;
  profit?: number;
}

export interface BotConfig {
  snipeAmount: number;
  maxSlippageBps: number;
  minLiquiditySol: number;
  maxGasPrice: number;
  autoSellEnabled: boolean;
  takeProfitPercent: number;
  stopLossPercent: number;
  isSimulated: boolean;
}

export interface BotMetrics {
  uptime: number;
  successCount: number;
  failCount: number;
  totalVolume: number;
  totalProfit: number;
  avgResponseMs: number;
}
