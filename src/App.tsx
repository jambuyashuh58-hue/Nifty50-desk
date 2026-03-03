import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  Bell, 
  User, 
  MessageSquare, 
  TrendingUp, 
  TrendingDown, 
  Search, 
  ArrowLeftRight, 
  Share2, 
  Filter,
  ChevronRight,
  Plus,
  ArrowLeft,
  Info,
  Shield,
  Calculator,
  Settings,
  BarChart3,
  History,
  Send,
  PlusCircle,
  MoreVertical,
  ShieldCheck,
  CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INDICES, WATCHLIST, PORTFOLIO, COMMODITIES } from './constants';

type Screen = 'monitor' | 'portfolio' | 'alerts' | 'chat' | 'profile' | 'order' | 'calculator' | 'settings';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('monitor');
  const [selectedStock, setSelectedStock] = useState<any>(null);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'monitor': return <MonitorScreen 
        onStockClick={(stock) => { setSelectedStock(stock); setActiveScreen('order'); }} 
        setActiveScreen={setActiveScreen}
      />;
      case 'portfolio': return <PortfolioScreen />;
      case 'alerts': return <AlertsScreen />;
      case 'chat': return <ChatScreen />;
      case 'calculator': return <CalculatorScreen />;
      case 'settings': return <SettingsScreen />;
      case 'order': return <OrderTicket stock={selectedStock || WATCHLIST[0]} onBack={() => setActiveScreen('monitor')} />;
      default: return <MonitorScreen 
        onStockClick={(stock) => { setSelectedStock(stock); setActiveScreen('order'); }} 
        setActiveScreen={setActiveScreen}
      />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-bg-dark overflow-hidden border-x border-slate-800 shadow-2xl relative">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      {activeScreen !== 'order' && (
        <nav className="absolute bottom-0 left-0 right-0 bg-bg-dark/95 backdrop-blur-xl border-t border-slate-800 px-4 pb-8 pt-3 z-50">
          <div className="flex justify-around items-center">
            <NavButton 
              active={activeScreen === 'monitor'} 
              icon={<LayoutDashboard size={24} />} 
              label="Monitor" 
              onClick={() => setActiveScreen('monitor')} 
            />
            <NavButton 
              active={activeScreen === 'portfolio'} 
              icon={<Wallet size={24} />} 
              label="Portfolio" 
              onClick={() => setActiveScreen('portfolio')} 
            />
            <NavButton 
              active={activeScreen === 'chat'} 
              icon={<MessageSquare size={24} />} 
              label="Chat" 
              onClick={() => setActiveScreen('chat')} 
            />
            <NavButton 
              active={activeScreen === 'alerts'} 
              icon={<Bell size={24} />} 
              label="Alerts" 
              onClick={() => setActiveScreen('alerts')} 
            />
            <NavButton 
              active={activeScreen === 'settings'} 
              icon={<Settings size={24} />} 
              label="Settings" 
              onClick={() => setActiveScreen('settings')} 
            />
          </div>
        </nav>
      )}
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-slate-500'}`}
    >
      <div className={active ? 'fill-current' : ''}>{icon}</div>
      <p className="text-[10px] font-bold uppercase tracking-wider">{label}</p>
    </button>
  );
}

// --- Screens ---

