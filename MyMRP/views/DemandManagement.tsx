
import React, { useState } from 'react';
import { CustomerDemand, Item } from '../types';
import { Plus, Search, Calendar, User, Package, Trash2, Save, FileSpreadsheet } from 'lucide-react';

interface DemandManagementViewProps {
  demand: CustomerDemand[];
  setDemand: React.Dispatch<React.SetStateAction<CustomerDemand[]>>;
  items: Item[];
}

const DemandManagementView: React.FC<DemandManagementViewProps> = ({ demand, setDemand, items }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newEntry, setNewEntry] = useState({
    customerId: 'C1',
    itemId: items.find(i => i.category === 'Finished')?.id || '',
    quantity: 0,
    dueDate: new Date().toISOString().split('T')[0]
  });

  const handleAdd = () => {
    if (!newEntry.itemId || newEntry.quantity <= 0) return;
    const entry: CustomerDemand = {
      id: Math.random().toString(36).substr(2, 9),
      ...newEntry
    };
    setDemand([...demand, entry]);
    setIsAdding(false);
  };

  const removeEntry = (id: string) => {
    setDemand(demand.filter(d => d.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Demand Planning</h1>
          <p className="text-slate-500">Forecast and customer order requirements maintenance.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-slate-50">
            <FileSpreadsheet size={18} className="text-green-600" />
            <span>Import Excel</span>
          </button>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-indigo-700"
          >
            <Plus size={18} />
            <span>Add Demand</span>
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-white border-2 border-indigo-500 p-6 rounded-2xl shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Plus className="text-indigo-600" size={20} />
            New Demand Entry
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-500">Customer</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <select 
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                  value={newEntry.customerId}
                  onChange={(e) => setNewEntry({...newEntry, customerId: e.target.value})}
                >
                  <option value="C1">Global Motors Corp</option>
                  <option value="C2">Aerospace Dynamics</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-500">Finished Product</label>
              <div className="relative">
                <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <select 
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                  value={newEntry.itemId}
                  onChange={(e) => setNewEntry({...newEntry, itemId: e.target.value})}
                >
                  {items.filter(i => i.category === 'Finished').map(item => (
                    <option key={item.id} value={item.id}>{item.code} - {item.description}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-500">Quantity</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                value={newEntry.quantity}
                onChange={(e) => setNewEntry({...newEntry, quantity: parseInt(e.target.value) || 0})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-500">Due Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="date" 
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                  value={newEntry.dueDate}
                  onChange={(e) => setNewEntry({...newEntry, dueDate: e.target.value})}
                />
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button 
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button 
              onClick={handleAdd}
              className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-indigo-700"
            >
              <Save size={18} />
              Save Record
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Product Code</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4 text-center">Qty</th>
              <th className="px-6 py-4">Due Date</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {demand.map((d) => {
              const item = items.find(i => i.id === d.itemId);
              return (
                <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{d.customerId === 'C1' ? 'Global Motors' : 'Aerospace Dyn.'}</td>
                  <td className="px-6 py-4 text-sm font-mono text-indigo-600">{item?.code}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{item?.description}</td>
                  <td className="px-6 py-4 text-sm text-center font-bold text-slate-900">{d.quantity}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{d.dueDate}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Confirmed</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => removeEntry(d.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
            {demand.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                  No demand records found. Click "Add Demand" to begin.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DemandManagementView;
