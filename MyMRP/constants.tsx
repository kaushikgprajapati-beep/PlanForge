
import React from 'react';
import { 
  Users, Shield, Building2, Package, 
  Layers, Settings2, Truck, Link, ShoppingCart, Users2, 
  ClipboardList, Boxes, LineChart, FileText, AlertCircle,
  CalendarDays, Bell
} from 'lucide-react';
import { MasterEntity, Item, BOM, OnHand, OpenPO, CustomerDemand, SupplierItem, Resource, Routing, Notification } from './types';

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LineChart size={18} /> },
  { 
    id: 'master-data', 
    label: 'Master Data', 
    icon: <Settings2 size={18} />,
    children: [
      { id: MasterEntity.User, label: 'Users', icon: <Users size={16} /> },
      { id: MasterEntity.Role, label: 'Roles', icon: <Shield size={16} /> },
      { id: MasterEntity.Organization, label: 'Organization', icon: <Building2 size={16} /> },
      { id: MasterEntity.Item, label: 'Items', icon: <Package size={16} /> },
      { id: MasterEntity.BOM, label: 'Bill of Materials', icon: <Layers size={16} /> },
      { id: MasterEntity.Routing, label: 'Routing/Resources', icon: <Settings2 size={16} /> },
      { id: MasterEntity.Supplier, label: 'Suppliers & Sites', icon: <Truck size={16} /> },
      { id: MasterEntity.SupplierItem, label: 'Supplier & Item', icon: <Link size={16} /> },
      { id: MasterEntity.Customer, label: 'Customers & Sites', icon: <Users2 size={16} /> },
      { id: MasterEntity.CustomerProduct, label: 'Customer & Product', icon: <Link size={16} /> },
      { id: MasterEntity.Batch, label: 'Active Batches', icon: <ClipboardList size={16} /> },
      { id: MasterEntity.OpenPO, label: 'Open POs', icon: <ShoppingCart size={16} /> },
      { id: MasterEntity.OnHand, label: 'On-Hand Inventory', icon: <Boxes size={16} /> },
    ]
  },
  { id: 'demand', label: 'Demand Planning', icon: <FileText size={18} /> },
  { id: 'production', label: 'Production Scheduling', icon: <CalendarDays size={18} /> },
  { 
    id: 'reports', 
    label: 'MRP Reports', 
    icon: <LineChart size={18} />,
    children: [
      { id: 'mrp-requirements', label: 'Material Requirements', icon: <AlertCircle size={16} /> },
      { id: 'mrp-supplier-shortage', label: 'Supplier Shortages', icon: <Truck size={16} /> },
    ]
  },
];

export const MOCK_ITEMS: Item[] = [
  { id: '1', code: 'FG-001', description: 'Industrial Gearbox X1', uom: 'EA', category: 'Finished' },
  { id: '2', code: 'SA-001', description: 'Gear Assembly', uom: 'EA', category: 'Sub-Assembly' },
  { id: '3', code: 'RM-001', description: 'Steel Plate 10mm', uom: 'KG', category: 'Raw' },
  { id: '4', code: 'RM-002', description: 'Bearing Type-Z', uom: 'EA', category: 'Raw' },
];

export const MOCK_RESOURCES: Resource[] = [
  { id: 'res1', name: 'Assembly Line A', type: 'Machine', dailyCapacityMinutes: 480 },
  { id: 'res2', name: 'Precision CNC 01', type: 'Machine', dailyCapacityMinutes: 1440 },
  { id: 'res3', name: 'Welding Team Alpha', type: 'Labor', dailyCapacityMinutes: 960 },
];

export const MOCK_ROUTING: Routing[] = [
  { id: 'r1', itemId: '1', operationName: 'Final Assembly', resourceId: 'res1', setupTime: 30, cycleTime: 45 },
  { id: 'r2', itemId: '2', operationName: 'Component Machining', resourceId: 'res2', setupTime: 120, cycleTime: 15 },
];

export const MOCK_BOM: BOM[] = [
  { id: 'b1', parentItemId: '1', childItemId: '2', quantity: 1 },
  { id: 'b2', parentItemId: '2', childItemId: '3', quantity: 15.5 },
  { id: 'b3', parentItemId: '2', childItemId: '4', quantity: 4 },
];

export const MOCK_ON_HAND: OnHand[] = [
  { id: 'oh1', itemId: '3', warehouseId: 'W1', quantity: 500 },
  { id: 'oh2', itemId: '4', warehouseId: 'W1', quantity: 12 },
];

export const MOCK_OPEN_PO: OpenPO[] = [
  { id: 'po1', itemId: '3', supplierId: 'S1', quantity: 1000, deliveryDate: '2023-11-01', isOverdue: true },
  { id: 'po2', itemId: '4', supplierId: 'S2', quantity: 500, deliveryDate: '2023-12-15' },
];

export const MOCK_DEMAND: CustomerDemand[] = [
  { id: 'd1', customerId: 'C1', itemId: '1', quantity: 50, dueDate: '2023-12-20' },
  { id: 'd2', customerId: 'C2', itemId: '1', quantity: 100, dueDate: '2024-01-10' },
];

export const MOCK_SUPPLIER_ITEMS: SupplierItem[] = [
  { id: 'si1', supplierId: 'S1', itemId: '3', leadTime: 14, transitTime: 3, allocationPercent: 100 },
  { id: 'si2', supplierId: 'S2', itemId: '4', leadTime: 7, transitTime: 2, allocationPercent: 100 },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { 
    id: 'n1', 
    type: 'OverduePO', 
    title: 'Overdue Purchase Order', 
    message: 'PO #PO-2023-001 for Steel Plate is 15 days overdue.', 
    timestamp: '2023-11-15T09:00:00Z', 
    isRead: false, 
    severity: 'Critical' 
  },
  { 
    id: 'n2', 
    type: 'LowStock', 
    title: 'Low Stock Alert', 
    message: 'Bearing Type-Z inventory dropped below safety level (12 units remaining).', 
    timestamp: '2023-11-16T14:30:00Z', 
    isRead: false, 
    severity: 'Warning' 
  },
  { 
    id: 'n3', 
    type: 'Stockout', 
    title: 'Potential Stockout', 
    message: 'MRP suggests stockout for SA-001 by Dec 20 if production doesn\'t start.', 
    timestamp: '2023-11-17T08:15:00Z', 
    isRead: true, 
    severity: 'Critical' 
  },
];
