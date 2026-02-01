
import React, { useMemo, useState } from 'react';
import { Item, BOM, OnHand, OpenPO, CustomerDemand, SupplierItem, MRPResult, SupplierShortage } from '../types';
import { Download, Search, Printer, BrainCircuit, RefreshCcw, AlertCircle, TrendingDown, Clock, Package } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface MRPReportsViewProps {
  type: 'mrp-requirements' | 'mrp-supplier-shortage';
  data: {
    items: Item[];
    bom: BOM[];
    onHand: OnHand[];
    openPO: OpenPO[];
    demand: CustomerDemand[];
    supplierItems: SupplierItem[];
  };
}

const MRPReportsView: React.FC<MRPReportsViewProps> = ({ type, data }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);

  const results = useMemo(() => {
    const { items, bom, onHand, openPO, demand } = data;
    const mrpData: Record<string, MRPResult> = {};

    // 1. Calculate Gross Requirements (explode demand through BOM)
    const grossReqs: Record<string, number> = {};
    
    // Simplistic Single-level explosion for demo
    demand.forEach(d => {
      // Find children in BOM
      const components = bom.filter(b => b.parentItemId === d.itemId);
      components.forEach(comp => {
        grossReqs[comp.childItemId] = (grossReqs[comp.childItemId] || 0) + (comp.quantity * d.quantity);
      });
    });

    // 2. Aggregate Results
    items.filter(i => i.category === 'Raw' || i.category === 'Sub-Assembly').forEach(item => {
      const oh = onHand.filter(oh => oh.itemId === item.id).reduce((sum, curr) => sum + curr.quantity, 0);
      const po = openPO.filter(po => po.itemId === item.id).reduce((sum, curr) => sum + curr.quantity, 0);
      const gross = grossReqs[item.id] || 0;
      const net = Math.max(0, gross - (oh + po));

      mrpData[item.id] = {
        itemCode: item.code,
        itemDescription: item.description,
        uom: item.uom,
        onHand: oh,
        openPO: po,
        grossRequirement: gross,
        shortage: net
      };
    });

    return Object.values(mrpData);
  }, [data]);

  const supplierShortages = useMemo(() => {
    const sShortages: SupplierShortage[] = [];
    const shortageItems = results.filter(r => r.shortage > 0);

    shortageItems.forEach(short => {
      const itemRecord = data.items.find(i => i.code === short.itemCode);
      if (!itemRecord) return;

      const relations = data.supplierItems.filter(si => si.itemId === itemRecord.id);
      relations.forEach(rel => {
        const allocated = Math.ceil(short.shortage * (rel.allocationPercent / 100));
        sShortages.push({
          supplierName: rel.supplierId === 'S1' ? 'Global Steel Ltd' : 'Precise Bearings Inc',
          itemCode: short.itemCode,
          shortageQty: short.shortage,
          allocatedQty: allocated
        });
      });
    });

    return sShortages;
  }, [results, data]);

  const runAiAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        As an expert Supply Chain Planner, analyze the following MRP shortage data and provide 3 actionable insights to mitigate risks.
        
        Shortages:
        ${results.filter(r => r.shortage > 0).map(r => `${r.itemCode}: ${r.shortage} ${r.uom} shortage`).join('\n')}
        
        Available On Hand:
        ${results.map(r => `${r.itemCode}: ${r.onHand} ${r.uom}`).join('\n')}
        
        Keep it brief and professional. Focus on production impact and vendor negotiation.
      `;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });
      
      setAiInsight(response.text);
    } catch (error) {
      console.error('AI Analysis failed:', error);
      setAiInsight('Unable to generate AI insights at this time. Please check your network connection.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {type === 'mrp-requirements' ? 'Material Requirements Plan' : 'Supplier Shortage Allocation'}
          </h1>
          <p className="text-slate-500 text-sm">Calculated based on current demand, BOM, and inventory levels.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={runAiAnalysis}
            disabled={isAnalyzing}
            className="flex items-center gap-2 bg-indigo-50 text-indigo-600 border border-indigo-200 px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-100 transition-colors"
          >
            {isAnalyzing ? <RefreshCcw size={18} className="animate-spin" /> : <BrainCircuit size={18} />}
            <span>AI Supply Insights</span>
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-50">
            <Download size={18} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {aiInsight && (
        <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <BrainCircuit size={80} />
          </div>
          <div className="relative flex gap-4">
            <div className="bg-white/20 p-2 h-fit rounded-lg">
              <AlertCircle size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2">Nexus AI Intelligence Report</h4>
              <div className="text-sm text-indigo-50 leading-relaxed whitespace-pre-wrap">
                {aiInsight}
              </div>
              <button onClick={() => setAiInsight(null)} className="mt-4 text-xs font-bold uppercase tracking-wider text-indigo-200 hover:text-white underline underline-offset-4">
                Dismiss Insight
              </button>
            </div>
          </div>
        </div>
      )}

      {type === 'mrp-requirements' ? (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
             <div className="flex gap-4">
               <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg border border-red-100 text-xs font-bold">
                 <AlertCircle size={14} />
                 {results.filter(r => r.shortage > 0).length} Critical Shortages
               </div>
               <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100 text-xs font-bold">
                 <Package size={14} />
                 {results.filter(r => r.shortage === 0).length} In-Stock
               </div>
             </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <th className="px-6 py-4">Item Code</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-center">UOM</th>
                <th className="px-6 py-4 text-right">On-Hand</th>
                <th className="px-6 py-4 text-right">Open PO</th>
                <th className="px-6 py-4 text-right">Gross Req.</th>
                <th className="px-6 py-4 text-right">Shortage Qty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((r, i) => (
                <tr key={i} className={`hover:bg-slate-50 transition-colors ${r.shortage > 0 ? 'bg-red-50/20' : ''}`}>
                  <td className="px-6 py-4 text-sm font-mono font-bold text-slate-900">{r.itemCode}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{r.itemDescription}</td>
                  <td className="px-6 py-4 text-sm text-center">{r.uom}</td>
                  <td className="px-6 py-4 text-sm text-right text-slate-500">{r.onHand.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-right text-indigo-600 font-medium">{r.openPO.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-right text-slate-900">{r.grossRequirement.toLocaleString()}</td>
                  <td className={`px-6 py-4 text-sm text-right font-bold ${r.shortage > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {r.shortage > 0 ? `-${r.shortage.toLocaleString()}` : '0'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <th className="px-6 py-4">Supplier Name</th>
                <th className="px-6 py-4">Item Code</th>
                <th className="px-6 py-4 text-right">Total Net Shortage</th>
                <th className="px-6 py-4 text-right">Allocated Purchase Qty</th>
                <th className="px-6 py-4 text-center">Procurement Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {supplierShortages.map((s, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">{s.supplierName}</td>
                  <td className="px-6 py-4 text-sm font-mono text-indigo-600">{s.itemCode}</td>
                  <td className="px-6 py-4 text-sm text-right font-medium text-slate-500">{s.shortageQty.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-right font-bold text-red-600">{s.allocatedQty.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Pending PO Draft</span>
                  </td>
                </tr>
              ))}
              {supplierShortages.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    No shortages detected. System inventory levels are optimal for current demand.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MRPReportsView;
