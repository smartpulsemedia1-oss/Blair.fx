
export type Timeframe = '15M' | '1H' | '4H';

export interface ChartImage {
  timeframe: Timeframe;
  base64Data: string;
  fileName: string;
}

export interface BiasResult {
  timeframe: Timeframe;
  bias: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  justification: string;
}

export interface OrderBlockData {
  present: boolean;
  type: 'Supply' | 'Demand' | 'None';
  priceRange: string;
  strength: 'High' | 'Medium' | 'Low';
  details: string;
}

export interface AnalysisResponse {
  biases: BiasResult[];
  confluence: string;
  orderBlock: OrderBlockData;
  entryModel: {
    entry: string;
    stopLoss: string;
    takeProfit: string;
    description: string;
  };
  overallConfidence: number; // 0 to 100
}
