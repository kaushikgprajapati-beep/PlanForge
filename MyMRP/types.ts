
export enum MasterEntity {
  User = 'User',
  Role = 'Role',
  Organization = 'Organization',
  Warehouse = 'Warehouse',
  Factory = 'Factory',
  Batch = 'Batch',
  Item = 'Item',
  BOM = 'BOM',
  Routing = 'Routing',
  Supplier = 'Supplier',
  SupplierItem = 'SupplierItem',
  OpenPO = 'OpenPO',
  Customer = 'Customer',
  CustomerProduct = 'CustomerProduct',
  OnHand = 'OnHand'
}

export interface Item {
  id: string;
  code: string;
  description: string;
  uom: string;
  category: 'Raw' | 'Finished' | 'Sub-Assembly';
}

export interface BOM {
  id: string;
  parentItemId: string;
  childItemId: string;
  quantity: number;
}

export interface OnHand {
  id: string;
  itemId: string;
  warehouseId: string;
  quantity: number;
}

export interface OpenPO {
  id: string;
  itemId: string;
  supplierId: string;
  quantity: number;
  deliveryDate: string;
  isOverdue?: boolean;
}

export interface CustomerDemand {
  id: string;
  customerId: string;
  itemId: string;
  quantity: number;
  dueDate: string;
}

export interface SupplierItem {
  id: string;
  supplierId: string;
  itemId: string;
  leadTime: number; // days
  transitTime: number; // days
  allocationPercent: number; // 0-100
}

export interface Routing {
  id: string;
  itemId: string;
  operationName: string;
  resourceId: string;
  setupTime: number; // minutes
  cycleTime: number; // minutes per unit
}

export interface Resource {
  id: string;
  name: string;
  type: 'Machine' | 'Labor';
  dailyCapacityMinutes: number;
}

export interface ProductionOrder {
  id: string;
  itemId: string;
  quantity: number;
  startDate: string;
  endDate: string;
  status: 'Suggested' | 'Confirmed' | 'InProgress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
}

export interface Notification {
  id: string;
  type: 'Stockout' | 'LowStock' | 'OverduePO' | 'CapacityAlert';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  severity: 'Info' | 'Warning' | 'Critical';
}

export interface MRPResult {
  itemCode: string;
  itemDescription: string;
  uom: string;
  onHand: number;
  openPO: number;
  grossRequirement: number;
  shortage: number;
}

export interface SupplierShortage {
  supplierName: string;
  itemCode: string;
  shortageQty: number;
  allocatedQty: number;
}
