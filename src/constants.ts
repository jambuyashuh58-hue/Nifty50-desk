import React from 'react';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  broker?: string;
  qty?: number;
  avgPrice?: number;
}

export interface IndexData {
  name: string;
  value: number;
  change: number;
  changePercent: number;
  points: number[];
}

export const INDICES: IndexData[] = [
  {
    name: 'NIFTY 50',
    value: 22123.45,
    change: 98.20,
    changePercent: 0.45,
    points: [35, 30, 32, 25, 28, 15, 10, 5]
  },
  {
    name: 'SENSEX',
    value: 72831.90,
    change: -87.40,
    changePercent: -0.12,
    points: [5, 15, 10, 20, 25, 30, 35, 38]
  },
  {
    name: 'BANK NIFTY',
    value: 47560.00,
    change: 385.20,
    changePercent: 0.82,
    points: [35, 38, 30, 25, 20, 15, 10, 5]
  }
];

export const WATCHLIST: Stock[] = [
  { symbol: 'RELIANCE', name: 'NSE', price: 2984.50, change: 42.15, changePercent: 1.43 },
  { symbol: 'HDFC BANK', name: 'NSE', price: 1422.30, change: -12.80, changePercent: -0.89 },
  { symbol: 'TCS', name: 'NSE', price: 4112.00, change: 0.00, changePercent: 0.00 },
  { symbol: 'INFY', name: 'NSE', price: 1645.75, change: 28.40, changePercent: 1.76 }
];

export const PORTFOLIO: Stock[] = [
  { symbol: 'RELIANCE', name: 'Zerodha', price: 2985.40, change: 1.2, changePercent: 21.8, qty: 450, avgPrice: 2450.00 },
  { symbol: 'HDFC BANK', name: 'Groww', price: 1580.20, change: -0.45, changePercent: -2.4, qty: 120, avgPrice: 1620.00 },
  { symbol: 'TCS', name: 'Zerodha', price: 4120.75, change: 0.8, changePercent: 5.9, qty: 80, avgPrice: 3890.00 }
];

export const COMMODITIES = [
  { name: 'GOLD', sub: 'MCX 24K', price: 65420, change: 450, changePercent: 0.69, icon: 'Gold' },
  { name: 'SILVER', sub: 'MCX 1KG', price: 74180, change: -210, changePercent: -0.28, icon: 'Layers' },
  { name: 'CRUDE OIL', sub: 'WTI FUT', price: 6432, change: 78, changePercent: 1.24, icon: 'Droplets' }
];
