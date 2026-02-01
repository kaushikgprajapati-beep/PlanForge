
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Search, Bell, User, ChevronDown, ChevronRight, 
  LayoutDashboard, Database, ClipboardCheck, BarChart3, 
  Settings, LogOut, Download, Plus, Filter, RefreshCw, Cpu
} from 'lucide-react';
import { 
  MENU_ITEMS, MOCK_ITEMS, MOCK_BOM, MOCK_ON_HAND, MOCK_OPEN_PO, 
  MOCK_DEMAND, MOCK_SUPPLIER_ITEMS, MOCK_NOTIFICATIONS 
} from './constants';
import { 
  MasterEntity, Item, BOM, OnHand, OpenPO, CustomerDemand, 
  SupplierItem, Notification, ProductionOrder 
} from './types';
import DashboardView from './views/Dashboard';
import MasterDataView from './views/MasterData';
import DemandManagementView from './views/DemandManagement';
import MRPReportsView from './views/MRPReports';
import ProductionPlanningView from './views/ProductionPlanning';
import NotificationCenter from './components/NotificationCenter';
import PlanForgeGear from './images/PlanForgeGearIc.png';


const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSubTab, setActiveSubTab] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['master-data', 'reports']);

  // Shared Data State
  const [items] = useState<Item[]>(MOCK_ITEMS);
  const [bom] = useState<BOM[]>(MOCK_BOM);
  const [onHand] = useState<OnHand[]>(MOCK_ON_HAND);
  const [openPO] = useState<OpenPO[]>(MOCK_OPEN_PO);
  const [demand, setDemand] = useState<CustomerDemand[]>(MOCK_DEMAND);
  const [supplierItems] = useState<SupplierItem[]>(MOCK_SUPPLIER_ITEMS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [productionOrders, setProductionOrders] = useState<ProductionOrder[]>([]);

  const toggleMenu = (id: string) => {
    setExpandedMenus(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView notifications={notifications} />;
      case 'master-data':
        return <MasterDataView entity={activeSubTab as MasterEntity} />;
      case 'demand':
        return <DemandManagementView demand={demand} setDemand={setDemand} items={items} />;
      case 'production':
        return <ProductionPlanningView 
          items={items} 
          bom={bom} 
          demand={demand} 
          onHand={onHand}
          orders={productionOrders}
          setOrders={setProductionOrders}
        />;
      case 'reports':
        return (
          <MRPReportsView 
            type={activeSubTab as 'mrp-requirements' | 'mrp-supplier-shortage'} 
            data={{ items, bom, onHand, openPO, demand, supplierItems }}
          />
        );
      default:
        return <DashboardView notifications={notifications} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col z-50`}>
        <div className="p-4 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <img src={PlanForgeGear} alt="Logo" className="w-6 h-6 object-contain" />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl text-white tracking-tight">PlanForge</span>}
        </div>

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-slate-700">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => {
                  if (item.children) {
                    toggleMenu(item.id);
                  } else {
                    setActiveTab(item.id);
                    setActiveSubTab(null);
                  }
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors
                  ${activeTab === item.id && !item.children ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}
                  ${!isSidebarOpen ? 'justify-center' : ''}`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </div>
                {isSidebarOpen && item.children && (
                  expandedMenus.includes(item.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                )}
              </button>

              {isSidebarOpen && item.children && expandedMenus.includes(item.id) && (
                <div className="bg-slate-950/50 py-1">
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setActiveSubTab(child.id);
                      }}
                      className={`w-full flex items-center gap-3 px-10 py-2 text-sm transition-colors
                        ${activeSubTab === child.id ? 'text-indigo-400 font-semibold' : 'hover:text-white text-slate-400'}`}
                    >
                      {child.icon}
                      <span>{child.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 w-full px-2 py-2 text-slate-400 hover:text-white transition-colors">
            <LogOut size={18} />
            {isSidebarOpen && <span className="text-sm font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search resources, items, orders..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm w-80 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationCenter notifications={notifications} setNotifications={setNotifications} />
            <div className="h-8 w-px bg-slate-200"></div>
            <button className="flex items-center gap-2 pl-2 pr-1 py-1 hover:bg-slate-100 rounded-lg transition-colors">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">Admin User</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">System Admin</p>
              </div>
              <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">
                AU
              </div>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
