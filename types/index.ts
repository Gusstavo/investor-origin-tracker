export interface InvestmentEntry {
  id: string;
  date: string;
  amount: number;
  source: string;
  timestamp: number;
}

export interface InvestmentData {
  entries: InvestmentEntry[];
  goal?: number;
}