function MonitorScreen({ onStockClick, setActiveScreen }: { onStockClick: (stock: any) => void, setActiveScreen: (screen: Screen) => void }) {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pb-2">
        <div className="size-10 rounded-full border border-primary/20 overflow-hidden">
          <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
        </div>
        <div className="flex flex-col items-center">
          <h1 className="text-sm font-bold uppercase tracking-tight">NiftyDesk</h1>
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-success animate-pulse"></span>
            <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">Live Market</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveScreen('calculator')}
            className="size-10 bg-slate-800/50 rounded-lg flex items-center justify-center text-slate-400"
          >
            <Calculator size={20} />
          </button>
          <button className="size-10 bg-slate-800/50 rounded-lg flex items-center justify-center text-slate-400">
            <Search size={20} />
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 px-4">
        <button className="flex-1 border-b-2 border-primary text-primary py-3 text-sm font-bold">Market</button>
        <button className="flex-1 text-slate-500 py-3 text-sm font-bold">Watchlist</button>
        <button className="flex-1 text-slate-500 py-3 text-sm font-bold">Analysis</button>
      </div>

      {/* Indices */}
      <div className="p-4 space-y-4">
        <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Major Indices</h2>
        <div className="grid grid-cols-1 gap-4">
          {INDICES.slice(0, 1).map(idx => (
            <div key={idx.name} className="rounded-2xl bg-gradient-to-br from-card-dark to-[#161d2b] border border-slate-700/50 p-6 shadow-xl relative overflow-hidden">
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{idx.name}</p>
                  <p className="text-white text-4xl font-bold tracking-tighter">{idx.value.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-success/10 text-success text-sm font-bold">
                    +{idx.changePercent}% <TrendingUp size={14} className="ml-1" />
                  </span>
                  <p className="text-success text-xs font-medium mt-1">+{idx.change}</p>
                </div>
              </div>
              <div className="h-24 w-full mt-6 relative">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                  <path 
                    d={`M0 35 Q 20 30, 40 32 T 80 15 T 100 5`} 
                    fill="none" 
                    stroke="#2dd4bf" 
                    strokeWidth="3" 
                  />
                  <path 
                    d={`M0 35 Q 20 30, 40 32 T 80 15 T 100 5 L 100 40 L 0 40 Z`} 
                    fill="url(#grad)" 
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            {INDICES.slice(1).map(idx => (
              <div key={idx.name} className="rounded-2xl bg-gradient-to-br from-card-dark to-[#161d2b] border border-slate-700/50 p-5 shadow-lg">
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{idx.name}</p>
                <p className="text-white text-2xl font-bold tracking-tight">{idx.value.toLocaleString()}</p>
                <div className={`flex items-center gap-1 mt-1 ${idx.change > 0 ? 'text-success' : 'text-danger'}`}>
                  <span className="text-xs font-bold">{idx.changePercent}%</span>
                  {idx.change > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Watchlist */}
      <div className="p-4 pt-0 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Watchlist 1</h2>
          <button className="text-primary text-xs font-bold uppercase">Edit</button>
        </div>
        <div className="space-y-3">
          {WATCHLIST.map(stock => (
            <div 
              key={stock.symbol} 
              className="w-full p-4 rounded-xl bg-card-dark/40 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div 
                className="flex items-center justify-between mb-3 cursor-pointer" 
                onClick={() => onStockClick(stock)}
              >
                <div>
                  <p className="text-white font-bold">{stock.symbol}</p>
                  <p className="text-slate-500 text-[10px] font-medium uppercase">{stock.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{stock.price.toLocaleString()}</p>
                  <p className={`text-xs font-bold ${stock.change >= 0 ? 'text-success' : 'text-danger'}`}>
                    {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent}%)
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={(e) => { e.stopPropagation(); onStockClick({...stock, side: 'BUY'}); }}
                  className="flex-1 py-1.5 rounded-lg bg-success/10 text-success text-[10px] font-bold uppercase tracking-wider border border-success/20 hover:bg-success/20 transition-colors"
                >
                  Buy
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onStockClick({...stock, side: 'SELL'}); }}
                  className="flex-1 py-1.5 rounded-lg bg-danger/10 text-danger text-[10px] font-bold uppercase tracking-wider border border-danger/20 hover:bg-danger/20 transition-colors"
                >
                  Sell
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commodities */}
      <div className="p-4 pt-0 space-y-4">
        <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Commodities</h2>
        <div className="space-y-3">
          {COMMODITIES.map(item => (
            <div key={item.name} className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-br from-card-dark to-[#161d2b] border border-slate-700/50 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-none">{item.name}</p>
                  <p className="text-slate-500 text-[10px] font-bold mt-1.5 tracking-widest uppercase">{item.sub}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white text-xl font-bold tracking-tight">₹{item.price.toLocaleString()}</p>
                <span className={`text-xs font-bold ${item.change >= 0 ? 'text-success' : 'text-danger'}`}>
                  {item.change > 0 ? '+' : ''}₹{item.change} ({item.changePercent}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Chat Button */}
      <button 
        onClick={() => setActiveScreen('chat')}
        className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center z-50"
      >
        <MessageSquare size={24} />
        <div className="absolute -top-1 -right-1 size-5 bg-danger rounded-full border-2 border-bg-dark text-[10px] flex items-center justify-center font-bold">3</div>
      </button>
    </div>
  );
}

function PortfolioScreen() {
  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-slate-800 sticky top-0 bg-bg-dark/80 backdrop-blur-md z-10">
        <button className="text-slate-100"><ArrowLeftRight size={24} /></button>
        <h2 className="text-lg font-bold">Unified Portfolio</h2>
        <button className="size-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
          <Share2 size={20} />
        </button>
      </header>

      <div className="p-4">
        <div className="flex h-11 items-center justify-center rounded-xl bg-slate-800 p-1 mb-6">
          <button className="flex-1 bg-bg-dark text-primary shadow-sm rounded-lg py-2 text-sm font-semibold">Live Trading</button>
          <button className="flex-1 text-slate-500 py-2 text-sm font-semibold">Paper Trading</button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="col-span-2 rounded-2xl p-6 bg-card-dark border border-slate-700/50">
            <p className="text-slate-400 text-sm font-medium mb-1">Invested Value</p>
            <p className="text-white text-3xl font-bold tracking-tight">₹12,45,000.00</p>
            <div className="flex items-center gap-2 mt-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/20 text-primary">2 Brokers</span>
              <span className="text-xs text-slate-500 italic">Zerodha, Groww</span>
            </div>
          </div>
          <div className="rounded-2xl p-4 bg-card-dark border border-slate-700/50">
            <p className="text-slate-400 text-xs font-medium mb-1">Total P&L</p>
            <p className="text-success text-xl font-bold">₹1,85,200</p>
            <p className="text-success text-xs font-semibold">+14.8%</p>
          </div>
          <div className="rounded-2xl p-4 bg-card-dark border border-slate-700/50">
            <p className="text-slate-400 text-xs font-medium mb-1">Day P&L</p>
            <p className="text-success text-xl font-bold">₹8,450</p>
            <p className="text-success text-xs font-semibold">+0.68%</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Holdings & Positions</h3>
          <button className="text-primary text-sm font-semibold flex items-center gap-1">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="space-y-3">
          {PORTFOLIO.map((stock, i) => (
            <div key={i} className={`flex flex-col gap-3 rounded-xl p-4 border shadow-sm ${i === 3 ? 'bg-primary/5 border-primary/20' : 'bg-card-dark/40 border-slate-800'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-white font-bold">{stock.symbol}</h4>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-medium uppercase">{stock.name}</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-1">Qty: {stock.qty} • Avg. {stock.avgPrice?.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{stock.price.toLocaleString()}</p>
                  <p className={`text-xs font-medium ${stock.change >= 0 ? 'text-success' : 'text-danger'}`}>
                    {stock.change > 0 ? '+' : ''}{stock.change}% Day
                  </p>
                </div>
              </div>
              <div className="h-[1px] bg-slate-800 w-full"></div>
              <div className="flex justify-between items-center">
                <p className="text-slate-500 text-xs">Unrealized P&L</p>
                <p className={`font-bold ${stock.changePercent >= 0 ? 'text-success' : 'text-danger'}`}>
                  {stock.changePercent > 0 ? '+' : ''}₹{(stock.qty! * (stock.price - stock.avgPrice!)).toLocaleString()} 
                  <span className="text-[10px] font-medium ml-1">({stock.changePercent}%)</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderTicket({ stock, onBack }: { stock: any, onBack: () => void }) {
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(stock.price);
  const [side, setSide] = useState(stock.side || 'BUY');

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b border-slate-800">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-800"><ArrowLeft size={24} /></button>
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-bold">{stock.symbol}</h1>
          <span className="text-xs text-slate-500 font-medium">NSE • ₹{stock.price.toLocaleString()} <span className="text-success">(+1.2%)</span></span>
        </div>
        <button className="p-2 rounded-full hover:bg-slate-800"><Info size={24} /></button>
      </header>

      <div className="flex-1 p-4 space-y-6">
        <div className="flex h-11 items-center justify-center rounded-xl bg-slate-800 p-1">
          <button className="flex-1 bg-primary text-white rounded-lg py-2 text-sm font-semibold">Paper Trading</button>
          <button className="flex-1 text-slate-500 py-2 text-sm font-semibold">Live Trading</button>
        </div>

        <div className="flex h-12 items-center justify-center rounded-xl bg-slate-800 p-1">
          <button 
            onClick={() => setSide('BUY')}
            className={`flex-1 rounded-lg py-2 text-sm font-bold tracking-wide transition-colors ${side === 'BUY' ? 'bg-success text-white' : 'text-slate-500'}`}
          >
            BUY
          </button>
          <button 
            onClick={() => setSide('SELL')}
            className={`flex-1 rounded-lg py-2 text-sm font-bold tracking-wide transition-colors ${side === 'SELL' ? 'bg-danger text-white' : 'text-slate-500'}`}
          >
            SELL
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Quantity</label>
            <input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full bg-slate-900 border-0 rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary text-white font-bold" 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</label>
            <input 
              type="number" 
              value={price} 
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full bg-slate-900 border-0 rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary text-white font-bold" 
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">Product Type</label>
          <div className="flex gap-3">
            <button className="flex-1 py-2.5 rounded-lg bg-primary/10 border-2 border-primary text-primary font-medium text-sm">
              CNC <span className="block text-[10px] opacity-70">Longterm</span>
            </button>
            <button className="flex-1 py-2.5 rounded-lg bg-slate-900 border-2 border-transparent text-slate-500 font-medium text-sm">
              MIS <span className="block text-[10px] opacity-70">Intraday</span>
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-500">Required Margin</span>
            <span className="text-sm font-bold text-white">₹{(quantity * price).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-500">Available Margin</span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-white">₹45,210.00</span>
              <PlusCircle size={14} className="text-primary" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 italic">
          <Shield size={14} />
          <span>Double confirmation enabled for this account</span>
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="relative w-full h-14 bg-slate-800 rounded-full flex items-center justify-center overflow-hidden group">
          <motion.div 
            drag="x"
            dragConstraints={{ left: 0, right: 260 }}
            className={`absolute left-1 top-1 bottom-1 w-[30%] rounded-full flex items-center justify-center cursor-pointer z-10 ${side === 'BUY' ? 'bg-success' : 'bg-danger'}`}
          >
            <ChevronRight size={24} className="text-white" />
          </motion.div>
          <span className="text-slate-500 font-bold text-sm pointer-events-none uppercase">SWIPE TO {side}</span>
        </div>
      </div>
    </div>
  );
}

function AlertsScreen() {
  const [priceAlerts, setPriceAlerts] = useState([
    { id: 1, symbol: 'NIFTY 50 INDEX', target: 22600.00, type: 'above', ltp: 22450.20, progress: 75 },
    { id: 2, symbol: 'HDFC BANK', target: 1450.00, type: 'above', ltp: 1424.20, progress: 40 },
    { id: 3, symbol: 'GOLD MINI', target: 66000.00, type: 'below', ltp: 65420.00, progress: 90 }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newAlert, setNewAlert] = useState({ symbol: '', target: '', type: 'above' });

  const addAlert = () => {
    if (!newAlert.symbol || !newAlert.target) return;
    const alert = {
      id: Date.now(),
      symbol: newAlert.symbol.toUpperCase(),
      target: parseFloat(newAlert.target),
      type: newAlert.type,
      ltp: parseFloat(newAlert.target) * 0.98, // Mock LTP
      progress: 0
    };
    setPriceAlerts([alert, ...priceAlerts]);
    setIsAdding(false);
    setNewAlert({ symbol: '', target: '', type: 'above' });
  };

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4">
        <button className="text-slate-100"><ArrowLeft size={24} /></button>
        <h2 className="text-lg font-bold">Index & Commodity Alerts</h2>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="size-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20"
        >
          {isAdding ? <ArrowLeft size={24} /> : <Plus size={24} />}
        </button>
      </header>

      <div className="px-4">
        <div className="flex border-b border-slate-800">
          <button className="flex-1 border-b-2 border-primary text-primary py-3 text-sm font-bold">Active Alerts</button>
          <button className="flex-1 text-slate-500 py-3 text-sm font-bold">Alert History</button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {isAdding ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4"
          >
            <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Create Price Alert</h3>
            <div className="space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Symbol</label>
                <input 
                  value={newAlert.symbol}
                  onChange={(e) => setNewAlert({...newAlert, symbol: e.target.value})}
                  placeholder="e.g. RELIANCE"
                  className="bg-bg-dark border border-slate-800 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Target Price</label>
                <input 
                  type="number"
                  value={newAlert.target}
                  onChange={(e) => setNewAlert({...newAlert, target: e.target.value})}
                  placeholder="0.00"
                  className="bg-bg-dark border border-slate-800 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Trigger Type</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setNewAlert({...newAlert, type: 'above'})}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${newAlert.type === 'above' ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-800 border-transparent text-slate-500'}`}
                  >
                    Price Above
                  </button>
                  <button 
                    onClick={() => setNewAlert({...newAlert, type: 'below'})}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${newAlert.type === 'below' ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-800 border-transparent text-slate-500'}`}
                  >
                    Price Below
                  </button>
                </div>
              </div>
              <button 
                onClick={addAlert}
                className="w-full bg-primary text-white font-bold py-3 rounded-xl mt-2 shadow-lg shadow-primary/20"
              >
                Set Alert
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Set New Trigger</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <TrendingUp size={20} className="text-primary mb-1" />
                  <span className="text-[11px] font-bold">% Change</span>
                </button>
                <button className="flex flex-col items-center justify-center bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <Calculator size={20} className="text-primary mb-1" />
                  <span className="text-[11px] font-bold">Manual P&L</span>
                </button>
              </div>
            </div>

            <section className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest">Price Targets</h3>
                <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">{priceAlerts.length} Active</span>
              </div>
              {priceAlerts.map(alert => (
                <div key={alert.id} className="bg-slate-900 rounded-2xl p-4 border border-slate-800 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <BarChart3 size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white">{alert.symbol}</h4>
                      <p className="text-[10px] text-slate-500">LTP: {alert.ltp.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-primary">{alert.target.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">
                        {alert.type === 'above' ? 'Crosses Above' : 'Crosses Below'}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 mb-2 overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: `${alert.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <p className="text-[10px] text-slate-500 italic">Created on {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
                    <div className="flex gap-2">
                      <button className="p-1.5 text-slate-500 hover:text-white"><Settings size={14} /></button>
                      <button 
                        onClick={() => setPriceAlerts(priceAlerts.filter(a => a.id !== alert.id))}
                        className="p-1.5 text-slate-500 hover:text-danger"
                      >
                        <PlusCircle size={14} className="rotate-45" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <section className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest">Manual P&L Triggers</h3>
                <span className="text-[10px] bg-danger/10 text-danger px-2 py-0.5 rounded-full font-bold">1 Critical</span>
              </div>
              <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Commodity</p>
                    <h4 className="text-base font-bold text-white">CRUDE OIL JUN FUT</h4>
                  </div>
                  <span className="bg-danger/10 text-danger px-2 py-0.5 rounded text-[10px] font-bold">Manual SL</span>
                </div>
                <div className="flex items-center justify-between py-3 border-y border-slate-800 mb-3">
                  <div>
                    <p className="text-[10px] text-slate-500 font-medium">Exit if Loss exceeds</p>
                    <p className="text-lg font-black text-danger">- ₹12,500</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-medium">Current P&L</p>
                    <p className="text-lg font-black text-success">+ ₹2,400</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 h-9 bg-slate-800 rounded-lg text-xs font-bold">Snooze</button>
                  <button className="flex-1 h-9 bg-slate-800 rounded-lg text-xs font-bold">Modify</button>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

function ChatScreen() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center p-4 border-b border-slate-800">
        <button className="mr-3"><ArrowLeft size={24} /></button>
        <div className="flex-1">
          <h2 className="text-lg font-bold">#BankNifty-Talk</h2>
          <p className="text-xs text-slate-500 font-medium">1,248 traders active</p>
        </div>
        <button className="size-10 bg-slate-800 rounded-full flex items-center justify-center"><Info size={20} /></button>
      </header>

      <nav className="border-b border-slate-800 flex px-4 gap-6">
        <button className="border-b-2 border-primary text-primary py-3 text-sm font-bold">Chat</button>
        <button className="text-slate-500 py-3 text-sm font-bold">Live Charts</button>
        <button className="text-slate-500 py-3 text-sm font-bold">Triggers</button>
      </nav>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="flex items-start gap-3">
          <img src="https://picsum.photos/seed/t1/40/40" className="rounded-full size-10" alt="Avatar" referrerPolicy="no-referrer" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">TraderAlpha</span>
              <span className="bg-success/10 text-success text-[10px] font-bold px-2 py-0.5 rounded border border-success/20 uppercase">Bullish</span>
              <span className="text-[10px] text-slate-500">10:42 AM</span>
            </div>
            <div className="bg-slate-800 p-3 rounded-xl rounded-tl-none text-sm">
              Bank Nifty looking strong on the 15m. Volume is picking up near 46500.
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <img src="https://picsum.photos/seed/t2/40/40" className="rounded-full size-10" alt="Avatar" referrerPolicy="no-referrer" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">SignalMaster</span>
              <span className="bg-slate-500/10 text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded border border-slate-500/20 uppercase">Neutral</span>
              <span className="text-[10px] text-slate-500">10:45 AM</span>
            </div>
            <div className="bg-slate-800 p-3 rounded-xl rounded-tl-none text-sm">
              Shared a live chart analysis. Look at the RSI divergence.
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-800 mt-2">
              <img src="https://picsum.photos/seed/chart/300/180" alt="Chart" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-end gap-2 bg-slate-900 rounded-2xl p-2 border border-slate-800">
          <button className="p-2 text-slate-500"><PlusCircle size={20} /></button>
          <textarea className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 resize-none" placeholder="Share analysis or alert..." rows={1}></textarea>
          <button className="bg-primary text-white p-2 rounded-xl"><Send size={20} /></button>
        </div>
      </div>
    </div>
  );
}

function SettingsScreen() {
  return (
    <div className="flex flex-col">
      <header className="flex items-center p-4 border-b border-slate-800 sticky top-0 bg-bg-dark/80 backdrop-blur-md z-10">
        <button className="mr-3"><ArrowLeft size={24} /></button>
        <h2 className="text-lg font-bold">Broker Connections</h2>
      </header>

      <div className="p-4 space-y-6">
        <div className="space-y-2">
          <h3 className="text-xl font-bold">Your Portfolio Links</h3>
          <p className="text-slate-500 text-sm">Manage API integrations for your active trading accounts.</p>
        </div>

        <div className="space-y-4">
          <BrokerCard name="Zerodha Kite" initial="Z" color="bg-orange-500" connected={true} />
          <BrokerCard name="Groww" initial="G" color="bg-emerald-600" connected={false} />
          <BrokerCard name="Angel One" initial="A" color="bg-blue-600" connected={true} />
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <Shield size={18} />
            <h4 className="font-bold text-sm uppercase tracking-wide">Security & API Keys</h4>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your API Secrets and access tokens are encrypted and stored in our secure backend vaults. NiftyDesk never stores plain-text passwords.
          </p>
        </div>
      </div>
    </div>
  );
}

function BrokerCard({ name, initial, color, connected }: { name: string, initial: string, color: string, connected: boolean }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-slate-900 p-4 border border-slate-800">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <div className={`size-12 rounded-lg ${color} flex items-center justify-center text-white font-bold text-xl`}>
            {initial}
          </div>
          <div>
            <h4 className="text-white text-base font-bold">{name}</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`size-2 rounded-full ${connected ? 'bg-emerald-500' : 'bg-slate-500'}`}></span>
              <p className={`${connected ? 'text-emerald-400' : 'text-slate-500'} text-xs font-medium uppercase tracking-wider`}>
                {connected ? 'Connected' : 'Not Connected'}
              </p>
            </div>
          </div>
        </div>
        {connected ? (
          <button className="h-9 px-4 bg-slate-800 text-white rounded-lg text-sm font-semibold">Edit</button>
        ) : (
          <button className="h-9 px-4 bg-primary text-white rounded-lg text-sm font-semibold">Connect</button>
        )}
      </div>
    </div>
  );
}

function CalculatorScreen() {
  const [buyPrice, setBuyPrice] = useState<string>('');
  const [sellPrice, setSellPrice] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  const [charges, setCharges] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const b = parseFloat(buyPrice) || 0;
    const s = parseFloat(sellPrice) || 0;
    const q = parseFloat(quantity) || 0;
    const c = parseFloat(charges) || 0;
    const pnl = (s - b) * q - c;
    setResult(pnl);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center p-4 border-b border-slate-800 sticky top-0 bg-bg-dark/80 backdrop-blur-md z-10">
        <button className="mr-3"><ArrowLeft size={24} /></button>
        <h2 className="text-lg font-bold">Daily P&L Calculator</h2>
      </header>

      <div className="p-4 space-y-6">
        <div className="flex h-11 items-center justify-center rounded-xl bg-slate-800 p-1">
          <button className="flex-1 bg-primary text-white rounded-lg py-2 text-sm font-semibold">Live Mode</button>
          <button className="flex-1 text-slate-500 py-2 text-sm font-semibold">Paper Mode</button>
        </div>

        <section className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Calculator size={20} className="text-primary" />
            <h3 className="text-base font-bold">Trade Details</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Buy Price</span>
              <input 
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="w-full rounded-xl bg-slate-800 border-slate-700 text-white focus:ring-primary py-3 px-4 text-lg font-semibold" 
                placeholder="0.00" 
                type="number" 
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Sell Price</span>
              <input 
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                className="w-full rounded-xl bg-slate-800 border-slate-700 text-white focus:ring-primary py-3 px-4 text-lg font-semibold" 
                placeholder="0.00" 
                type="number" 
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Quantity</span>
              <input 
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full rounded-xl bg-slate-800 border-slate-700 text-white focus:ring-primary py-3 px-4 text-lg font-semibold" 
                placeholder="0" 
                type="number" 
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Charges/Tax</span>
              <input 
                value={charges}
                onChange={(e) => setCharges(e.target.value)}
                className="w-full rounded-xl bg-slate-800 border-slate-700 text-white focus:ring-primary py-3 px-4 text-lg font-semibold" 
                placeholder="0.00" 
                type="number" 
              />
            </label>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-800 flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-sm mb-1">Estimated Net P&L</p>
              <p className={`text-3xl font-bold tracking-tight ${result === null ? 'text-slate-500' : result >= 0 ? 'text-success' : 'text-danger'}`}>
                {result === null ? '₹0.00' : `${result >= 0 ? '+' : ''}₹${result.toLocaleString()}`}
              </p>
            </div>
            <button 
              onClick={calculate}
              className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-primary/20"
            >
              Calculate
            </button>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Daily Summary</h3>
            <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded">Last 7 Days</span>
          </div>
          <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800">
            <div className="flex items-end justify-between h-40 gap-2 px-2">
              {[60, 45, 30, 85, 40, 10, 70].map((h, i) => (
                <div key={i} className="flex flex-col items-center flex-1 gap-2">
                  <div 
                    className={`w-full rounded-t-md ${i === 6 ? 'bg-primary' : i === 2 ? 'bg-danger/80' : 'bg-success/80'}`} 
                    style={{ height: `${h}%` }}
                  ></div>
                  <span className="text-[10px] text-slate-500">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="flex flex-col">
      <header className="p-4 border-b border-slate-800">
        <h2 className="text-xl font-bold">Profile</h2>
      </header>
      <div className="p-6 flex flex-col items-center">
        <div className="size-24 rounded-full border-4 border-primary/20 overflow-hidden mb-4">
          <img src="https://picsum.photos/seed/user/200/200" alt="User" referrerPolicy="no-referrer" />
        </div>
        <h3 className="text-xl font-bold">John Doe</h3>
        <p className="text-slate-500 text-sm mb-6">Pro Trader • Joined Oct 2023</p>

        {/* Login KPIs */}
        <div className="w-full grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col items-center">
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Login Streak</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-primary">12</span>
              <span className="text-xs text-slate-400 font-medium">Days</span>
            </div>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col items-center">
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Total Sessions</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-primary">148</span>
              <span className="text-xs text-slate-400 font-medium">Logins</span>
            </div>
          </div>
        </div>

        {/* Subscription Card */}
        <div className="w-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-5 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3">
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">Active</span>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-xl bg-primary flex items-center justify-center text-white">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-white">NiftyDesk Pro</h4>
              <p className="text-slate-400 text-xs">Premium Trading Features</p>
            </div>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Next Billing</p>
              <p className="text-sm font-bold text-white">02 Apr 2026</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Plan</p>
              <p className="text-lg font-black text-primary">₹200<span className="text-xs font-medium text-slate-400">/mo</span></p>
            </div>
          </div>
        </div>
        
        <div className="w-full space-y-3">
          <ProfileItem icon={<User size={20} />} label="Personal Information" />
          <ProfileItem icon={<CreditCard size={20} />} label="Subscription & Billing" />
          <ProfileItem icon={<Shield size={20} />} label="Security & Privacy" />
          <ProfileItem icon={<Bell size={20} />} label="Notification Settings" />
          <ProfileItem icon={<History size={20} />} label="Trade History" />
          <ProfileItem icon={<Settings size={20} />} label="App Settings" />
        </div>
      </div>
    </div>
  );
}

function ProfileItem({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-800">
      <div className="flex items-center gap-3">
        <div className="text-primary">{icon}</div>
        <span className="font-medium">{label}</span>
      </div>
      <ChevronRight size={18} className="text-slate-500" />
    </button>
  );
}
