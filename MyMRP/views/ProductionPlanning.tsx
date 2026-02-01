
import React, { useMemo, useState } from 'react';
import { Item, BOM, CustomerDemand, OnHand, ProductionOrder, Resource, Routing } from '../types';
import { MOCK_RESOURCES, MOCK_ROUTING } from '../constants';
import { 
  Calendar, CheckCircle2, Clock, Factory, Play, AlertCircle, 
  GanttChart, List, Plus, Save, TrendingUp, Zap, ChevronRight,
  RefreshCw, Info, ChevronLeft
} from 'lucide-react';

interface ProductionPlanningViewProps {
  items: Item[];
  bom: BOM[];
  demand: CustomerDemand[];
  onHand: OnHand[];
  orders: ProductionOrder[];
  setOrders: React.Dispatch<React.SetStateAction<ProductionOrder[]>>;
}

const ProductionPlanningView: React.FC<ProductionPlanningViewProps> = ({ 
  items, bom, demand, onHand, orders, setOrders 
}) => {
  const [viewType, setViewType] = useState<'list' | 'schedule'>('schedule');
  const [timelineStart] = useState(new Date());
  
  // Generate 14 days for the Gantt timeline
  const timelineDates = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => {
      const d = new Date(timelineStart);
      d.setDate(d.getDate() + i);
      return d;
    });
  }, [timelineStart]);

  const suggestedOrders = useMemo(() => {
    const fgShortages: Record<string, number> = {};
    
    demand.forEach(d => {
      const oh = onHand.filter(oh => oh.itemId === d.itemId).reduce((sum, curr) => sum + curr.quantity, 0);
      const needed = Math.max(0, d.quantity - oh);
      if (needed > 0) {
        fgShortages[d.itemId] = (fgShortages[d.itemId] || 0) + needed;
      }
    });

    const suggestions: ProductionOrder[] = [];
    Object.entries(fgShortages).forEach(([itemId, qty], index) => {
      const item = items.find(i => i.id === itemId);
      if (!item) return;

      const start = new Date(timelineStart);
      start.setDate(start.getDate() + (index * 2)); // Stagger them for visual demo
      const end = new Date(start);
      end.setDate(end.getDate() + 3);

      suggestions.push({
        id: `SUGG-${index + 1}`,
        itemId: itemId,
        quantity: qty,
        startDate: start.toISOString().split('T')[0],
        endDate: end.toISOString().split('T')[0],
        status: 'Suggested',
        priority: qty > 50 ? 'High' : 'Medium'
      });
    });

    return suggestions;
  }, [demand, onHand, items, timelineStart]);

  const confirmOrder = (orderId: string) => {
    const order = suggestedOrders.find(o => o.id === orderId);
    if (order) {
      setOrders(prev => [...prev, { ...order, status: 'Confirmed', id: `PO-${Math.floor(Math.random() * 10000)}` }]);
    }
  };

  const calculateCapacityUtilization = (resourceId: string) => {
    return resourceId === 'res1' ? 85 : 42;
  };

  // Helper to calculate pixel position for Gantt bars
  const getGanttPosition = (dateStr: string) => {
    const date = new Date(dateStr);
    const diffTime = date.getTime() - timelineStart.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return Math.max(0, diffDays * 120); // 120px per day
  };

  const getGanttWidth = (startStr: string, endStr: string) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return Math.max(40, (diffDays + 1) * 120);
  };

  const renderGanttChart = () => (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-4">
          <h3 className="font-bold text-slate-900 text-sm">Resource Timeline Scheduler</h3>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-indigo-600"></span>
              <span className="text-slate-500">Confirmed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-slate-200 border border-dashed border-slate-400"></span>
              <span className="text-slate-500">Suggested</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors"><ChevronLeft size={16} /></button>
          <span className="text-xs font-bold text-slate-600">Today - {timelineDates[13].toLocaleDateString()}</span>
          <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 transition-colors"><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex relative">
        {/* Sticky Resource Sidebar */}
        <div className="w-48 flex-shrink-0 bg-slate-50 border-r border-slate-200 z-20 sticky left-0">
          <div className="h-12 border-b border-slate-200 bg-slate-100/50"></div>
          {MOCK_RESOURCES.map(res => (
            <div key={res.id} className="h-24 border-b border-slate-100 p-4 flex flex-col justify-center">
              <p className="text-xs font-bold text-slate-900 truncate">{res.name}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{res.type}</p>
              <div className="mt-2 flex items-center gap-2">
                 <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                   <div className="bg-indigo-500 h-full" style={{ width: `${calculateCapacityUtilization(res.id)}%` }}></div>
                 </div>
                 <span className="text-[9px] font-bold text-slate-500">{calculateCapacityUtilization(res.id)}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Grid */}
        <div className="flex-1 min-w-max relative bg-slate-50/20">
          {/* Header Dates */}
          <div className="flex h-12 border-b border-slate-200 sticky top-0 bg-white z-10">
            {timelineDates.map((date, idx) => (
              <div key={idx} className="w-[120px] flex-shrink-0 border-r border-slate-100 flex flex-col items-center justify-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">{date.toLocaleDateString('en-US', { weekday: 'short' })}</p>
                <p className="text-xs font-bold text-slate-900">{date.getDate()} {date.toLocaleDateString('en-US', { month: 'short' })}</p>
              </div>
            ))}
          </div>

          {/* Rows */}
          <div className="relative">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 flex pointer-events-none">
              {timelineDates.map((_, idx) => (
                <div key={idx} className="w-[120px] h-full border-r border-slate-100"></div>
              ))}
            </div>

            {/* Content Rows */}
            {MOCK_RESOURCES.map(res => {
              // Find all orders (suggested + confirmed) assigned to this resource
              // For simulation: we match by routing if resourceId matches
              const resourceOrders = [...suggestedOrders, ...orders].filter(o => {
                const route = MOCK_ROUTING.find(r => r.itemId === o.itemId);
                return route?.resourceId === res.id;
              });

              return (
                <div key={res.id} className="h-24 border-b border-slate-100 relative group hover:bg-white transition-colors">
                  {resourceOrders.map((order, oIdx) => {
                    const item = items.find(i => i.id === order.itemId);
                    const left = getGanttPosition(order.startDate);
                    const width = getGanttWidth(order.startDate, order.endDate);
                    const isSuggested = order.status === 'Suggested';

                    return (
                      <div 
                        key={order.id}
                        className={`absolute top-4 h-12 rounded-xl flex flex-col justify-center px-3 shadow-sm border transition-all cursor-pointer hover:z-30 hover:scale-[1.02]
                          ${isSuggested 
                            ? 'bg-slate-50 border-dashed border-slate-400 text-slate-600' 
                            : 'bg-indigo-600 border-indigo-700 text-white'
                          }`}
                        style={{ left, width, marginTop: oIdx * 4 }}
                      >
                        <div className="flex items-center justify-between gap-2 overflow-hidden">
                          <p className="text-[10px] font-bold truncate">{item?.code}</p>
                          <span className={`text-[8px] px-1 rounded-sm uppercase font-bold bg-white/20`}>{order.quantity}</span>
                        </div>
                        <p className="text-[9px] opacity-70 truncate">{item?.description}</p>
                        
                        {/* Status/Priority Indicators */}
                        <div className="absolute -top-1 -right-1 flex gap-1">
                          {order.priority === 'High' && (
                            <div className="w-2 h-2 rounded-full bg-red-500 border border-white"></div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* Today marker */}
            <div className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10 pointer-events-none" style={{ left: 0 }}>
              <div className="absolute top-0 -translate-x-1/2 bg-red-500 text-white text-[8px] px-1 rounded-sm">NOW</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex gap-4">
          <p className="flex items-center gap-1"><Info size={12} /> Double-click a bar to edit schedule</p>
          <p className="flex items-center gap-1"><RefreshCw size={12} /> Last automated reschedule: 12 minutes ago</p>
        </div>
        <p>Resolution: 1 Day</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Factory className="text-indigo-600" />
            Production Planning & Scheduling
          </h1>
          <p className="text-slate-500 text-sm">Convert forecasts into feasible manufacturing schedules.</p>
        </div>
        <div className="flex bg-white border border-slate-200 p-1 rounded-xl">
          <button 
            onClick={() => setViewType('schedule')}
            className={`flex items-center gap-2 px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${viewType === 'schedule' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <GanttChart size={16} />
            Gantt View
          </button>
          <button 
            onClick={() => setViewType('list')}
            className={`flex items-center gap-2 px-4 py-1.5 text-sm font-semibold rounded-lg transition-all ${viewType === 'list' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <List size={16} />
            Order List
          </button>
        </div>
      </div>

      {/* Resource Capacity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MOCK_RESOURCES.map(res => {
          const util = calculateCapacityUtilization(res.id);
          return (
            <div key={res.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${res.type === 'Machine' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    <Zap size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{res.name}</h4>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">{res.type} Capacity</p>
                  </div>
                </div>
                <span className={`text-xs font-bold ${util > 80 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {util}% Utilized
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${util > 80 ? 'bg-red-500' : 'bg-indigo-500'}`} 
                  style={{ width: `${util}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {viewType === 'schedule' ? (
        renderGanttChart()
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="font-bold text-slate-900 text-sm">Suggested Production Orders (From MRP)</h3>
                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                  <RefreshCw size={12} />
                  Recalculate
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                      <th className="px-6 py-4">Item</th>
                      <th className="px-6 py-4 text-center">Qty</th>
                      <th className="px-6 py-4">Timeline</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {suggestedOrders.map((order) => {
                      const item = items.find(i => i.id === order.itemId);
                      return (
                        <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-slate-900">{item?.code}</p>
                            <p className="text-xs text-slate-500">{item?.description}</p>
                          </td>
                          <td className="px-6 py-4 text-sm text-center font-mono">{order.quantity}</td>
                          <td className="px-6 py-4 text-xs text-slate-500">
                            {order.startDate} → {order.endDate}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                              order.priority === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                            }`}>
                              {order.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => confirmOrder(order.id)}
                              className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-700 flex items-center gap-2 ml-auto"
                            >
                              <Save size={14} />
                              Confirm
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock size={18} className="text-indigo-600" />
                Confirmed Production
              </h3>
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-xl">
                    <p className="text-sm text-slate-400">No active production runs.</p>
                  </div>
                ) : (
                  orders.map(order => {
                    const item = items.find(i => i.id === order.itemId);
                    return (
                      <div key={order.id} className="p-3 border border-slate-100 rounded-xl hover:border-indigo-200 transition-colors group cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded-full">#{order.id}</span>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                            In Progress
                          </div>
                        </div>
                        <p className="text-sm font-bold text-slate-900">{item?.code}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <TrendingUp size={14} className="text-slate-400" />
                            <span>{order.quantity} units</span>
                          </div>
                          <button className="text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ChevronRight size={16} />
                          </button>
                        </div>
                        <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full w-[35%]"></div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductionPlanningView;
