
import React, { useState, useEffect } from 'react';
import { MasterEntity } from '../types';
import { Plus, Search, Filter, Download, MoreHorizontal, Edit, Trash2, X } from 'lucide-react';

interface MasterDataViewProps {
  entity: MasterEntity;
}

// *** USER *** //
// This should match your FastAPI UserResponse model
interface UserResponse {
  username: string;
  userfullname?: string; // Optional field - matches backend
  email?: string;
  status: string;
  usertype?: string;
  supplier?: string;
  customer?: string;
  employeeid?: string;
  startdate?: string;
  enddate?: string;
}

// *** ORGANIZATION *** //
// This should match your FastAPI OrgResponse model
interface OrgResponse {
  OrgID: string;
  OrgCode: string;
  OrgName: string;
  OrgDescription?: string;
  Address?: string;
  City?: string;
  State?: string;
  Country?: string;
  Located?: string;
  Type?: string;
  Lat?: number;
  Long?: number;
  InvUOM?: string;
  OrgMngr?: string;
  OrgMngrPhone?: string;
  OrgMngrEmail?: string;
  WorkCalendar?: string;
  WorkHourPerDay?: number;
  status?: string;
  created_at?: string;
  createdby?: number;
  last_login?: string;
  startdate?: string;
  enddate?: string;
  WhsCapacityMin_sqft?: number;
  WhsCapacityMax_sqft?: number;
  WhsCapacityAlert?: number;
  WhsCleanCycle?: string;
  WhsCleanCycleDays?: number;
  ProdMaintCycle?: string;
  ProdCapacityFreqDays?: number;
  ProdCapacityMin_MT?: number;
  ProdCapacityMax_MT?: number;
  ProdCapacityAlert?: number;
  ThirdParty?: string;
  TPName?: string;
}

// *** ITEM *** //
// This should match your FastAPI ItemResponse model
interface ItemResponse {
  itemid: string;
  itemcode: string;
  itemdesc: string;
  puom?: string;
  suom?: string;
  itemtype?: string;
  safetystk?: number;
  minorderqty?: number;
  maxorderqty?: number;
  leadtime?: number;
  purchasable?: string;
  saleable?: string;
  makebuy?: string;
  produceable?: string;
  trading?: string;
  rawitem?: string;
  pkgitem?: string;
  spareitem?: string;
  purchaseorg?: string;
  salesorg?: string;
  productionorg?: string;
  dimensionx?: number;
  dimensiony?: number;
  weight?: number;
  abcclass?: string;
  customerclass?: string;
  salesclass?: string;
  storageclass?: string;
  glclass?: string;
  image1?: string;
  image2?: string;
  image3?: string;
  image4?: string;
  image5?: string;
  status?: string;
  created_at?: string;
  createdby?: number;
  last_login?: string;
  startdate?: string;
  enddate?: string;
}

// *** BOM *** //
// This should match your FastAPI BOMResponse model
interface BOMResponse {
  bom_id: string;
  product_code: string;
  product_desc: string;
  bom_version?: string;
  bom_status?: string;
  bom_class?: string;
  startdate?: string;
  enddate?: string;
  prod_quantity?: number;
  base_uom?: string;
  bom_type?: string;
  operation?: string;
  line_no?: number;
  itemcode?: string;
  itemdesc?: string;
  quantity_per?: number;
  component_uom?: string;
  scrap_factor?: number;
  itemtype?: string;
  supply_type?: string;
  lnstartdate?: string;
  lnenddate?: string;
  created_at?: string;
  createdby?: number;
  last_login?: string;
}

// *** SUPPLIER *** //
// This should match your FastAPI SupplierResponse model
interface SupplierResponse {
  supplierid: string;
  suppliername: string;
  suppliersite?: string;
  address?: string;
  city?: string;
  district?: string;
  zipcode?: number;
  state?: string;
  country?: string;
  supaltername?: string;
  supemail?: string;
  supsiteemail?: string;
  supcontactper?: string;
  supcontactno?: number;
  notificationflag?: string;
  workinghours_start?: string;
  workinghours_end?: string;
  sitelatitude?: string;
  sitelongitude?: string;
  mfgleadtime?: number;
  supplyleadtime?: number;
  vendortype?: string;
  onetimeflag?: string;
  parentvendor?: string;
  minorderqty?: number;
  maxorderqty?: number;
  smallbusinessflag?: string;
  standardindustryclass?: string;
  holdflag?: string;
  holdreason?: string;
  holdby?: number;
  holddate?: string;
  purholdflag?: string;
  purholdreason?: string;
  purholdby?: number;
  purholddate?: string;
  inspectionrequiredflag?: string;
  receiptrequiredflag?: number;
  qtyrcvtolerance?: number;
  daysearlyreceiptallowed?: number;
  dayslatereceiptallowed?: number;
  allowunorderedreceiptsflag?: string;
  status?: string;
  created_at?: string;
  createdby?: number;
  last_login?: string;
  startdate?: string;
  enddate?: string;
}

// *** CUSTOMER *** //
// This should match your FastAPI CustomerResponse model
interface CustomerResponse {
  custid: string;
  customername: string;
  customerclass?: string;
  customertype?: string;
  brand?: string;
  saleperson?: string;
  customersite?: string;
  address?: string;
  city?: string;
  district?: string;
  zipcode?: number;
  state?: string;
  country?: string;
  custaltername?: string;
  custemail?: string;
  custsiteemail?: string;
  custcontactper?: string;
  custcontactno?: number;
  notificationflag?: string;
  overshiptolerance?: number;
  undershiptolerance?: number;
  priority?: string;
  shipmentrcvprefday?: string;
  custtype?: string;
  saleschannel?: string;
  distributor?: string;
  distributorsite?: string;
  workinghours_start?: string;
  workinghours_end?: string;
  sitelatitude?: string;
  sitelongitude?: string;
  onetimeflag?: string;
  parentcustomer?: string;
  minorderqty?: number;
  maxorderqty?: number;
  smallbusinessflag?: string;
  standardindustryclass?: string;
  holdflag?: string;
  holdreason?: string;
  holdby?: number;
  holddate?: string;
  qtyshiptolerance?: number;
  daysearlyshipallowed?: number;
  dayslatershipallowed?: number;
  allowundershipflag?: string;
  status?: string;
  created_at?: string;
  createdby?: number;
  last_login?: string;
  startdate?: string;
  enddate?: string;
}

// *** SUPPLIER ITEM *** //
// This should match your FastAPI SupplierItemResponse model
interface SupplierItemResponse {
  supplieritemid: string;
  suppliername: string;
  suppliersite?: string;
  itemcode: string;
  itemdesc?: string;
  puom?: string;
  suom?: string;
  itemtype?: string;
  mfgleadtime?: number;
  supplyleadtime?: number;
  minorderqty?: number;
  maxorderqty?: number;
  status?: string;
  created_at?: string;
  createdby?: number;
  last_login?: string;
  startdate?: string;
  enddate?: string;
}

// For supplier dropdown
interface SupplierDropdownItem {
  supplierid: string;
  suppliername: string;
  suppliersite?: string;
}

// For item dropdown
interface ItemDropdownItem {
  itemid: string;
  itemcode: string;
  itemdesc?: string;
  puom?: string;
  suom?: string;
  itemtype?: string;
}

interface TableRow {
  id: number;
  col1: string;
  col2: string;
  col3: string;
  col4: string;
  col5: string;
  col6: string;
  col7: string;
  orgId?: string; // For Organization rows
  itemId?: string; // For Item rows
  bomId?: string; // For BOM rows
  supplierId?: string; // For Supplier rows
  customerId?: string; // For Customer rows
  supplierItemId?: string; // For SupplierItem rows
}

interface UserFormData {
  username: string;
  userfullname: string;
  email: string;
  password_hash: string;
  status: string;
  usertype: string;
  supplier: string;
  customer: string;
  employeeid: string;
  createdby: number;
  last_login: string;
  startdate: string;
  enddate: string;
  passworddate: string;
  passwordlife: number;
}

interface FormErrors {
  [key: string]: string;
}

interface OrgFormData {
  OrgCode: string;
  OrgName: string;
  OrgDescription: string;
  Address: string;
  City: string;
  State: string;
  Country: string;
  Located: string;
  Type: string;
  Lat: number | '';
  Long: number | '';
  InvUOM: string;
  OrgMngr: string;
  OrgMngrPhone: string;
  OrgMngrEmail: string;
  WorkCalendar: string;
  WorkHourPerDay: number | '';
  status: string;
  createdby: number;
  last_login: string;
  startdate: string;
  enddate: string;
  WhsCapacityMin_sqft: number | '';
  WhsCapacityMax_sqft: number | '';
  WhsCapacityAlert: number | '';
  WhsCleanCycle: string;
  WhsCleanCycleDays: number | '';
  ProdMaintCycle: string;
  ProdCapacityFreqDays: number | '';
  ProdCapacityMin_MT: number | '';
  ProdCapacityMax_MT: number | '';
  ProdCapacityAlert: number | '';
  ThirdParty: string;
  TPName: string;
}

interface ItemFormData {
  itemcode: string;
  itemdesc: string;
  puom: string;
  suom: string;
  itemtype: string;
  safetystk: number | '';
  minorderqty: number | '';
  maxorderqty: number | '';
  leadtime: number | '';
  purchasable: string;
  saleable: string;
  makebuy: string;
  produceable: string;
  trading: string;
  rawitem: string;
  pkgitem: string;
  spareitem: string;
  purchaseorg: string;
  salesorg: string;
  productionorg: string;
  dimensionx: number | '';
  dimensiony: number | '';
  weight: number | '';
  abcclass: string;
  customerclass: string;
  salesclass: string;
  storageclass: string;
  glclass: string;
  image1: string;
  image2: string;
  image3: string;
  image4: string;
  image5: string;
  status: string;
  createdby: number;
  last_login: string;
  startdate: string;
  enddate: string;
}

interface BOMFormData {
  product_code: string;
  product_desc: string;
  bom_version: string;
  bom_status: string;
  bom_class: string;
  startdate: string;
  enddate: string;
  prod_quantity: number | '';
  base_uom: string;
  bom_type: string;
  operation: string;
  line_no: number | '';
  itemcode: string;
  itemdesc: string;
  quantity_per: number | '';
  component_uom: string;
  scrap_factor: number | '';
  itemtype: string;
  supply_type: string;
  lnstartdate: string;
  lnenddate: string;
  createdby: number;
  last_login: string;
}

interface SupplierFormData {
  suppliername: string;
  suppliersite: string;
  address: string;
  city: string;
  district: string;
  zipcode: number | '';
  state: string;
  country: string;
  supaltername: string;
  supemail: string;
  supsiteemail: string;
  supcontactper: string;
  supcontactno: number | '';
  notificationflag: string;
  workinghours_start: string;
  workinghours_end: string;
  sitelatitude: string;
  sitelongitude: string;
  mfgleadtime: number | '';
  supplyleadtime: number | '';
  vendortype: string;
  onetimeflag: string;
  parentvendor: string;
  minorderqty: number | '';
  maxorderqty: number | '';
  smallbusinessflag: string;
  standardindustryclass: string;
  holdflag: string;
  holdreason: string;
  holdby: number | '';
  holddate: string;
  purholdflag: string;
  purholdreason: string;
  purholdby: number | '';
  purholddate: string;
  inspectionrequiredflag: string;
  receiptrequiredflag: number | '';
  qtyrcvtolerance: number | '';
  daysearlyreceiptallowed: number | '';
  dayslatereceiptallowed: number | '';
  allowunorderedreceiptsflag: string;
  status: string;
  createdby: number;
  last_login: string;
  startdate: string;
  enddate: string;
}

interface CustomerFormData {
  customername: string;
  customerclass: string;
  customertype: string;
  brand: string;
  saleperson: string;
  customersite: string;
  address: string;
  city: string;
  district: string;
  zipcode: number | '';
  state: string;
  country: string;
  custaltername: string;
  custemail: string;
  custsiteemail: string;
  custcontactper: string;
  custcontactno: number | '';
  notificationflag: string;
  overshiptolerance: number | '';
  undershiptolerance: number | '';
  priority: string;
  shipmentrcvprefday: string;
  custtype: string;
  saleschannel: string;
  distributor: string;
  distributorsite: string;
  workinghours_start: string;
  workinghours_end: string;
  sitelatitude: string;
  sitelongitude: string;
  onetimeflag: string;
  parentcustomer: string;
  minorderqty: number | '';
  maxorderqty: number | '';
  smallbusinessflag: string;
  standardindustryclass: string;
  holdflag: string;
  holdreason: string;
  holdby: number | '';
  holddate: string;
  qtyshiptolerance: number | '';
  daysearlyshipallowed: number | '';
  dayslatershipallowed: number | '';
  allowundershipflag: string;
  status: string;
  createdby: number;
  last_login: string;
  startdate: string;
  enddate: string;
}

interface SupplierItemFormData {
  suppliername: string;
  suppliersite: string;
  itemcode: string;
  itemdesc: string;
  puom: string;
  suom: string;
  itemtype: string;
  mfgleadtime: number | '';
  supplyleadtime: number | '';
  minorderqty: number | '';
  maxorderqty: number | '';
  status: string;
  createdby: number;
  last_login: string;
  startdate: string;
  enddate: string;
}

const MasterDataView: React.FC<MasterDataViewProps> = ({ entity }) => {
  const [searchTerm, setSearchTerm] = useState(entity === MasterEntity.User ? 'Kaush12' : '');
  const [data, setData] = useState<TableRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewUserPanel, setShowNewUserPanel] = useState(false);
  const [showNewOrgPanel, setShowNewOrgPanel] = useState(false);
  const [showNewItemPanel, setShowNewItemPanel] = useState(false);
  const [showNewBomPanel, setShowNewBomPanel] = useState(false);
  const [showNewSupplierPanel, setShowNewSupplierPanel] = useState(false);
  const [showNewCustomerPanel, setShowNewCustomerPanel] = useState(false);
  const [showNewSupplierItemPanel, setShowNewSupplierItemPanel] = useState(false);
  const [editingOrgId, setEditingOrgId] = useState<string | null>(null);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingBomId, setEditingBomId] = useState<string | null>(null);
  const [editingSupplierId, setEditingSupplierId] = useState<string | null>(null);
  const [editingCustomerId, setEditingCustomerId] = useState<string | null>(null);
  const [editingSupplierItemId, setEditingSupplierItemId] = useState<string | null>(null);
  const [supplierDropdownList, setSupplierDropdownList] = useState<SupplierDropdownItem[]>([]);
  const [itemDropdownList, setItemDropdownList] = useState<ItemDropdownItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  
  const [formData, setFormData] = useState<UserFormData>({
    username: '',
    userfullname: '',
    email: '',
    password_hash: '',
    status: 'Active',
    usertype: '',
    supplier: '',
    customer: '',
    employeeid: '',
    createdby: 1, // Default user ID
    last_login: new Date().toISOString(),
    startdate: new Date().toISOString().split('T')[0],
    enddate: '',
    passworddate: new Date().toISOString().split('T')[0],
    passwordlife: 90
  });

  const [orgFormData, setOrgFormData] = useState<OrgFormData>({
    OrgCode: '',
    OrgName: '',
    OrgDescription: '',
    Address: '',
    City: '',
    State: '',
    Country: '',
    Located: 'Internal',
    Type: 'FG Store',
    Lat: '',
    Long: '',
    InvUOM: '',
    OrgMngr: '',
    OrgMngrPhone: '',
    OrgMngrEmail: '',
    WorkCalendar: '',
    WorkHourPerDay: '',
    status: 'Active',
    createdby: 1,
    last_login: new Date().toISOString(),
    startdate: new Date().toISOString().split('T')[0],
    enddate: '',
    WhsCapacityMin_sqft: '',
    WhsCapacityMax_sqft: '',
    WhsCapacityAlert: '',
    WhsCleanCycle: 'Yes',
    WhsCleanCycleDays: '',
    ProdMaintCycle: 'No',
    ProdCapacityFreqDays: '',
    ProdCapacityMin_MT: '',
    ProdCapacityMax_MT: '',
    ProdCapacityAlert: '',
    ThirdParty: 'No',
    TPName: ''
  });

  const [itemFormData, setItemFormData] = useState<ItemFormData>({
    itemcode: '',
    itemdesc: '',
    puom: '',
    suom: '',
    itemtype: '',
    safetystk: '',
    minorderqty: '',
    maxorderqty: '',
    leadtime: '',
    purchasable: 'N',
    saleable: 'N',
    makebuy: '',
    produceable: 'N',
    trading: 'N',
    rawitem: 'N',
    pkgitem: 'N',
    spareitem: 'N',
    purchaseorg: '',
    salesorg: '',
    productionorg: '',
    dimensionx: '',
    dimensiony: '',
    weight: '',
    abcclass: '',
    customerclass: '',
    salesclass: '',
    storageclass: '',
    glclass: '',
    image1: '',
    image2: '',
    image3: '',
    image4: '',
    image5: '',
    status: 'Active',
    createdby: 1,
    last_login: new Date().toISOString(),
    startdate: new Date().toISOString().split('T')[0],
    enddate: ''
  });

  const [bomFormData, setBomFormData] = useState<BOMFormData>({
    product_code: '',
    product_desc: '',
    bom_version: '',
    bom_status: 'Active',
    bom_class: 'Product',
    startdate: new Date().toISOString().split('T')[0],
    enddate: '',
    prod_quantity: '',
    base_uom: '',
    bom_type: 'Manufacturing',
    operation: '',
    line_no: '',
    itemcode: '',
    itemdesc: '',
    quantity_per: '',
    component_uom: '',
    scrap_factor: '',
    itemtype: 'Input',
    supply_type: 'Purchased',
    lnstartdate: new Date().toISOString().split('T')[0],
    lnenddate: '',
    createdby: 1,
    last_login: new Date().toISOString()
  });

  const [supplierFormData, setSupplierFormData] = useState<SupplierFormData>({
    suppliername: '',
    suppliersite: '',
    address: '',
    city: '',
    district: '',
    zipcode: '',
    state: '',
    country: '',
    supaltername: '',
    supemail: '',
    supsiteemail: '',
    supcontactper: '',
    supcontactno: '',
    notificationflag: 'Y',
    workinghours_start: '',
    workinghours_end: '',
    sitelatitude: '',
    sitelongitude: '',
    mfgleadtime: '',
    supplyleadtime: '',
    vendortype: '',
    onetimeflag: 'N',
    parentvendor: '',
    minorderqty: '',
    maxorderqty: '',
    smallbusinessflag: 'N',
    standardindustryclass: '',
    holdflag: 'N',
    holdreason: '',
    holdby: '',
    holddate: '',
    purholdflag: 'N',
    purholdreason: '',
    purholdby: '',
    purholddate: '',
    inspectionrequiredflag: 'Y',
    receiptrequiredflag: '',
    qtyrcvtolerance: '',
    daysearlyreceiptallowed: '',
    dayslatereceiptallowed: '',
    allowunorderedreceiptsflag: 'N',
    status: 'Active',
    createdby: 1,
    last_login: new Date().toISOString(),
    startdate: new Date().toISOString().split('T')[0],
    enddate: ''
  });

  const [customerFormData, setCustomerFormData] = useState<CustomerFormData>({
    customername: '',
    customerclass: '',
    customertype: '',
    brand: '',
    saleperson: '',
    customersite: '',
    address: '',
    city: '',
    district: '',
    zipcode: '',
    state: '',
    country: '',
    custaltername: '',
    custemail: '',
    custsiteemail: '',
    custcontactper: '',
    custcontactno: '',
    notificationflag: 'Y',
    overshiptolerance: '',
    undershiptolerance: '',
    priority: '',
    shipmentrcvprefday: '',
    custtype: '',
    saleschannel: '',
    distributor: '',
    distributorsite: '',
    workinghours_start: '',
    workinghours_end: '',
    sitelatitude: '',
    sitelongitude: '',
    onetimeflag: 'N',
    parentcustomer: '',
    minorderqty: '',
    maxorderqty: '',
    smallbusinessflag: 'N',
    standardindustryclass: '',
    holdflag: 'N',
    holdreason: '',
    holdby: '',
    holddate: '',
    qtyshiptolerance: '',
    daysearlyshipallowed: '',
    dayslatershipallowed: '',
    allowundershipflag: 'N',
    status: 'Active',
    createdby: 1,
    last_login: new Date().toISOString(),
    startdate: new Date().toISOString().split('T')[0],
    enddate: ''
  });

  const [supplierItemFormData, setSupplierItemFormData] = useState<SupplierItemFormData>({
    suppliername: '',
    suppliersite: '',
    itemcode: '',
    itemdesc: '',
    puom: '',
    suom: '',
    itemtype: '',
    mfgleadtime: '',
    supplyleadtime: '',
    minorderqty: '',
    maxorderqty: '',
    status: 'Active',
    createdby: 1,
    last_login: new Date().toISOString(),
    startdate: new Date().toISOString().split('T')[0],
    enddate: ''
  });

  // Fetch supplier list for dropdown when SupplierItem panel opens
  const fetchSupplierDropdown = async () => {
    try {
      const response = await fetch('http://localhost:8000/supplieritem/suppliers');
      if (response.ok) {
        const suppliers: SupplierDropdownItem[] = await response.json();
        setSupplierDropdownList(suppliers);
      }
    } catch (error) {
      console.error('Error fetching supplier list:', error);
    }
  };

  // Fetch item list for dropdown when SupplierItem panel opens
  const fetchItemDropdown = async () => {
    try {
      const response = await fetch('http://localhost:8000/supplieritem/items');
      if (response.ok) {
        const items: ItemDropdownItem[] = await response.json();
        setItemDropdownList(items);
      }
    } catch (error) {
      console.error('Error fetching item list:', error);
    }
  };

  // Validation function
  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!formData.username || formData.username.trim() === '') {
      errors.username = 'Username is required';
    }
    
    if (!formData.userfullname || formData.userfullname.trim() === '') {
      errors.userfullname = 'Full name is required';
    }
    
    if (!formData.email || formData.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    
    if (!formData.password_hash || formData.password_hash.trim() === '') {
      errors.password_hash = 'Password is required';
    }
    
    if (!formData.status || formData.status.trim() === '') {
      errors.status = 'Status is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear form
  const handleClear = () => {
    setFormData({
      username: '',
      userfullname: '',
      email: '',
      password_hash: '',
      status: 'Active',
      usertype: '',
      supplier: '',
      customer: '',
      employeeid: '',
      createdby: 1,
      last_login: new Date().toISOString(),
      startdate: new Date().toISOString().split('T')[0],
      enddate: '',
      passworddate: new Date().toISOString().split('T')[0],
      passwordlife: 90
    });
    setFormErrors({});
  };

  // Cancel - close panel
  const handleCancel = () => {
    setShowNewUserPanel(false);
    handleClear();
  };

  // Save user
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const userData = {
        ...formData,
        created_at: new Date().toISOString(),
        last_login: new Date(formData.last_login).toISOString(),
        startdate: formData.startdate ? new Date(formData.startdate).toISOString() : null,
        enddate: formData.enddate ? new Date(formData.enddate).toISOString() : null,
        passworddate: formData.passworddate ? new Date(formData.passworddate).toISOString() : null
      };
      
      const response = await fetch('http://localhost:8000/users/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (response.ok) {
        // Close panel and refresh data
        setShowNewUserPanel(false);
        handleClear();
        // Trigger data refresh by updating searchTerm briefly
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error creating user:', errorText);
        alert('Failed to create user. Please try again.');
      }
    } catch (error) {
      console.error('Error creating user:', error);
      alert('Failed to create user. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle input change
  const handleInputChange = (field: keyof UserFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Organization validation
  const validateOrgForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!orgFormData.OrgCode || orgFormData.OrgCode.trim() === '') {
      errors.OrgCode = 'Organization Code is required';
    } else if (orgFormData.OrgCode.length > 50) {
      errors.OrgCode = 'Organization Code must be 50 characters or less';
    }
    
    if (!orgFormData.OrgName || orgFormData.OrgName.trim() === '') {
      errors.OrgName = 'Organization Name is required';
    } else if (orgFormData.OrgName.length > 100) {
      errors.OrgName = 'Organization Name must be 100 characters or less';
    }
    
    if (orgFormData.OrgDescription && orgFormData.OrgDescription.length > 100) {
      errors.OrgDescription = 'Description must be 100 characters or less';
    }
    
    if (orgFormData.OrgMngrEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orgFormData.OrgMngrEmail)) {
      errors.OrgMngrEmail = 'Invalid email format';
    }
    
    if (orgFormData.InvUOM && orgFormData.InvUOM.length > 10) {
      errors.InvUOM = 'Inventory UOM must be 10 characters or less';
    }
    
    if (orgFormData.TPName && orgFormData.TPName.length > 50) {
      errors.TPName = 'Third Party Name must be 50 characters or less';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear Organization form
  const handleOrgClear = () => {
    setOrgFormData({
      OrgCode: '',
      OrgName: '',
      OrgDescription: '',
      Address: '',
      City: '',
      State: '',
      Country: '',
      Located: 'Internal',
      Type: 'FG Store',
      Lat: '',
      Long: '',
      InvUOM: '',
      OrgMngr: '',
      OrgMngrPhone: '',
      OrgMngrEmail: '',
      WorkCalendar: '',
      WorkHourPerDay: '',
      status: 'Active',
      createdby: 1,
      last_login: new Date().toISOString(),
      startdate: new Date().toISOString().split('T')[0],
      enddate: '',
      WhsCapacityMin_sqft: '',
      WhsCapacityMax_sqft: '',
      WhsCapacityAlert: '',
      WhsCleanCycle: 'Yes',
      WhsCleanCycleDays: '',
      ProdMaintCycle: 'No',
      ProdCapacityFreqDays: '',
      ProdCapacityMin_MT: '',
      ProdCapacityMax_MT: '',
      ProdCapacityAlert: '',
      ThirdParty: 'No',
      TPName: ''
    });
    setFormErrors({});
    setEditingOrgId(null);
  };

  // Cancel Organization form
  const handleOrgCancel = () => {
    setShowNewOrgPanel(false);
    handleOrgClear();
  };

  // Save Organization
  const handleOrgSave = async () => {
    if (!validateOrgForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const orgData: any = {
        OrgCode: orgFormData.OrgCode,
        OrgName: orgFormData.OrgName,
        OrgDescription: orgFormData.OrgDescription || null,
        Address: orgFormData.Address || null,
        City: orgFormData.City || null,
        State: orgFormData.State || null,
        Country: orgFormData.Country || null,
        Located: orgFormData.Located || 'Internal',
        Type: orgFormData.Type || 'FG Store',
        Lat: orgFormData.Lat === '' ? null : Number(orgFormData.Lat),
        Long: orgFormData.Long === '' ? null : Number(orgFormData.Long),
        InvUOM: orgFormData.InvUOM || null,
        OrgMngr: orgFormData.OrgMngr || null,
        OrgMngrPhone: orgFormData.OrgMngrPhone || null,
        OrgMngrEmail: orgFormData.OrgMngrEmail || null,
        WorkCalendar: orgFormData.WorkCalendar || null,
        WorkHourPerDay: orgFormData.WorkHourPerDay === '' ? null : Number(orgFormData.WorkHourPerDay),
        status: orgFormData.status || 'Active',
        createdby: orgFormData.createdby,
        last_login: orgFormData.last_login ? new Date(orgFormData.last_login).toISOString() : null,
        startdate: orgFormData.startdate || null,
        enddate: orgFormData.enddate || null,
        WhsCapacityMin_sqft: orgFormData.WhsCapacityMin_sqft === '' ? null : Number(orgFormData.WhsCapacityMin_sqft),
        WhsCapacityMax_sqft: orgFormData.WhsCapacityMax_sqft === '' ? null : Number(orgFormData.WhsCapacityMax_sqft),
        WhsCapacityAlert: orgFormData.WhsCapacityAlert === '' ? null : Number(orgFormData.WhsCapacityAlert),
        WhsCleanCycle: orgFormData.WhsCleanCycle || 'Yes',
        WhsCleanCycleDays: orgFormData.WhsCleanCycleDays === '' ? null : Number(orgFormData.WhsCleanCycleDays),
        ProdMaintCycle: orgFormData.ProdMaintCycle || 'No',
        ProdCapacityFreqDays: orgFormData.ProdCapacityFreqDays === '' ? null : Number(orgFormData.ProdCapacityFreqDays),
        ProdCapacityMin_MT: orgFormData.ProdCapacityMin_MT === '' ? null : Number(orgFormData.ProdCapacityMin_MT),
        ProdCapacityMax_MT: orgFormData.ProdCapacityMax_MT === '' ? null : Number(orgFormData.ProdCapacityMax_MT),
        ProdCapacityAlert: orgFormData.ProdCapacityAlert === '' ? null : Number(orgFormData.ProdCapacityAlert),
        ThirdParty: orgFormData.ThirdParty || 'No',
        TPName: orgFormData.TPName || null
      };
      
      const url = editingOrgId 
        ? `http://localhost:8000/org/${editingOrgId}`
        : 'http://localhost:8000/org/';
      const method = editingOrgId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orgData),
      });
      
      if (response.ok) {
        setShowNewOrgPanel(false);
        handleOrgClear();
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error saving organization:', errorText);
        alert('Failed to save organization. Please try again.');
      }
    } catch (error) {
      console.error('Error saving organization:', error);
      alert('Failed to save organization. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle Organization input change
  const handleOrgInputChange = (field: keyof OrgFormData, value: string | number) => {
    setOrgFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Load organization for editing
  const handleEditOrg = async (orgId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/org/id/${orgId}`);
      if (response.ok) {
        const org: OrgResponse = await response.json();
        setOrgFormData({
          OrgCode: org.OrgCode,
          OrgName: org.OrgName,
          OrgDescription: org.OrgDescription || '',
          Address: org.Address || '',
          City: org.City || '',
          State: org.State || '',
          Country: org.Country || '',
          Located: org.Located || 'Internal',
          Type: org.Type || 'FG Store',
          Lat: org.Lat ?? '',
          Long: org.Long ?? '',
          InvUOM: org.InvUOM || '',
          OrgMngr: org.OrgMngr || '',
          OrgMngrPhone: org.OrgMngrPhone || '',
          OrgMngrEmail: org.OrgMngrEmail || '',
          WorkCalendar: org.WorkCalendar || '',
          WorkHourPerDay: org.WorkHourPerDay ?? '',
          status: org.status || 'Active',
          createdby: org.createdby || 1,
          last_login: org.last_login || new Date().toISOString(),
          startdate: org.startdate || new Date().toISOString().split('T')[0],
          enddate: org.enddate || '',
          WhsCapacityMin_sqft: org.WhsCapacityMin_sqft ?? '',
          WhsCapacityMax_sqft: org.WhsCapacityMax_sqft ?? '',
          WhsCapacityAlert: org.WhsCapacityAlert ?? '',
          WhsCleanCycle: org.WhsCleanCycle || 'Yes',
          WhsCleanCycleDays: org.WhsCleanCycleDays ?? '',
          ProdMaintCycle: org.ProdMaintCycle || 'No',
          ProdCapacityFreqDays: org.ProdCapacityFreqDays ?? '',
          ProdCapacityMin_MT: org.ProdCapacityMin_MT ?? '',
          ProdCapacityMax_MT: org.ProdCapacityMax_MT ?? '',
          ProdCapacityAlert: org.ProdCapacityAlert ?? '',
          ThirdParty: org.ThirdParty || 'No',
          TPName: org.TPName || ''
        });
        setEditingOrgId(orgId);
        setShowNewOrgPanel(true);
      }
    } catch (error) {
      console.error('Error loading organization:', error);
      alert('Failed to load organization for editing.');
    }
  };

  // Delete organization
  const handleDeleteOrg = async (orgId: string) => {
    if (!confirm('Are you sure you want to delete this organization?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/org/${orgId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        alert('Failed to delete organization.');
      }
    } catch (error) {
      console.error('Error deleting organization:', error);
      alert('Failed to delete organization.');
    }
  };

  // Item validation
  const validateItemForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!itemFormData.itemcode || itemFormData.itemcode.trim() === '') {
      errors.itemcode = 'Item Code is required';
    } else if (itemFormData.itemcode.length > 50) {
      errors.itemcode = 'Item Code must be 50 characters or less';
    }
    
    if (!itemFormData.itemdesc || itemFormData.itemdesc.trim() === '') {
      errors.itemdesc = 'Item Description is required';
    } else if (itemFormData.itemdesc.length > 100) {
      errors.itemdesc = 'Item Description must be 100 characters or less';
    }
    
    if (itemFormData.puom && itemFormData.puom.length > 5) {
      errors.puom = 'Primary UOM must be 5 characters or less';
    }
    
    if (itemFormData.suom && itemFormData.suom.length > 5) {
      errors.suom = 'Secondary UOM must be 5 characters or less';
    }
    
    if (itemFormData.itemtype && itemFormData.itemtype.length > 20) {
      errors.itemtype = 'Item Type must be 20 characters or less';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear Item form
  const handleItemClear = () => {
    setItemFormData({
      itemcode: '',
      itemdesc: '',
      puom: '',
      suom: '',
      itemtype: '',
      safetystk: '',
      minorderqty: '',
      maxorderqty: '',
      leadtime: '',
      purchasable: 'N',
      saleable: 'N',
      makebuy: '',
      produceable: 'N',
      trading: 'N',
      rawitem: 'N',
      pkgitem: 'N',
      spareitem: 'N',
      purchaseorg: '',
      salesorg: '',
      productionorg: '',
      dimensionx: '',
      dimensiony: '',
      weight: '',
      abcclass: '',
      customerclass: '',
      salesclass: '',
      storageclass: '',
      glclass: '',
      image1: '',
      image2: '',
      image3: '',
      image4: '',
      image5: '',
      status: 'Active',
      createdby: 1,
      last_login: new Date().toISOString(),
      startdate: new Date().toISOString().split('T')[0],
      enddate: ''
    });
    setFormErrors({});
    setEditingItemId(null);
  };

  // Cancel Item form
  const handleItemCancel = () => {
    setShowNewItemPanel(false);
    handleItemClear();
  };

  // Save Item
  const handleItemSave = async () => {
    if (!validateItemForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const itemData: any = {
        itemcode: itemFormData.itemcode,
        itemdesc: itemFormData.itemdesc,
        puom: itemFormData.puom || null,
        suom: itemFormData.suom || null,
        itemtype: itemFormData.itemtype || null,
        safetystk: itemFormData.safetystk === '' ? null : Number(itemFormData.safetystk),
        minorderqty: itemFormData.minorderqty === '' ? null : Number(itemFormData.minorderqty),
        maxorderqty: itemFormData.maxorderqty === '' ? null : Number(itemFormData.maxorderqty),
        leadtime: itemFormData.leadtime === '' ? null : Number(itemFormData.leadtime),
        purchasable: itemFormData.purchasable || null,
        saleable: itemFormData.saleable || null,
        makebuy: itemFormData.makebuy || null,
        produceable: itemFormData.produceable || null,
        trading: itemFormData.trading || null,
        rawitem: itemFormData.rawitem || null,
        pkgitem: itemFormData.pkgitem || null,
        spareitem: itemFormData.spareitem || null,
        purchaseorg: itemFormData.purchaseorg || null,
        salesorg: itemFormData.salesorg || null,
        productionorg: itemFormData.productionorg || null,
        dimensionx: itemFormData.dimensionx === '' ? null : Number(itemFormData.dimensionx),
        dimensiony: itemFormData.dimensiony === '' ? null : Number(itemFormData.dimensiony),
        weight: itemFormData.weight === '' ? null : Number(itemFormData.weight),
        abcclass: itemFormData.abcclass || null,
        customerclass: itemFormData.customerclass || null,
        salesclass: itemFormData.salesclass || null,
        storageclass: itemFormData.storageclass || null,
        glclass: itemFormData.glclass || null,
        image1: itemFormData.image1 || null,
        image2: itemFormData.image2 || null,
        image3: itemFormData.image3 || null,
        image4: itemFormData.image4 || null,
        image5: itemFormData.image5 || null,
        status: itemFormData.status || 'Active',
        createdby: itemFormData.createdby,
        last_login: itemFormData.last_login ? new Date(itemFormData.last_login).toISOString() : null,
        startdate: itemFormData.startdate || null,
        enddate: itemFormData.enddate || null
      };
      
      const url = editingItemId 
        ? `http://localhost:8000/item/${editingItemId}`
        : 'http://localhost:8000/item/';
      const method = editingItemId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemData),
      });
      
      if (response.ok) {
        setShowNewItemPanel(false);
        handleItemClear();
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error saving item:', errorText);
        alert('Failed to save item. Please try again.');
      }
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Failed to save item. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle Item input change
  const handleItemInputChange = (field: keyof ItemFormData, value: string | number) => {
    setItemFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Load item for editing
  const handleEditItem = async (itemId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/item/id/${itemId}`);
      if (response.ok) {
        const item: ItemResponse = await response.json();
        setItemFormData({
          itemcode: item.itemcode,
          itemdesc: item.itemdesc,
          puom: item.puom || '',
          suom: item.suom || '',
          itemtype: item.itemtype || '',
          safetystk: item.safetystk ?? '',
          minorderqty: item.minorderqty ?? '',
          maxorderqty: item.maxorderqty ?? '',
          leadtime: item.leadtime ?? '',
          purchasable: item.purchasable || 'N',
          saleable: item.saleable || 'N',
          makebuy: item.makebuy || '',
          produceable: item.produceable || 'N',
          trading: item.trading || 'N',
          rawitem: item.rawitem || 'N',
          pkgitem: item.pkgitem || 'N',
          spareitem: item.spareitem || 'N',
          purchaseorg: item.purchaseorg || '',
          salesorg: item.salesorg || '',
          productionorg: item.productionorg || '',
          dimensionx: item.dimensionx ?? '',
          dimensiony: item.dimensiony ?? '',
          weight: item.weight ?? '',
          abcclass: item.abcclass || '',
          customerclass: item.customerclass || '',
          salesclass: item.salesclass || '',
          storageclass: item.storageclass || '',
          glclass: item.glclass || '',
          image1: item.image1 || '',
          image2: item.image2 || '',
          image3: item.image3 || '',
          image4: item.image4 || '',
          image5: item.image5 || '',
          status: item.status || 'Active',
          createdby: item.createdby || 1,
          last_login: item.last_login || new Date().toISOString(),
          startdate: item.startdate || new Date().toISOString().split('T')[0],
          enddate: item.enddate || ''
        });
        setEditingItemId(itemId);
        setShowNewItemPanel(true);
      }
    } catch (error) {
      console.error('Error loading item:', error);
      alert('Failed to load item for editing.');
    }
  };

  // Delete item
  const handleDeleteItem = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this item?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/item/${itemId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        alert('Failed to delete item.');
      }
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Failed to delete item.');
    }
  };

  // BOM validation
  const validateBomForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!bomFormData.product_code || bomFormData.product_code.trim() === '') {
      errors.product_code = 'Product Code is required';
    } else if (bomFormData.product_code.length > 50) {
      errors.product_code = 'Product Code must be 50 characters or less';
    }
    
    if (!bomFormData.product_desc || bomFormData.product_desc.trim() === '') {
      errors.product_desc = 'Product Description is required';
    } else if (bomFormData.product_desc.length > 100) {
      errors.product_desc = 'Product Description must be 100 characters or less';
    }
    
    if (bomFormData.bom_version && bomFormData.bom_version.length > 20) {
      errors.bom_version = 'BOM Version must be 20 characters or less';
    }
    
    if (bomFormData.base_uom && bomFormData.base_uom.length > 5) {
      errors.base_uom = 'Base UOM must be 5 characters or less';
    }
    
    if (bomFormData.component_uom && bomFormData.component_uom.length > 5) {
      errors.component_uom = 'Component UOM must be 5 characters or less';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear BOM form
  const handleBomClear = () => {
    setBomFormData({
      product_code: '',
      product_desc: '',
      bom_version: '',
      bom_status: 'Active',
      bom_class: 'Product',
      startdate: new Date().toISOString().split('T')[0],
      enddate: '',
      prod_quantity: '',
      base_uom: '',
      bom_type: 'Manufacturing',
      operation: '',
      line_no: '',
      itemcode: '',
      itemdesc: '',
      quantity_per: '',
      component_uom: '',
      scrap_factor: '',
      itemtype: 'Input',
      supply_type: 'Purchased',
      lnstartdate: new Date().toISOString().split('T')[0],
      lnenddate: '',
      createdby: 1,
      last_login: new Date().toISOString()
    });
    setFormErrors({});
    setEditingBomId(null);
  };

  // Cancel BOM form
  const handleBomCancel = () => {
    setShowNewBomPanel(false);
    handleBomClear();
  };

  // Save BOM
  const handleBomSave = async () => {
    if (!validateBomForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const bomData: any = {
        product_code: bomFormData.product_code,
        product_desc: bomFormData.product_desc,
        bom_version: bomFormData.bom_version || null,
        bom_status: bomFormData.bom_status || 'Active',
        bom_class: bomFormData.bom_class || 'Product',
        startdate: bomFormData.startdate || null,
        enddate: bomFormData.enddate || null,
        prod_quantity: bomFormData.prod_quantity === '' ? null : Number(bomFormData.prod_quantity),
        base_uom: bomFormData.base_uom || null,
        bom_type: bomFormData.bom_type || 'Manufacturing',
        operation: bomFormData.operation || null,
        line_no: bomFormData.line_no === '' ? null : Number(bomFormData.line_no),
        itemcode: bomFormData.itemcode || null,
        itemdesc: bomFormData.itemdesc || null,
        quantity_per: bomFormData.quantity_per === '' ? null : Number(bomFormData.quantity_per),
        component_uom: bomFormData.component_uom || null,
        scrap_factor: bomFormData.scrap_factor === '' ? null : Number(bomFormData.scrap_factor),
        itemtype: bomFormData.itemtype || 'Input',
        supply_type: bomFormData.supply_type || 'Purchased',
        lnstartdate: bomFormData.lnstartdate || null,
        lnenddate: bomFormData.lnenddate || null,
        createdby: bomFormData.createdby,
        last_login: bomFormData.last_login ? new Date(bomFormData.last_login).toISOString() : null
      };
      
      const url = editingBomId 
        ? `http://localhost:8000/bom/${editingBomId}`
        : 'http://localhost:8000/bom/';
      const method = editingBomId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bomData),
      });
      
      if (response.ok) {
        setShowNewBomPanel(false);
        handleBomClear();
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error saving BOM:', errorText);
        alert('Failed to save BOM. Please try again.');
      }
    } catch (error) {
      console.error('Error saving BOM:', error);
      alert('Failed to save BOM. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle BOM input change
  const handleBomInputChange = (field: keyof BOMFormData, value: string | number) => {
    setBomFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Load BOM for editing
  const handleEditBom = async (bomId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/bom/id/${bomId}`);
      if (response.ok) {
        const bom: BOMResponse = await response.json();
        setBomFormData({
          product_code: bom.product_code,
          product_desc: bom.product_desc,
          bom_version: bom.bom_version || '',
          bom_status: bom.bom_status || 'Active',
          bom_class: bom.bom_class || 'Product',
          startdate: bom.startdate || new Date().toISOString().split('T')[0],
          enddate: bom.enddate || '',
          prod_quantity: bom.prod_quantity ?? '',
          base_uom: bom.base_uom || '',
          bom_type: bom.bom_type || 'Manufacturing',
          operation: bom.operation || '',
          line_no: bom.line_no ?? '',
          itemcode: bom.itemcode || '',
          itemdesc: bom.itemdesc || '',
          quantity_per: bom.quantity_per ?? '',
          component_uom: bom.component_uom || '',
          scrap_factor: bom.scrap_factor ?? '',
          itemtype: bom.itemtype || 'Input',
          supply_type: bom.supply_type || 'Purchased',
          lnstartdate: bom.lnstartdate || new Date().toISOString().split('T')[0],
          lnenddate: bom.lnenddate || '',
          createdby: bom.createdby || 1,
          last_login: bom.last_login || new Date().toISOString()
        });
        setEditingBomId(bomId);
        setShowNewBomPanel(true);
      }
    } catch (error) {
      console.error('Error loading BOM:', error);
      alert('Failed to load BOM for editing.');
    }
  };

  // Delete BOM
  const handleDeleteBom = async (bomId: string) => {
    if (!confirm('Are you sure you want to delete this BOM?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/bom/${bomId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        alert('Failed to delete BOM.');
      }
    } catch (error) {
      console.error('Error deleting BOM:', error);
      alert('Failed to delete BOM.');
    }
  };

  // Supplier validation
  const validateSupplierForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!supplierFormData.suppliername || supplierFormData.suppliername.trim() === '') {
      errors.suppliername = 'Supplier Name is required';
    } else if (supplierFormData.suppliername.length > 240) {
      errors.suppliername = 'Supplier Name must be 240 characters or less';
    }
    
    if (supplierFormData.suppliersite && supplierFormData.suppliersite.length > 240) {
      errors.suppliersite = 'Supplier Site must be 240 characters or less';
    }
    
    if (supplierFormData.supemail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supplierFormData.supemail)) {
      errors.supemail = 'Invalid email format';
    }
    
    if (supplierFormData.supsiteemail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supplierFormData.supsiteemail)) {
      errors.supsiteemail = 'Invalid email format';
    }
    
    if (supplierFormData.city && supplierFormData.city.length > 50) {
      errors.city = 'City must be 50 characters or less';
    }
    
    if (supplierFormData.state && supplierFormData.state.length > 50) {
      errors.state = 'State must be 50 characters or less';
    }
    
    if (supplierFormData.country && supplierFormData.country.length > 50) {
      errors.country = 'Country must be 50 characters or less';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear Supplier form
  const handleSupplierClear = () => {
    setSupplierFormData({
      suppliername: '',
      suppliersite: '',
      address: '',
      city: '',
      district: '',
      zipcode: '',
      state: '',
      country: '',
      supaltername: '',
      supemail: '',
      supsiteemail: '',
      supcontactper: '',
      supcontactno: '',
      notificationflag: 'Y',
      workinghours_start: '',
      workinghours_end: '',
      sitelatitude: '',
      sitelongitude: '',
      mfgleadtime: '',
      supplyleadtime: '',
      vendortype: '',
      onetimeflag: 'N',
      parentvendor: '',
      minorderqty: '',
      maxorderqty: '',
      smallbusinessflag: 'N',
      standardindustryclass: '',
      holdflag: 'N',
      holdreason: '',
      holdby: '',
      holddate: '',
      purholdflag: 'N',
      purholdreason: '',
      purholdby: '',
      purholddate: '',
      inspectionrequiredflag: 'Y',
      receiptrequiredflag: '',
      qtyrcvtolerance: '',
      daysearlyreceiptallowed: '',
      dayslatereceiptallowed: '',
      allowunorderedreceiptsflag: 'N',
      status: 'Active',
      createdby: 1,
      last_login: new Date().toISOString(),
      startdate: new Date().toISOString().split('T')[0],
      enddate: ''
    });
    setFormErrors({});
    setEditingSupplierId(null);
  };

  // Cancel Supplier form
  const handleSupplierCancel = () => {
    setShowNewSupplierPanel(false);
    handleSupplierClear();
  };

  // Save Supplier
  const handleSupplierSave = async () => {
    if (!validateSupplierForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const supplierData: any = {
        suppliername: supplierFormData.suppliername,
        suppliersite: supplierFormData.suppliersite || null,
        address: supplierFormData.address || null,
        city: supplierFormData.city || null,
        district: supplierFormData.district || null,
        zipcode: supplierFormData.zipcode === '' ? null : Number(supplierFormData.zipcode),
        state: supplierFormData.state || null,
        country: supplierFormData.country || null,
        supaltername: supplierFormData.supaltername || null,
        supemail: supplierFormData.supemail || null,
        supsiteemail: supplierFormData.supsiteemail || null,
        supcontactper: supplierFormData.supcontactper || null,
        supcontactno: supplierFormData.supcontactno === '' ? null : Number(supplierFormData.supcontactno),
        notificationflag: supplierFormData.notificationflag || null,
        workinghours_start: supplierFormData.workinghours_start || null,
        workinghours_end: supplierFormData.workinghours_end || null,
        sitelatitude: supplierFormData.sitelatitude || null,
        sitelongitude: supplierFormData.sitelongitude || null,
        mfgleadtime: supplierFormData.mfgleadtime === '' ? null : Number(supplierFormData.mfgleadtime),
        supplyleadtime: supplierFormData.supplyleadtime === '' ? null : Number(supplierFormData.supplyleadtime),
        vendortype: supplierFormData.vendortype || null,
        onetimeflag: supplierFormData.onetimeflag || 'N',
        parentvendor: supplierFormData.parentvendor || null,
        minorderqty: supplierFormData.minorderqty === '' ? null : Number(supplierFormData.minorderqty),
        maxorderqty: supplierFormData.maxorderqty === '' ? null : Number(supplierFormData.maxorderqty),
        smallbusinessflag: supplierFormData.smallbusinessflag || 'N',
        standardindustryclass: supplierFormData.standardindustryclass || null,
        holdflag: supplierFormData.holdflag || 'N',
        holdreason: supplierFormData.holdreason || null,
        holdby: supplierFormData.holdby === '' ? null : Number(supplierFormData.holdby),
        holddate: supplierFormData.holddate || null,
        purholdflag: supplierFormData.purholdflag || 'N',
        purholdreason: supplierFormData.purholdreason || null,
        purholdby: supplierFormData.purholdby === '' ? null : Number(supplierFormData.purholdby),
        purholddate: supplierFormData.purholddate || null,
        inspectionrequiredflag: supplierFormData.inspectionrequiredflag || 'Y',
        receiptrequiredflag: supplierFormData.receiptrequiredflag === '' ? null : Number(supplierFormData.receiptrequiredflag),
        qtyrcvtolerance: supplierFormData.qtyrcvtolerance === '' ? null : Number(supplierFormData.qtyrcvtolerance),
        daysearlyreceiptallowed: supplierFormData.daysearlyreceiptallowed === '' ? null : Number(supplierFormData.daysearlyreceiptallowed),
        dayslatereceiptallowed: supplierFormData.dayslatereceiptallowed === '' ? null : Number(supplierFormData.dayslatereceiptallowed),
        allowunorderedreceiptsflag: supplierFormData.allowunorderedreceiptsflag || 'N',
        status: supplierFormData.status || 'Active',
        createdby: supplierFormData.createdby,
        last_login: supplierFormData.last_login ? new Date(supplierFormData.last_login).toISOString() : null,
        startdate: supplierFormData.startdate || null,
        enddate: supplierFormData.enddate || null
      };
      
      const url = editingSupplierId 
        ? `http://localhost:8000/supplier/${editingSupplierId}`
        : 'http://localhost:8000/supplier/';
      const method = editingSupplierId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(supplierData),
      });
      
      if (response.ok) {
        setShowNewSupplierPanel(false);
        handleSupplierClear();
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error saving supplier:', errorText);
        alert('Failed to save supplier. Please try again.');
      }
    } catch (error) {
      console.error('Error saving supplier:', error);
      alert('Failed to save supplier. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle Supplier input change
  const handleSupplierInputChange = (field: keyof SupplierFormData, value: string | number) => {
    setSupplierFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Load supplier for editing
  const handleEditSupplier = async (supplierId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/supplier/id/${supplierId}`);
      if (response.ok) {
        const supplier: SupplierResponse = await response.json();
        setSupplierFormData({
          suppliername: supplier.suppliername,
          suppliersite: supplier.suppliersite || '',
          address: supplier.address || '',
          city: supplier.city || '',
          district: supplier.district || '',
          zipcode: supplier.zipcode ?? '',
          state: supplier.state || '',
          country: supplier.country || '',
          supaltername: supplier.supaltername || '',
          supemail: supplier.supemail || '',
          supsiteemail: supplier.supsiteemail || '',
          supcontactper: supplier.supcontactper || '',
          supcontactno: supplier.supcontactno ?? '',
          notificationflag: supplier.notificationflag || 'Y',
          workinghours_start: supplier.workinghours_start || '',
          workinghours_end: supplier.workinghours_end || '',
          sitelatitude: supplier.sitelatitude || '',
          sitelongitude: supplier.sitelongitude || '',
          mfgleadtime: supplier.mfgleadtime ?? '',
          supplyleadtime: supplier.supplyleadtime ?? '',
          vendortype: supplier.vendortype || '',
          onetimeflag: supplier.onetimeflag || 'N',
          parentvendor: supplier.parentvendor || '',
          minorderqty: supplier.minorderqty ?? '',
          maxorderqty: supplier.maxorderqty ?? '',
          smallbusinessflag: supplier.smallbusinessflag || 'N',
          standardindustryclass: supplier.standardindustryclass || '',
          holdflag: supplier.holdflag || 'N',
          holdreason: supplier.holdreason || '',
          holdby: supplier.holdby ?? '',
          holddate: supplier.holddate || '',
          purholdflag: supplier.purholdflag || 'N',
          purholdreason: supplier.purholdreason || '',
          purholdby: supplier.purholdby ?? '',
          purholddate: supplier.purholddate || '',
          inspectionrequiredflag: supplier.inspectionrequiredflag || 'Y',
          receiptrequiredflag: supplier.receiptrequiredflag ?? '',
          qtyrcvtolerance: supplier.qtyrcvtolerance ?? '',
          daysearlyreceiptallowed: supplier.daysearlyreceiptallowed ?? '',
          dayslatereceiptallowed: supplier.dayslatereceiptallowed ?? '',
          allowunorderedreceiptsflag: supplier.allowunorderedreceiptsflag || 'N',
          status: supplier.status || 'Active',
          createdby: supplier.createdby || 1,
          last_login: supplier.last_login || new Date().toISOString(),
          startdate: supplier.startdate || new Date().toISOString().split('T')[0],
          enddate: supplier.enddate || ''
        });
        setEditingSupplierId(supplierId);
        setShowNewSupplierPanel(true);
      }
    } catch (error) {
      console.error('Error loading supplier:', error);
      alert('Failed to load supplier for editing.');
    }
  };

  // Delete supplier
  const handleDeleteSupplier = async (supplierId: string) => {
    if (!confirm('Are you sure you want to delete this supplier?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/supplier/${supplierId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        alert('Failed to delete supplier.');
      }
    } catch (error) {
      console.error('Error deleting supplier:', error);
      alert('Failed to delete supplier.');
    }
  };

  // Customer validation
  const validateCustomerForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!customerFormData.customername || customerFormData.customername.trim() === '') {
      errors.customername = 'Customer Name is required';
    } else if (customerFormData.customername.length > 240) {
      errors.customername = 'Customer Name must be 240 characters or less';
    }
    
    if (customerFormData.customersite && customerFormData.customersite.length > 240) {
      errors.customersite = 'Customer Site must be 240 characters or less';
    }
    
    if (customerFormData.custemail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerFormData.custemail)) {
      errors.custemail = 'Invalid email format';
    }
    
    if (customerFormData.custsiteemail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerFormData.custsiteemail)) {
      errors.custsiteemail = 'Invalid email format';
    }
    
    if (customerFormData.city && customerFormData.city.length > 50) {
      errors.city = 'City must be 50 characters or less';
    }
    
    if (customerFormData.state && customerFormData.state.length > 50) {
      errors.state = 'State must be 50 characters or less';
    }
    
    if (customerFormData.country && customerFormData.country.length > 50) {
      errors.country = 'Country must be 50 characters or less';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear Customer form
  const handleCustomerClear = () => {
    setCustomerFormData({
      customername: '',
      customerclass: '',
      customertype: '',
      brand: '',
      saleperson: '',
      customersite: '',
      address: '',
      city: '',
      district: '',
      zipcode: '',
      state: '',
      country: '',
      custaltername: '',
      custemail: '',
      custsiteemail: '',
      custcontactper: '',
      custcontactno: '',
      notificationflag: 'Y',
      overshiptolerance: '',
      undershiptolerance: '',
      priority: '',
      shipmentrcvprefday: '',
      custtype: '',
      saleschannel: '',
      distributor: '',
      distributorsite: '',
      workinghours_start: '',
      workinghours_end: '',
      sitelatitude: '',
      sitelongitude: '',
      onetimeflag: 'N',
      parentcustomer: '',
      minorderqty: '',
      maxorderqty: '',
      smallbusinessflag: 'N',
      standardindustryclass: '',
      holdflag: 'N',
      holdreason: '',
      holdby: '',
      holddate: '',
      qtyshiptolerance: '',
      daysearlyshipallowed: '',
      dayslatershipallowed: '',
      allowundershipflag: 'N',
      status: 'Active',
      createdby: 1,
      last_login: new Date().toISOString(),
      startdate: new Date().toISOString().split('T')[0],
      enddate: ''
    });
    setFormErrors({});
    setEditingCustomerId(null);
  };

  // Cancel Customer form
  const handleCustomerCancel = () => {
    setShowNewCustomerPanel(false);
    handleCustomerClear();
  };

  // Save Customer
  const handleCustomerSave = async () => {
    if (!validateCustomerForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const customerData: any = {
        customername: customerFormData.customername,
        customerclass: customerFormData.customerclass || null,
        customertype: customerFormData.customertype || null,
        brand: customerFormData.brand || null,
        saleperson: customerFormData.saleperson || null,
        customersite: customerFormData.customersite || null,
        address: customerFormData.address || null,
        city: customerFormData.city || null,
        district: customerFormData.district || null,
        zipcode: customerFormData.zipcode === '' ? null : Number(customerFormData.zipcode),
        state: customerFormData.state || null,
        country: customerFormData.country || null,
        custaltername: customerFormData.custaltername || null,
        custemail: customerFormData.custemail || null,
        custsiteemail: customerFormData.custsiteemail || null,
        custcontactper: customerFormData.custcontactper || null,
        custcontactno: customerFormData.custcontactno === '' ? null : Number(customerFormData.custcontactno),
        notificationflag: customerFormData.notificationflag || null,
        overshiptolerance: customerFormData.overshiptolerance === '' ? null : Number(customerFormData.overshiptolerance),
        undershiptolerance: customerFormData.undershiptolerance === '' ? null : Number(customerFormData.undershiptolerance),
        priority: customerFormData.priority || null,
        shipmentrcvprefday: customerFormData.shipmentrcvprefday || null,
        custtype: customerFormData.custtype || null,
        saleschannel: customerFormData.saleschannel || null,
        distributor: customerFormData.distributor || null,
        distributorsite: customerFormData.distributorsite || null,
        workinghours_start: customerFormData.workinghours_start || null,
        workinghours_end: customerFormData.workinghours_end || null,
        sitelatitude: customerFormData.sitelatitude || null,
        sitelongitude: customerFormData.sitelongitude || null,
        onetimeflag: customerFormData.onetimeflag || 'N',
        parentcustomer: customerFormData.parentcustomer || null,
        minorderqty: customerFormData.minorderqty === '' ? null : Number(customerFormData.minorderqty),
        maxorderqty: customerFormData.maxorderqty === '' ? null : Number(customerFormData.maxorderqty),
        smallbusinessflag: customerFormData.smallbusinessflag || 'N',
        standardindustryclass: customerFormData.standardindustryclass || null,
        holdflag: customerFormData.holdflag || 'N',
        holdreason: customerFormData.holdreason || null,
        holdby: customerFormData.holdby === '' ? null : Number(customerFormData.holdby),
        holddate: customerFormData.holddate || null,
        qtyshiptolerance: customerFormData.qtyshiptolerance === '' ? null : Number(customerFormData.qtyshiptolerance),
        daysearlyshipallowed: customerFormData.daysearlyshipallowed === '' ? null : Number(customerFormData.daysearlyshipallowed),
        dayslatershipallowed: customerFormData.dayslatershipallowed === '' ? null : Number(customerFormData.dayslatershipallowed),
        allowundershipflag: customerFormData.allowundershipflag || 'N',
        status: customerFormData.status || 'Active',
        createdby: customerFormData.createdby,
        last_login: customerFormData.last_login ? new Date(customerFormData.last_login).toISOString() : null,
        startdate: customerFormData.startdate || null,
        enddate: customerFormData.enddate || null
      };
      
      const url = editingCustomerId 
        ? `http://localhost:8000/customer/${editingCustomerId}`
        : 'http://localhost:8000/customer/';
      const method = editingCustomerId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customerData),
      });
      
      if (response.ok) {
        setShowNewCustomerPanel(false);
        handleCustomerClear();
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error saving customer:', errorText);
        alert('Failed to save customer. Please try again.');
      }
    } catch (error) {
      console.error('Error saving customer:', error);
      alert('Failed to save customer. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle Customer input change
  const handleCustomerInputChange = (field: keyof CustomerFormData, value: string | number) => {
    setCustomerFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Load customer for editing
  const handleEditCustomer = async (customerId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/customer/id/${customerId}`);
      if (response.ok) {
        const customer: CustomerResponse = await response.json();
        setCustomerFormData({
          customername: customer.customername,
          customerclass: customer.customerclass || '',
          customertype: customer.customertype || '',
          brand: customer.brand || '',
          saleperson: customer.saleperson || '',
          customersite: customer.customersite || '',
          address: customer.address || '',
          city: customer.city || '',
          district: customer.district || '',
          zipcode: customer.zipcode ?? '',
          state: customer.state || '',
          country: customer.country || '',
          custaltername: customer.custaltername || '',
          custemail: customer.custemail || '',
          custsiteemail: customer.custsiteemail || '',
          custcontactper: customer.custcontactper || '',
          custcontactno: customer.custcontactno ?? '',
          notificationflag: customer.notificationflag || 'Y',
          overshiptolerance: customer.overshiptolerance ?? '',
          undershiptolerance: customer.undershiptolerance ?? '',
          priority: customer.priority || '',
          shipmentrcvprefday: customer.shipmentrcvprefday || '',
          custtype: customer.custtype || '',
          saleschannel: customer.saleschannel || '',
          distributor: customer.distributor || '',
          distributorsite: customer.distributorsite || '',
          workinghours_start: customer.workinghours_start || '',
          workinghours_end: customer.workinghours_end || '',
          sitelatitude: customer.sitelatitude || '',
          sitelongitude: customer.sitelongitude || '',
          onetimeflag: customer.onetimeflag || 'N',
          parentcustomer: customer.parentcustomer || '',
          minorderqty: customer.minorderqty ?? '',
          maxorderqty: customer.maxorderqty ?? '',
          smallbusinessflag: customer.smallbusinessflag || 'N',
          standardindustryclass: customer.standardindustryclass || '',
          holdflag: customer.holdflag || 'N',
          holdreason: customer.holdreason || '',
          holdby: customer.holdby ?? '',
          holddate: customer.holddate || '',
          qtyshiptolerance: customer.qtyshiptolerance ?? '',
          daysearlyshipallowed: customer.daysearlyshipallowed ?? '',
          dayslatershipallowed: customer.dayslatershipallowed ?? '',
          allowundershipflag: customer.allowundershipflag || 'N',
          status: customer.status || 'Active',
          createdby: customer.createdby || 1,
          last_login: customer.last_login || new Date().toISOString(),
          startdate: customer.startdate || new Date().toISOString().split('T')[0],
          enddate: customer.enddate || ''
        });
        setEditingCustomerId(customerId);
        setShowNewCustomerPanel(true);
      }
    } catch (error) {
      console.error('Error loading customer:', error);
      alert('Failed to load customer for editing.');
    }
  };

  // Delete customer
  const handleDeleteCustomer = async (customerId: string) => {
    if (!confirm('Are you sure you want to delete this customer?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/customer/${customerId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        alert('Failed to delete customer.');
      }
    } catch (error) {
      console.error('Error deleting customer:', error);
      alert('Failed to delete customer.');
    }
  };

  // SupplierItem validation
  const validateSupplierItemForm = (): boolean => {
    const errors: FormErrors = {};
    
    if (!supplierItemFormData.suppliername || supplierItemFormData.suppliername.trim() === '') {
      errors.suppliername = 'Supplier Name is required';
    }
    
    if (!supplierItemFormData.itemcode || supplierItemFormData.itemcode.trim() === '') {
      errors.itemcode = 'Item Code is required';
    } else if (supplierItemFormData.itemcode.length > 50) {
      errors.itemcode = 'Item Code must be 50 characters or less';
    }
    
    if (supplierItemFormData.itemdesc && supplierItemFormData.itemdesc.length > 100) {
      errors.itemdesc = 'Item Description must be 100 characters or less';
    }
    
    if (supplierItemFormData.puom && supplierItemFormData.puom.length > 5) {
      errors.puom = 'Purchase UOM must be 5 characters or less';
    }
    
    if (supplierItemFormData.suom && supplierItemFormData.suom.length > 5) {
      errors.suom = 'Sales UOM must be 5 characters or less';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Clear SupplierItem form
  const handleSupplierItemClear = () => {
    setSupplierItemFormData({
      suppliername: '',
      suppliersite: '',
      itemcode: '',
      itemdesc: '',
      puom: '',
      suom: '',
      itemtype: '',
      mfgleadtime: '',
      supplyleadtime: '',
      minorderqty: '',
      maxorderqty: '',
      status: 'Active',
      createdby: 1,
      last_login: new Date().toISOString(),
      startdate: new Date().toISOString().split('T')[0],
      enddate: ''
    });
    setFormErrors({});
    setEditingSupplierItemId(null);
  };

  // Cancel SupplierItem form
  const handleSupplierItemCancel = () => {
    setShowNewSupplierItemPanel(false);
    handleSupplierItemClear();
  };

  // Save SupplierItem
  const handleSupplierItemSave = async () => {
    if (!validateSupplierItemForm()) {
      return;
    }
    
    setSaving(true);
    try {
      const supplierItemData: any = {
        suppliername: supplierItemFormData.suppliername,
        suppliersite: supplierItemFormData.suppliersite || null,
        itemcode: supplierItemFormData.itemcode,
        itemdesc: supplierItemFormData.itemdesc || null,
        puom: supplierItemFormData.puom || null,
        suom: supplierItemFormData.suom || null,
        itemtype: supplierItemFormData.itemtype || null,
        mfgleadtime: supplierItemFormData.mfgleadtime === '' ? null : Number(supplierItemFormData.mfgleadtime),
        supplyleadtime: supplierItemFormData.supplyleadtime === '' ? null : Number(supplierItemFormData.supplyleadtime),
        minorderqty: supplierItemFormData.minorderqty === '' ? null : Number(supplierItemFormData.minorderqty),
        maxorderqty: supplierItemFormData.maxorderqty === '' ? null : Number(supplierItemFormData.maxorderqty),
        status: supplierItemFormData.status || 'Active',
        createdby: supplierItemFormData.createdby,
        last_login: supplierItemFormData.last_login ? new Date(supplierItemFormData.last_login).toISOString() : null,
        startdate: supplierItemFormData.startdate || null,
        enddate: supplierItemFormData.enddate || null
      };
      
      const url = editingSupplierItemId 
        ? `http://localhost:8000/supplieritem/${editingSupplierItemId}`
        : 'http://localhost:8000/supplieritem/';
      const method = editingSupplierItemId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(supplierItemData),
      });
      
      if (response.ok) {
        setShowNewSupplierItemPanel(false);
        handleSupplierItemClear();
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        const errorText = await response.text();
        console.error('Error saving supplier item:', errorText);
        alert('Failed to save supplier item. Please try again.');
      }
    } catch (error) {
      console.error('Error saving supplier item:', error);
      alert('Failed to save supplier item. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle SupplierItem input change
  const handleSupplierItemInputChange = (field: keyof SupplierItemFormData, value: string | number) => {
    setSupplierItemFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Handle supplier dropdown selection
  const handleSupplierSelect = (suppliername: string) => {
    const selectedSupplier = supplierDropdownList.find(s => s.suppliername === suppliername);
    if (selectedSupplier) {
      setSupplierItemFormData(prev => ({
        ...prev,
        suppliername: selectedSupplier.suppliername,
        suppliersite: selectedSupplier.suppliersite || ''
      }));
    }
  };

  // Handle item dropdown selection
  const handleItemSelect = (itemcode: string) => {
    const selectedItem = itemDropdownList.find(i => i.itemcode === itemcode);
    if (selectedItem) {
      setSupplierItemFormData(prev => ({
        ...prev,
        itemcode: selectedItem.itemcode,
        itemdesc: selectedItem.itemdesc || '',
        puom: selectedItem.puom || '',
        suom: selectedItem.suom || '',
        itemtype: selectedItem.itemtype || ''
      }));
    }
  };

  // Load supplier item for editing
  const handleEditSupplierItem = async (supplierItemId: string) => {
    try {
      const response = await fetch(`http://localhost:8000/supplieritem/id/${supplierItemId}`);
      if (response.ok) {
        const si: SupplierItemResponse = await response.json();
        setSupplierItemFormData({
          suppliername: si.suppliername,
          suppliersite: si.suppliersite || '',
          itemcode: si.itemcode,
          itemdesc: si.itemdesc || '',
          puom: si.puom || '',
          suom: si.suom || '',
          itemtype: si.itemtype || '',
          mfgleadtime: si.mfgleadtime ?? '',
          supplyleadtime: si.supplyleadtime ?? '',
          minorderqty: si.minorderqty ?? '',
          maxorderqty: si.maxorderqty ?? '',
          status: si.status || 'Active',
          createdby: si.createdby || 1,
          last_login: si.last_login || new Date().toISOString(),
          startdate: si.startdate || new Date().toISOString().split('T')[0],
          enddate: si.enddate || ''
        });
        setEditingSupplierItemId(supplierItemId);
        await fetchSupplierDropdown();
        await fetchItemDropdown();
        setShowNewSupplierItemPanel(true);
      }
    } catch (error) {
      console.error('Error loading supplier item:', error);
      alert('Failed to load supplier item for editing.');
    }
  };

  // Delete supplier item
  const handleDeleteSupplierItem = async (supplierItemId: string) => {
    if (!confirm('Are you sure you want to delete this supplier item?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/supplieritem/${supplierItemId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        // Refresh data
        const currentTerm = searchTerm;
        setSearchTerm('');
        setTimeout(() => setSearchTerm(currentTerm), 100);
      } else {
        alert('Failed to delete supplier item.');
      }
    } catch (error) {
      console.error('Error deleting supplier item:', error);
      alert('Failed to delete supplier item.');
    }
  };

  // Helper function to format date as DD-Mon-YYYY (e.g., 20-Nov-2026)
  const formatDate = (dateString: string | undefined | null): string => {
    if (!dateString) {
      const today = new Date();
      const day = today.getDate().toString().padStart(2, '0');
      const month = today.toLocaleDateString('en-US', { month: 'short' });
      const year = today.getFullYear();
      return `${day}-${month}-${year}`;
    }
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return dateString; // Return as-is if invalid date
      }
      const day = date.getDate().toString().padStart(2, '0');
      const month = date.toLocaleDateString('en-US', { month: 'short' });
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    } catch (error) {
      return dateString; // Return as-is if parsing fails
    }
  };


  // Define table headers based on the entity
  const getHeaders = (entity: MasterEntity) => {
    switch (entity) {
      case MasterEntity.Item:
        return ['Code', 'Description', 'UOM', 'Type', 'Status'];
      case MasterEntity.Warehouse:
        return ['Name', 'Location', 'Manager', 'Capacity', 'Type'];
      case MasterEntity.Factory:
        return ['Factory Name', 'Org Unit', 'Monthly Capacity', 'Working Hours', 'Shift Config'];
      case MasterEntity.Supplier:
        return ['Supplier Name', 'Site', 'Contact Person', 'City', 'Country', 'Vendor Type', 'Status'];
      case MasterEntity.Customer:
        return ['Customer Name', 'Site', 'Contact Person', 'City', 'Country', 'Type', 'Status'];
      case MasterEntity.SupplierItem:
        return ['Supplier Name', 'Site', 'Item Code', 'Item Desc', 'P-UOM', 'Lead Time', 'Status'];
      case MasterEntity.OnHand:
        return ['Item Code', 'Description', 'Warehouse', 'Current Qty', 'Last Audit'];
      case MasterEntity.BOM:
        return ['Product Code', 'Product Desc', 'BOM Version', 'Item Code', 'Qty per', 'Status'];
      case MasterEntity.User:
        return ['User Name', 'Full Name', 'Email ID', 'Type', 'Party', 'Status', 'Start Date'];
      case MasterEntity.Organization:
        return ['Code', 'Name', 'City', 'State', 'Country', 'Type', 'Status'];
      default:
        return ['ID', 'Name', 'Description', 'Modified Date', 'Status'];
    }
  };


    // Fetch data when entity or searchTerm changes
  // *** USER *** //
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let result: TableRow[] = [];
        
        switch (entity) {
          case MasterEntity.User:
            try {
              const response = await fetch(`http://localhost:8000/users/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const users: UserResponse[] = await response.json();
                console.log('Users data received:', users);
                
                if (users && users.length > 0) {
                  result = users.map((user, index) => ({
                    id: index + 1,
                    col1: user.username,
                    col2: user.userfullname || '',
                    col3: user.email || '',
                    col4: user.usertype || '',
                    col5: user.supplier || '',
                    col6: user.status || 'Active',
                    col7: formatDate(user.startdate)
                  }));
                } else {
                  console.warn('No users found:', users);
                  result = Array.from({ length: 4 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `Kaushik ${i + 1}`,
                    col3: 'Standard Value',
                    col4: i % 2 === 0 ? 'Active' : 'Draft',
                    col5: '',
                    col6: '',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `Kaushik ${i + 1}`,
                  col3: 'Standard Value',
                  col4: i % 2 === 0 ? 'Active' : 'Draft',
                  col5: '',
                  col6: '',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching users:', error);
              result = Array.from({ length: 4 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `Kaushik ${i + 1}`,
                col3: 'Standard Value',
                col4: i % 2 === 0 ? 'Active' : 'Draft',
                col5: '',
                col6: '',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          case MasterEntity.Organization:
            try {
              const response = await fetch(`http://localhost:8000/org/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const orgs: OrgResponse[] = await response.json();
                console.log('Organizations data received:', orgs);
                
                if (orgs && orgs.length > 0) {
                  result = orgs.map((org, index) => ({
                    id: index + 1,
                    col1: org.OrgCode,
                    col2: org.OrgName || '',
                    col3: org.City || '',
                    col4: org.State || '',
                    col5: org.Country || '',
                    col6: org.Type || '',
                    col7: org.status || 'Active',
                    orgId: org.OrgID
                  }));
                } else {
                  console.warn('No organizations found:', orgs);
                  result = Array.from({ length: 2 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `Org ${i + 1}`,
                    col3: 'Standard Value',
                    col4: 'Standard Value',
                    col5: 'Standard Value',
                    col6: 'Standard Value',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `Org ${i + 1}`,
                  col3: 'Standard Value',
                  col4: 'Standard Value',
                  col5: 'Standard Value',
                  col6: 'Standard Value',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching organizations:', error);
              result = Array.from({ length: 2 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `Org ${i + 1}`,
                col3: 'Standard Value',
                col4: 'Standard Value',
                col5: 'Standard Value',
                col6: 'Standard Value',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          case MasterEntity.Item:
            try {
              const response = await fetch(`http://localhost:8000/item/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const items: ItemResponse[] = await response.json();
                console.log('Items data received:', items);
                
                if (items && items.length > 0) {
                  result = items.map((item, index) => ({
                    id: index + 1,
                    col1: item.itemcode,
                    col2: item.itemdesc || '',
                    col3: item.puom || '',
                    col4: item.itemtype || '',
                    col5: item.status || 'Active',
                    col6: '',
                    col7: '',
                    itemId: item.itemid
                  }));
                } else {
                  console.warn('No items found:', items);
                  result = Array.from({ length: 2 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `Item ${i + 1}`,
                    col3: 'Standard Value',
                    col4: 'Standard Value',
                    col5: 'Standard Value',
                    col6: '',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `Item ${i + 1}`,
                  col3: 'Standard Value',
                  col4: 'Standard Value',
                  col5: 'Standard Value',
                  col6: '',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching items:', error);
              result = Array.from({ length: 2 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `Item ${i + 1}`,
                col3: 'Standard Value',
                col4: 'Standard Value',
                col5: 'Standard Value',
                col6: '',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          case MasterEntity.BOM:
            try {
              const response = await fetch(`http://localhost:8000/bom/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const boms: BOMResponse[] = await response.json();
                console.log('BOMs data received:', boms);
                
                if (boms && boms.length > 0) {
                  result = boms.map((bom, index) => ({
                    id: index + 1,
                    col1: bom.product_code,
                    col2: bom.product_desc || '',
                    col3: bom.bom_version || '',
                    col4: bom.itemcode || '',
                    col5: bom.quantity_per?.toString() || '',
                    col6: bom.bom_status || 'Active',
                    col7: '',
                    bomId: bom.bom_id
                  }));
                } else {
                  console.warn('No BOMs found:', boms);
                  result = Array.from({ length: 2 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `BOM ${i + 1}`,
                    col3: 'Standard Value',
                    col4: 'Standard Value',
                    col5: 'Standard Value',
                    col6: 'Standard Value',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `BOM ${i + 1}`,
                  col3: 'Standard Value',
                  col4: 'Standard Value',
                  col5: 'Standard Value',
                  col6: 'Standard Value',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching BOMs:', error);
              result = Array.from({ length: 2 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `BOM ${i + 1}`,
                col3: 'Standard Value',
                col4: 'Standard Value',
                col5: 'Standard Value',
                col6: 'Standard Value',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          case MasterEntity.Supplier:
            try {
              const response = await fetch(`http://localhost:8000/supplier/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const suppliers: SupplierResponse[] = await response.json();
                console.log('Suppliers data received:', suppliers);
                
                if (suppliers && suppliers.length > 0) {
                  result = suppliers.map((supplier, index) => ({
                    id: index + 1,
                    col1: supplier.suppliername,
                    col2: supplier.suppliersite || '',
                    col3: supplier.supcontactper || '',
                    col4: supplier.city || '',
                    col5: supplier.country || '',
                    col6: supplier.vendortype || '',
                    col7: supplier.status || 'Active',
                    supplierId: supplier.supplierid
                  }));
                } else {
                  console.warn('No suppliers found:', suppliers);
                  result = Array.from({ length: 2 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `Supplier ${i + 1}`,
                    col3: 'Standard Value',
                    col4: 'Standard Value',
                    col5: 'Standard Value',
                    col6: 'Standard Value',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `Supplier ${i + 1}`,
                  col3: 'Standard Value',
                  col4: 'Standard Value',
                  col5: 'Standard Value',
                  col6: 'Standard Value',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching suppliers:', error);
              result = Array.from({ length: 2 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `Supplier ${i + 1}`,
                col3: 'Standard Value',
                col4: 'Standard Value',
                col5: 'Standard Value',
                col6: 'Standard Value',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          case MasterEntity.Customer:
            try {
              const response = await fetch(`http://localhost:8000/customer/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const customers: CustomerResponse[] = await response.json();
                console.log('Customers data received:', customers);
                
                if (customers && customers.length > 0) {
                  result = customers.map((customer, index) => ({
                    id: index + 1,
                    col1: customer.customername,
                    col2: customer.customersite || '',
                    col3: customer.custcontactper || '',
                    col4: customer.city || '',
                    col5: customer.country || '',
                    col6: customer.custtype || '',
                    col7: customer.status || 'Active',
                    customerId: customer.custid
                  }));
                } else {
                  console.warn('No customers found:', customers);
                  result = Array.from({ length: 2 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `Customer ${i + 1}`,
                    col3: 'Standard Value',
                    col4: 'Standard Value',
                    col5: 'Standard Value',
                    col6: 'Standard Value',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `Customer ${i + 1}`,
                  col3: 'Standard Value',
                  col4: 'Standard Value',
                  col5: 'Standard Value',
                  col6: 'Standard Value',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching customers:', error);
              result = Array.from({ length: 2 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `Customer ${i + 1}`,
                col3: 'Standard Value',
                col4: 'Standard Value',
                col5: 'Standard Value',
                col6: 'Standard Value',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          case MasterEntity.SupplierItem:
            try {
              const response = await fetch(`http://localhost:8000/supplieritem/${searchTerm}`);
              console.log('Response status:', response.status);
              console.log('Response ok:', response.ok);
              
              if (response.ok) {
                const supplierItems: SupplierItemResponse[] = await response.json();
                console.log('SupplierItems data received:', supplierItems);
                
                if (supplierItems && supplierItems.length > 0) {
                  result = supplierItems.map((si, index) => ({
                    id: index + 1,
                    col1: si.suppliername,
                    col2: si.suppliersite || '',
                    col3: si.itemcode,
                    col4: si.itemdesc || '',
                    col5: si.puom || '',
                    col6: si.supplyleadtime?.toString() || '',
                    col7: si.status || 'Active',
                    supplierItemId: si.supplieritemid
                  }));
                } else {
                  console.warn('No supplier items found:', supplierItems);
                  result = Array.from({ length: 2 }).map((_, i) => ({
                    id: i + 1,
                    col1: `${entity} ${i + 1}`,
                    col2: `SupplierItem ${i + 1}`,
                    col3: 'Standard Value',
                    col4: 'Standard Value',
                    col5: 'Standard Value',
                    col6: 'Standard Value',
                    col7: formatDate('2026-11-20')
                  }));
                }
              } else {
                const errorText = await response.text();
                console.error('API Error - Status:', response.status, 'Response:', errorText);
                result = Array.from({ length: 2 }).map((_, i) => ({
                  id: i + 1,
                  col1: `${entity} ${i + 1}`,
                  col2: `SupplierItem ${i + 1}`,
                  col3: 'Standard Value',
                  col4: 'Standard Value',
                  col5: 'Standard Value',
                  col6: 'Standard Value',
                  col7: formatDate('2026-11-20')
                }));
              }
            } catch (error) {
              console.error('Error fetching supplier items:', error);
              result = Array.from({ length: 2 }).map((_, i) => ({
                id: i + 1,
                col1: `${entity} ${i + 1}`,
                col2: `SupplierItem ${i + 1}`,
                col3: 'Standard Value',
                col4: 'Standard Value',
                col5: 'Standard Value',
                col6: 'Standard Value',
                col7: formatDate('2026-11-20')
              }));
            }
            break;

          default:
            result = Array.from({ length: 2 }).map((_, i) => ({
              id: i + 1,
              col1: `${entity} ${i + 1}`,
              col2: 'Standard Value',
              col3: 'Standard Value',
              col4: i % 2 === 0 ? 'Active' : 'Draft',
              col5: '',
              col6: '',
              col7: formatDate('2026-11-20')
            }));
        }
        
        setData(result);
      } catch (error) {
        console.error('Error fetching data:', error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [entity, searchTerm]);

  const headers = getHeaders(entity);

  return (
    <div className="space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{entity.replace(/([A-Z])/g, ' $1').trim()} Management</h1>
          <p className="text-slate-500 text-sm">Create and manage your {entity.toLowerCase()} records.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              if (entity === MasterEntity.User) {
                setShowNewUserPanel(true);
              } else if (entity === MasterEntity.Organization) {
                setShowNewOrgPanel(true);
              } else if (entity === MasterEntity.Item) {
                setShowNewItemPanel(true);
              } else if (entity === MasterEntity.BOM) {
                setShowNewBomPanel(true);
              } else if (entity === MasterEntity.Supplier) {
                setShowNewSupplierPanel(true);
              } else if (entity === MasterEntity.Customer) {
                setShowNewCustomerPanel(true);
              } else if (entity === MasterEntity.SupplierItem) {
                fetchSupplierDropdown();
                fetchItemDropdown();
                setShowNewSupplierItemPanel(true);
              } else {
                // For other entities, show an alert or implement their forms later
                alert(`Add New functionality for ${entity} is coming soon!`);
              }
            }}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-shadow shadow-lg shadow-indigo-200"
          >
            <Plus size={18} />
            <span>Add New</span>
          </button>
          <button className="p-2 border border-slate-200 bg-white text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">
            <Download size={18} />
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder={`Search ${entity.toLowerCase()}s...`}
              className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">
              <Filter size={16} />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <th className="px-6 py-1">
                  <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                </th>
                {headers.map(h => (
                  <th key={h} className="px-4 py-2">{h}</th>
                ))}
                <th className="px-4 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={headers.length + 2} className="px-4 py-4 text-center text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={headers.length + 2} className="px-4 py-4 text-center text-slate-500">
                    No data available
                  </td>
                </tr>
              ) : (
                data.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-4 py-2">
                    <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-2 text-sm font-medium text-slate-900">{row.col1}</td>
                  <td className="px-4 py-2 text-sm text-slate-600">{row.col2}</td>
                  <td className="px-4 py-2 text-sm text-slate-600">{row.col3}</td>
                  <td className="px-4 py-2 text-sm text-slate-600">{row.col4}</td>
                  <td className="px-4 py-2 text-sm text-slate-600">{row.col5}</td>
                  <td className="px-4 py-2 text-sm text-slate-500">{row.col6}</td>
                  <td className="px-4 py-2 text-sm text-slate-500">{row.col7}</td>
                  <td className="px-4 py-2 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {entity === MasterEntity.Organization && row.orgId ? (
                        <>
                          <button 
                            onClick={() => handleEditOrg(row.orgId!)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteOrg(row.orgId!)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : entity === MasterEntity.Item && row.itemId ? (
                        <>
                          <button 
                            onClick={() => handleEditItem(row.itemId!)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteItem(row.itemId!)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : entity === MasterEntity.BOM && row.bomId ? (
                        <>
                          <button 
                            onClick={() => handleEditBom(row.bomId!)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteBom(row.bomId!)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : entity === MasterEntity.Supplier && row.supplierId ? (
                        <>
                          <button 
                            onClick={() => handleEditSupplier(row.supplierId!)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteSupplier(row.supplierId!)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : entity === MasterEntity.Customer && row.customerId ? (
                        <>
                          <button 
                            onClick={() => handleEditCustomer(row.customerId!)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteCustomer(row.customerId!)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : entity === MasterEntity.SupplierItem && row.supplierItemId ? (
                        <>
                          <button 
                            onClick={() => handleEditSupplierItem(row.supplierItemId!)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteSupplierItem(row.supplierItemId!)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                      <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
          <p className="text-xs text-slate-500">Showing 1 to 8 of 152 results</p>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-xs border border-slate-200 rounded bg-white disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 text-xs border border-indigo-600 bg-indigo-600 text-white rounded">1</button>
            <button className="px-3 py-1 text-xs border border-slate-200 bg-white rounded">2</button>
            <button className="px-3 py-1 text-xs border border-slate-200 rounded bg-white">Next</button>
          </div>
        </div>
      </div>

      {/* New User Creation Side Panel */}
      {showNewUserPanel && entity === MasterEntity.User && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">Create New User</h2>
              <button
                onClick={handleCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.username ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                  }`}
                  required
                />
                {formErrors.username && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.username}</p>
                )}
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.userfullname}
                  onChange={(e) => handleInputChange('userfullname', e.target.value)}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.userfullname ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                  }`}
                  required
                />
                {formErrors.userfullname && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.userfullname}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                  }`}
                  required
                />
                {formErrors.email && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={formData.password_hash}
                  onChange={(e) => handleInputChange('password_hash', e.target.value)}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.password_hash ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                  }`}
                  required
                />
                {formErrors.password_hash && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.password_hash}</p>
                )}
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.status ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                  }`}
                  required
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </select>
                {formErrors.status && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.status}</p>
                )}
              </div>

              {/* User Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  User Type
                </label>
                <input
                  type="text"
                  value={formData.usertype}
                  onChange={(e) => handleInputChange('usertype', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  maxLength={50}
                />
              </div>

              {/* Supplier */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Supplier
                </label>
                <input
                  type="text"
                  value={formData.supplier}
                  onChange={(e) => handleInputChange('supplier', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  maxLength={100}
                />
              </div>

              {/* Customer */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Customer
                </label>
                <input
                  type="text"
                  value={formData.customer}
                  onChange={(e) => handleInputChange('customer', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  maxLength={100}
                />
              </div>

              {/* Employee ID */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={formData.employeeid}
                  onChange={(e) => handleInputChange('employeeid', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  maxLength={20}
                />
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.startdate}
                  onChange={(e) => handleInputChange('startdate', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* End Date */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.enddate}
                  onChange={(e) => handleInputChange('enddate', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Password Date */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password Date
                </label>
                <input
                  type="date"
                  value={formData.passworddate}
                  onChange={(e) => handleInputChange('passworddate', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Password Life */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password Life (days)
                </label>
                <input
                  type="number"
                  value={formData.passwordlife}
                  onChange={(e) => handleInputChange('passwordlife', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min={0}
                />
              </div>

              {/* Created By */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Created By (User ID)
                </label>
                <input
                  type="number"
                  value={formData.createdby}
                  onChange={(e) => handleInputChange('createdby', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min={1}
                />
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Organization Creation Side Panel */}
      {showNewOrgPanel && entity === MasterEntity.Organization && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-4xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingOrgId ? 'Edit Organization' : 'Create New Organization'}
              </h2>
              <button
                onClick={handleOrgCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Basic Information Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Organization Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={orgFormData.OrgCode}
                    onChange={(e) => handleOrgInputChange('OrgCode', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.OrgCode ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={50}
                    required
                  />
                  {formErrors.OrgCode && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.OrgCode}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Organization Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={orgFormData.OrgName}
                    onChange={(e) => handleOrgInputChange('OrgName', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.OrgName ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={100}
                    required
                  />
                  {formErrors.OrgName && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.OrgName}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={orgFormData.OrgDescription}
                    onChange={(e) => handleOrgInputChange('OrgDescription', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.OrgDescription ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={100}
                  />
                  {formErrors.OrgDescription && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.OrgDescription}</p>
                  )}
                </div>
              </div>

              {/* Address Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Address Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                    <input
                      type="text"
                      value={orgFormData.Address}
                      onChange={(e) => handleOrgInputChange('Address', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                    <input
                      type="text"
                      value={orgFormData.City}
                      onChange={(e) => handleOrgInputChange('City', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                    <input
                      type="text"
                      value={orgFormData.State}
                      onChange={(e) => handleOrgInputChange('State', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={orgFormData.Country}
                      onChange={(e) => handleOrgInputChange('Country', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Located</label>
                    <select
                      value={orgFormData.Located}
                      onChange={(e) => handleOrgInputChange('Located', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Internal">Internal</option>
                      <option value="External">External</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                    <select
                      value={orgFormData.Type}
                      onChange={(e) => handleOrgInputChange('Type', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="FG Store">FG Store</option>
                      <option value="Warehouse">Warehouse</option>
                      <option value="Factory">Factory</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Latitude</label>
                    <input
                      type="number"
                      value={orgFormData.Lat}
                      onChange={(e) => handleOrgInputChange('Lat', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Longitude</label>
                    <input
                      type="number"
                      value={orgFormData.Long}
                      onChange={(e) => handleOrgInputChange('Long', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Manager Information */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Manager Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Manager Name</label>
                    <input
                      type="text"
                      value={orgFormData.OrgMngr}
                      onChange={(e) => handleOrgInputChange('OrgMngr', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input
                      type="text"
                      value={orgFormData.OrgMngrPhone}
                      onChange={(e) => handleOrgInputChange('OrgMngrPhone', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={orgFormData.OrgMngrEmail}
                      onChange={(e) => handleOrgInputChange('OrgMngrEmail', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.OrgMngrEmail ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={100}
                    />
                    {formErrors.OrgMngrEmail && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.OrgMngrEmail}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Operational Information */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Operational Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Inventory UOM</label>
                    <input
                      type="text"
                      value={orgFormData.InvUOM}
                      onChange={(e) => handleOrgInputChange('InvUOM', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.InvUOM ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={10}
                    />
                    {formErrors.InvUOM && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.InvUOM}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Work Calendar</label>
                    <input
                      type="text"
                      value={orgFormData.WorkCalendar}
                      onChange={(e) => handleOrgInputChange('WorkCalendar', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Work Hours Per Day</label>
                    <input
                      type="number"
                      value={orgFormData.WorkHourPerDay}
                      onChange={(e) => handleOrgInputChange('WorkHourPerDay', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                    <select
                      value={orgFormData.status}
                      onChange={(e) => handleOrgInputChange('status', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={orgFormData.startdate}
                      onChange={(e) => handleOrgInputChange('startdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={orgFormData.enddate}
                      onChange={(e) => handleOrgInputChange('enddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Warehouse Capacity */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Warehouse Capacity</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Capacity (sqft)</label>
                    <input
                      type="number"
                      value={orgFormData.WhsCapacityMin_sqft}
                      onChange={(e) => handleOrgInputChange('WhsCapacityMin_sqft', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Max Capacity (sqft)</label>
                    <input
                      type="number"
                      value={orgFormData.WhsCapacityMax_sqft}
                      onChange={(e) => handleOrgInputChange('WhsCapacityMax_sqft', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Capacity Alert</label>
                    <input
                      type="number"
                      value={orgFormData.WhsCapacityAlert}
                      onChange={(e) => handleOrgInputChange('WhsCapacityAlert', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Clean Cycle</label>
                    <select
                      value={orgFormData.WhsCleanCycle}
                      onChange={(e) => handleOrgInputChange('WhsCleanCycle', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Clean Cycle Days</label>
                    <input
                      type="number"
                      value={orgFormData.WhsCleanCycleDays}
                      onChange={(e) => handleOrgInputChange('WhsCleanCycleDays', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Production Capacity */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Production Capacity</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Maintenance Cycle</label>
                    <select
                      value={orgFormData.ProdMaintCycle}
                      onChange={(e) => handleOrgInputChange('ProdMaintCycle', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Capacity Frequency Days</label>
                    <input
                      type="number"
                      value={orgFormData.ProdCapacityFreqDays}
                      onChange={(e) => handleOrgInputChange('ProdCapacityFreqDays', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Capacity (MT)</label>
                    <input
                      type="number"
                      value={orgFormData.ProdCapacityMin_MT}
                      onChange={(e) => handleOrgInputChange('ProdCapacityMin_MT', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Max Capacity (MT)</label>
                    <input
                      type="number"
                      value={orgFormData.ProdCapacityMax_MT}
                      onChange={(e) => handleOrgInputChange('ProdCapacityMax_MT', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Capacity Alert</label>
                    <input
                      type="number"
                      value={orgFormData.ProdCapacityAlert}
                      onChange={(e) => handleOrgInputChange('ProdCapacityAlert', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Third Party */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Third Party Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Third Party</label>
                    <select
                      value={orgFormData.ThirdParty}
                      onChange={(e) => handleOrgInputChange('ThirdParty', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Third Party Name</label>
                    <input
                      type="text"
                      value={orgFormData.TPName}
                      onChange={(e) => handleOrgInputChange('TPName', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.TPName ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.TPName && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.TPName}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleOrgCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleOrgClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleOrgSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Item Creation Side Panel */}
      {showNewItemPanel && entity === MasterEntity.Item && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-4xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingItemId ? 'Edit Item' : 'Create New Item'}
              </h2>
              <button
                onClick={handleItemCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Basic Information Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Item Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={itemFormData.itemcode}
                    onChange={(e) => handleItemInputChange('itemcode', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.itemcode ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={50}
                    required
                  />
                  {formErrors.itemcode && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.itemcode}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Item Description <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={itemFormData.itemdesc}
                    onChange={(e) => handleItemInputChange('itemdesc', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.itemdesc ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={100}
                    required
                  />
                  {formErrors.itemdesc && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.itemdesc}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Primary UOM</label>
                  <input
                    type="text"
                    value={itemFormData.puom}
                    onChange={(e) => handleItemInputChange('puom', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.puom ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={5}
                  />
                  {formErrors.puom && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.puom}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Secondary UOM</label>
                  <input
                    type="text"
                    value={itemFormData.suom}
                    onChange={(e) => handleItemInputChange('suom', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.suom ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={5}
                  />
                  {formErrors.suom && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.suom}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Item Type</label>
                  <input
                    type="text"
                    value={itemFormData.itemtype}
                    onChange={(e) => handleItemInputChange('itemtype', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.itemtype ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={20}
                  />
                  {formErrors.itemtype && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.itemtype}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={itemFormData.status}
                    onChange={(e) => handleItemInputChange('status', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Inventory Information */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Inventory Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Safety Stock</label>
                    <input
                      type="number"
                      value={itemFormData.safetystk}
                      onChange={(e) => handleItemInputChange('safetystk', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Order Qty</label>
                    <input
                      type="number"
                      value={itemFormData.minorderqty}
                      onChange={(e) => handleItemInputChange('minorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Max Order Qty</label>
                    <input
                      type="number"
                      value={itemFormData.maxorderqty}
                      onChange={(e) => handleItemInputChange('maxorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Lead Time (days)</label>
                    <input
                      type="number"
                      value={itemFormData.leadtime}
                      onChange={(e) => handleItemInputChange('leadtime', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Item Flags */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Item Flags</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchasable</label>
                    <select
                      value={itemFormData.purchasable}
                      onChange={(e) => handleItemInputChange('purchasable', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Saleable</label>
                    <select
                      value={itemFormData.saleable}
                      onChange={(e) => handleItemInputChange('saleable', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Make/Buy</label>
                    <input
                      type="text"
                      value={itemFormData.makebuy}
                      onChange={(e) => handleItemInputChange('makebuy', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Produceable</label>
                    <select
                      value={itemFormData.produceable}
                      onChange={(e) => handleItemInputChange('produceable', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Trading</label>
                    <select
                      value={itemFormData.trading}
                      onChange={(e) => handleItemInputChange('trading', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Raw Item</label>
                    <select
                      value={itemFormData.rawitem}
                      onChange={(e) => handleItemInputChange('rawitem', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Package Item</label>
                    <select
                      value={itemFormData.pkgitem}
                      onChange={(e) => handleItemInputChange('pkgitem', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Spare Item</label>
                    <select
                      value={itemFormData.spareitem}
                      onChange={(e) => handleItemInputChange('spareitem', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Organization Assignment */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Organization Assignment</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Org</label>
                    <input
                      type="text"
                      value={itemFormData.purchaseorg}
                      onChange={(e) => handleItemInputChange('purchaseorg', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sales Org</label>
                    <input
                      type="text"
                      value={itemFormData.salesorg}
                      onChange={(e) => handleItemInputChange('salesorg', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Production Org</label>
                    <input
                      type="text"
                      value={itemFormData.productionorg}
                      onChange={(e) => handleItemInputChange('productionorg', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                </div>
              </div>

              {/* Physical Attributes */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Physical Attributes</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Dimension X</label>
                    <input
                      type="number"
                      value={itemFormData.dimensionx}
                      onChange={(e) => handleItemInputChange('dimensionx', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Dimension Y</label>
                    <input
                      type="number"
                      value={itemFormData.dimensiony}
                      onChange={(e) => handleItemInputChange('dimensiony', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Weight</label>
                    <input
                      type="number"
                      value={itemFormData.weight}
                      onChange={(e) => handleItemInputChange('weight', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Classification */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Classification</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">ABC Class</label>
                    <input
                      type="text"
                      value={itemFormData.abcclass}
                      onChange={(e) => handleItemInputChange('abcclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={1}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Customer Class</label>
                    <input
                      type="text"
                      value={itemFormData.customerclass}
                      onChange={(e) => handleItemInputChange('customerclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={40}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sales Class</label>
                    <input
                      type="text"
                      value={itemFormData.salesclass}
                      onChange={(e) => handleItemInputChange('salesclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={40}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Storage Class</label>
                    <input
                      type="text"
                      value={itemFormData.storageclass}
                      onChange={(e) => handleItemInputChange('storageclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={40}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">GL Class</label>
                    <input
                      type="text"
                      value={itemFormData.glclass}
                      onChange={(e) => handleItemInputChange('glclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={40}
                    />
                  </div>
                </div>
              </div>

              {/* Images */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Images</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image 1 URL</label>
                    <input
                      type="text"
                      value={itemFormData.image1}
                      onChange={(e) => handleItemInputChange('image1', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={300}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image 2 URL</label>
                    <input
                      type="text"
                      value={itemFormData.image2}
                      onChange={(e) => handleItemInputChange('image2', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={300}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image 3 URL</label>
                    <input
                      type="text"
                      value={itemFormData.image3}
                      onChange={(e) => handleItemInputChange('image3', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={300}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image 4 URL</label>
                    <input
                      type="text"
                      value={itemFormData.image4}
                      onChange={(e) => handleItemInputChange('image4', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={300}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Image 5 URL</label>
                    <input
                      type="text"
                      value={itemFormData.image5}
                      onChange={(e) => handleItemInputChange('image5', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={300}
                    />
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={itemFormData.startdate}
                      onChange={(e) => handleItemInputChange('startdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={itemFormData.enddate}
                      onChange={(e) => handleItemInputChange('enddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleItemCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleItemClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleItemSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New BOM Creation Side Panel */}
      {showNewBomPanel && entity === MasterEntity.BOM && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-4xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingBomId ? 'Edit BOM' : 'Create New BOM'}
              </h2>
              <button
                onClick={handleBomCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Basic Information Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Product Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={bomFormData.product_code}
                    onChange={(e) => handleBomInputChange('product_code', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.product_code ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={50}
                    required
                  />
                  {formErrors.product_code && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.product_code}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Product Description <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={bomFormData.product_desc}
                    onChange={(e) => handleBomInputChange('product_desc', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.product_desc ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={100}
                    required
                  />
                  {formErrors.product_desc && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.product_desc}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">BOM Version</label>
                  <input
                    type="text"
                    value={bomFormData.bom_version}
                    onChange={(e) => handleBomInputChange('bom_version', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.bom_version ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={20}
                  />
                  {formErrors.bom_version && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.bom_version}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">BOM Status</label>
                  <select
                    value={bomFormData.bom_status}
                    onChange={(e) => handleBomInputChange('bom_status', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">BOM Class</label>
                  <select
                    value={bomFormData.bom_class}
                    onChange={(e) => handleBomInputChange('bom_class', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Product">Product</option>
                    <option value="Assembly">Assembly</option>
                    <option value="Component">Component</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">BOM Type</label>
                  <select
                    value={bomFormData.bom_type}
                    onChange={(e) => handleBomInputChange('bom_type', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Assembly">Assembly</option>
                    <option value="Phantom">Phantom</option>
                  </select>
                </div>
              </div>

              {/* Production Information */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Production Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Production Quantity</label>
                    <input
                      type="number"
                      step="0.00001"
                      value={bomFormData.prod_quantity}
                      onChange={(e) => handleBomInputChange('prod_quantity', e.target.value === '' ? '' : parseFloat(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Base UOM</label>
                    <input
                      type="text"
                      value={bomFormData.base_uom}
                      onChange={(e) => handleBomInputChange('base_uom', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.base_uom ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={5}
                    />
                    {formErrors.base_uom && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.base_uom}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Operation</label>
                    <input
                      type="text"
                      value={bomFormData.operation}
                      onChange={(e) => handleBomInputChange('operation', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Line No</label>
                    <input
                      type="number"
                      value={bomFormData.line_no}
                      onChange={(e) => handleBomInputChange('line_no', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Component Information */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Component Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Item Code</label>
                    <input
                      type="text"
                      value={bomFormData.itemcode}
                      onChange={(e) => handleBomInputChange('itemcode', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Item Description</label>
                    <input
                      type="text"
                      value={bomFormData.itemdesc}
                      onChange={(e) => handleBomInputChange('itemdesc', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Quantity Per</label>
                    <input
                      type="number"
                      step="0.00001"
                      value={bomFormData.quantity_per}
                      onChange={(e) => handleBomInputChange('quantity_per', e.target.value === '' ? '' : parseFloat(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Component UOM</label>
                    <input
                      type="text"
                      value={bomFormData.component_uom}
                      onChange={(e) => handleBomInputChange('component_uom', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.component_uom ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={5}
                    />
                    {formErrors.component_uom && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.component_uom}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Scrap Factor</label>
                    <input
                      type="number"
                      step="0.00001"
                      value={bomFormData.scrap_factor}
                      onChange={(e) => handleBomInputChange('scrap_factor', e.target.value === '' ? '' : parseFloat(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Item Type and Supply */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Item Type & Supply</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Item Type</label>
                    <select
                      value={bomFormData.itemtype}
                      onChange={(e) => handleBomInputChange('itemtype', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Input">Input</option>
                      <option value="Output">Output</option>
                      <option value="ByProduct">ByProduct</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Supply Type</label>
                    <select
                      value={bomFormData.supply_type}
                      onChange={(e) => handleBomInputChange('supply_type', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Purchased">Purchased</option>
                      <option value="Manufactured">Manufactured</option>
                      <option value="Phantom">Phantom</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={bomFormData.startdate}
                      onChange={(e) => handleBomInputChange('startdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={bomFormData.enddate}
                      onChange={(e) => handleBomInputChange('enddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Line Start Date</label>
                    <input
                      type="date"
                      value={bomFormData.lnstartdate}
                      onChange={(e) => handleBomInputChange('lnstartdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Line End Date</label>
                    <input
                      type="date"
                      value={bomFormData.lnenddate}
                      onChange={(e) => handleBomInputChange('lnenddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleBomCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleBomClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleBomSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Supplier Creation Side Panel */}
      {showNewSupplierPanel && entity === MasterEntity.Supplier && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-4xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingSupplierId ? 'Edit Supplier' : 'Create New Supplier'}
              </h2>
              <button
                onClick={handleSupplierCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Basic Information Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Supplier Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={supplierFormData.suppliername}
                    onChange={(e) => handleSupplierInputChange('suppliername', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.suppliername ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={240}
                    required
                  />
                  {formErrors.suppliername && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.suppliername}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Supplier Site</label>
                  <input
                    type="text"
                    value={supplierFormData.suppliersite}
                    onChange={(e) => handleSupplierInputChange('suppliersite', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={240}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Alternate Name</label>
                  <input
                    type="text"
                    value={supplierFormData.supaltername}
                    onChange={(e) => handleSupplierInputChange('supaltername', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={240}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Vendor Type</label>
                  <input
                    type="text"
                    value={supplierFormData.vendortype}
                    onChange={(e) => handleSupplierInputChange('vendortype', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={50}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Parent Vendor</label>
                  <input
                    type="text"
                    value={supplierFormData.parentvendor}
                    onChange={(e) => handleSupplierInputChange('parentvendor', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={240}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={supplierFormData.status}
                    onChange={(e) => handleSupplierInputChange('status', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              {/* Address Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Address Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                    <input
                      type="text"
                      value={supplierFormData.address}
                      onChange={(e) => handleSupplierInputChange('address', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={240}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                    <input
                      type="text"
                      value={supplierFormData.city}
                      onChange={(e) => handleSupplierInputChange('city', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.city ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.city && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.city}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">District</label>
                    <input
                      type="text"
                      value={supplierFormData.district}
                      onChange={(e) => handleSupplierInputChange('district', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Zip Code</label>
                    <input
                      type="number"
                      value={supplierFormData.zipcode}
                      onChange={(e) => handleSupplierInputChange('zipcode', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                    <input
                      type="text"
                      value={supplierFormData.state}
                      onChange={(e) => handleSupplierInputChange('state', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.state ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.state && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.state}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={supplierFormData.country}
                      onChange={(e) => handleSupplierInputChange('country', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.country ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.country && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.country}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Site Latitude</label>
                    <input
                      type="text"
                      value={supplierFormData.sitelatitude}
                      onChange={(e) => handleSupplierInputChange('sitelatitude', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Site Longitude</label>
                    <input
                      type="text"
                      value={supplierFormData.sitelongitude}
                      onChange={(e) => handleSupplierInputChange('sitelongitude', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person</label>
                    <input
                      type="text"
                      value={supplierFormData.supcontactper}
                      onChange={(e) => handleSupplierInputChange('supcontactper', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                    <input
                      type="number"
                      value={supplierFormData.supcontactno}
                      onChange={(e) => handleSupplierInputChange('supcontactno', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Supplier Email</label>
                    <input
                      type="email"
                      value={supplierFormData.supemail}
                      onChange={(e) => handleSupplierInputChange('supemail', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.supemail ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.supemail && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.supemail}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Site Email</label>
                    <input
                      type="email"
                      value={supplierFormData.supsiteemail}
                      onChange={(e) => handleSupplierInputChange('supsiteemail', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.supsiteemail ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.supsiteemail && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.supsiteemail}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Notification Flag</label>
                    <select
                      value={supplierFormData.notificationflag}
                      onChange={(e) => handleSupplierInputChange('notificationflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Working Hours Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Working Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Working Hours Start</label>
                    <input
                      type="time"
                      value={supplierFormData.workinghours_start}
                      onChange={(e) => handleSupplierInputChange('workinghours_start', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Working Hours End</label>
                    <input
                      type="time"
                      value={supplierFormData.workinghours_end}
                      onChange={(e) => handleSupplierInputChange('workinghours_end', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Lead Time & Order Quantity Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Lead Time & Order Quantity</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">MFG Lead Time (days)</label>
                    <input
                      type="number"
                      value={supplierFormData.mfgleadtime}
                      onChange={(e) => handleSupplierInputChange('mfgleadtime', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Supply Lead Time (days)</label>
                    <input
                      type="number"
                      value={supplierFormData.supplyleadtime}
                      onChange={(e) => handleSupplierInputChange('supplyleadtime', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Order Qty</label>
                    <input
                      type="number"
                      value={supplierFormData.minorderqty}
                      onChange={(e) => handleSupplierInputChange('minorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Max Order Qty</label>
                    <input
                      type="number"
                      value={supplierFormData.maxorderqty}
                      onChange={(e) => handleSupplierInputChange('maxorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Flags Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Supplier Flags</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">One Time Flag</label>
                    <select
                      value={supplierFormData.onetimeflag}
                      onChange={(e) => handleSupplierInputChange('onetimeflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Small Business Flag</label>
                    <select
                      value={supplierFormData.smallbusinessflag}
                      onChange={(e) => handleSupplierInputChange('smallbusinessflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Inspection Required</label>
                    <select
                      value={supplierFormData.inspectionrequiredflag}
                      onChange={(e) => handleSupplierInputChange('inspectionrequiredflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Allow Unordered Receipts</label>
                    <select
                      value={supplierFormData.allowunorderedreceiptsflag}
                      onChange={(e) => handleSupplierInputChange('allowunorderedreceiptsflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Standard Industry Class</label>
                    <input
                      type="text"
                      value={supplierFormData.standardindustryclass}
                      onChange={(e) => handleSupplierInputChange('standardindustryclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                </div>
              </div>

              {/* Receipt Tolerance Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Receipt Tolerance</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Receipt Required Flag</label>
                    <input
                      type="number"
                      value={supplierFormData.receiptrequiredflag}
                      onChange={(e) => handleSupplierInputChange('receiptrequiredflag', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Qty Received Tolerance</label>
                    <input
                      type="number"
                      value={supplierFormData.qtyrcvtolerance}
                      onChange={(e) => handleSupplierInputChange('qtyrcvtolerance', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Days Early Receipt Allowed</label>
                    <input
                      type="number"
                      value={supplierFormData.daysearlyreceiptallowed}
                      onChange={(e) => handleSupplierInputChange('daysearlyreceiptallowed', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Days Late Receipt Allowed</label>
                    <input
                      type="number"
                      value={supplierFormData.dayslatereceiptallowed}
                      onChange={(e) => handleSupplierInputChange('dayslatereceiptallowed', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Hold Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Hold Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold Flag</label>
                    <select
                      value={supplierFormData.holdflag}
                      onChange={(e) => handleSupplierInputChange('holdflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold Reason</label>
                    <input
                      type="text"
                      value={supplierFormData.holdreason}
                      onChange={(e) => handleSupplierInputChange('holdreason', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={240}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold By (User ID)</label>
                    <input
                      type="number"
                      value={supplierFormData.holdby}
                      onChange={(e) => handleSupplierInputChange('holdby', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold Date</label>
                    <input
                      type="date"
                      value={supplierFormData.holddate}
                      onChange={(e) => handleSupplierInputChange('holddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Purchase Hold Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Purchase Hold Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Hold Flag</label>
                    <select
                      value={supplierFormData.purholdflag}
                      onChange={(e) => handleSupplierInputChange('purholdflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Hold Reason</label>
                    <input
                      type="text"
                      value={supplierFormData.purholdreason}
                      onChange={(e) => handleSupplierInputChange('purholdreason', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={240}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Hold By (User ID)</label>
                    <input
                      type="number"
                      value={supplierFormData.purholdby}
                      onChange={(e) => handleSupplierInputChange('purholdby', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Hold Date</label>
                    <input
                      type="date"
                      value={supplierFormData.purholddate}
                      onChange={(e) => handleSupplierInputChange('purholddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dates Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Effective Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={supplierFormData.startdate}
                      onChange={(e) => handleSupplierInputChange('startdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={supplierFormData.enddate}
                      onChange={(e) => handleSupplierInputChange('enddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleSupplierCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSupplierClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleSupplierSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Customer Creation Side Panel */}
      {showNewCustomerPanel && entity === MasterEntity.Customer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-4xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingCustomerId ? 'Edit Customer' : 'Create New Customer'}
              </h2>
              <button
                onClick={handleCustomerCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Basic Information Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Customer Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerFormData.customername}
                    onChange={(e) => handleCustomerInputChange('customername', e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.customername ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    maxLength={240}
                    required
                  />
                  {formErrors.customername && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.customername}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Customer Site</label>
                  <input
                    type="text"
                    value={customerFormData.customersite}
                    onChange={(e) => handleCustomerInputChange('customersite', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={240}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Alternate Name</label>
                  <input
                    type="text"
                    value={customerFormData.custaltername}
                    onChange={(e) => handleCustomerInputChange('custaltername', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={240}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Parent Customer</label>
                  <input
                    type="text"
                    value={customerFormData.parentcustomer}
                    onChange={(e) => handleCustomerInputChange('parentcustomer', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    maxLength={240}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={customerFormData.status}
                    onChange={(e) => handleCustomerInputChange('status', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              {/* Classification Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Classification</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Class</label>
                    <input
                      type="text"
                      value={customerFormData.customerclass}
                      onChange={(e) => handleCustomerInputChange('customerclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                    <input
                      type="text"
                      value={customerFormData.customertype}
                      onChange={(e) => handleCustomerInputChange('customertype', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Customer Type</label>
                    <input
                      type="text"
                      value={customerFormData.custtype}
                      onChange={(e) => handleCustomerInputChange('custtype', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Brand</label>
                    <input
                      type="text"
                      value={customerFormData.brand}
                      onChange={(e) => handleCustomerInputChange('brand', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                    <input
                      type="text"
                      value={customerFormData.priority}
                      onChange={(e) => handleCustomerInputChange('priority', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={10}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Standard Industry Class</label>
                    <input
                      type="text"
                      value={customerFormData.standardindustryclass}
                      onChange={(e) => handleCustomerInputChange('standardindustryclass', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                </div>
              </div>

              {/* Sales Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Sales Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sale Person</label>
                    <input
                      type="text"
                      value={customerFormData.saleperson}
                      onChange={(e) => handleCustomerInputChange('saleperson', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sales Channel</label>
                    <input
                      type="text"
                      value={customerFormData.saleschannel}
                      onChange={(e) => handleCustomerInputChange('saleschannel', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Distributor</label>
                    <input
                      type="text"
                      value={customerFormData.distributor}
                      onChange={(e) => handleCustomerInputChange('distributor', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Distributor Site</label>
                    <input
                      type="text"
                      value={customerFormData.distributorsite}
                      onChange={(e) => handleCustomerInputChange('distributorsite', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={30}
                    />
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Address Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                    <input
                      type="text"
                      value={customerFormData.address}
                      onChange={(e) => handleCustomerInputChange('address', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={240}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                    <input
                      type="text"
                      value={customerFormData.city}
                      onChange={(e) => handleCustomerInputChange('city', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.city ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.city && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.city}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">District</label>
                    <input
                      type="text"
                      value={customerFormData.district}
                      onChange={(e) => handleCustomerInputChange('district', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Zip Code</label>
                    <input
                      type="number"
                      value={customerFormData.zipcode}
                      onChange={(e) => handleCustomerInputChange('zipcode', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                    <input
                      type="text"
                      value={customerFormData.state}
                      onChange={(e) => handleCustomerInputChange('state', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.state ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.state && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.state}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={customerFormData.country}
                      onChange={(e) => handleCustomerInputChange('country', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.country ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.country && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.country}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Site Latitude</label>
                    <input
                      type="text"
                      value={customerFormData.sitelatitude}
                      onChange={(e) => handleCustomerInputChange('sitelatitude', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Site Longitude</label>
                    <input
                      type="text"
                      value={customerFormData.sitelongitude}
                      onChange={(e) => handleCustomerInputChange('sitelongitude', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person</label>
                    <input
                      type="text"
                      value={customerFormData.custcontactper}
                      onChange={(e) => handleCustomerInputChange('custcontactper', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={50}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number</label>
                    <input
                      type="number"
                      value={customerFormData.custcontactno}
                      onChange={(e) => handleCustomerInputChange('custcontactno', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Customer Email</label>
                    <input
                      type="email"
                      value={customerFormData.custemail}
                      onChange={(e) => handleCustomerInputChange('custemail', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.custemail ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.custemail && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.custemail}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Site Email</label>
                    <input
                      type="email"
                      value={customerFormData.custsiteemail}
                      onChange={(e) => handleCustomerInputChange('custsiteemail', e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.custsiteemail ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      maxLength={50}
                    />
                    {formErrors.custsiteemail && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.custsiteemail}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Notification Flag</label>
                    <select
                      value={customerFormData.notificationflag}
                      onChange={(e) => handleCustomerInputChange('notificationflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Y">Yes</option>
                      <option value="N">No</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Working Hours Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Working Hours & Shipment</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Working Hours Start</label>
                    <input
                      type="time"
                      value={customerFormData.workinghours_start}
                      onChange={(e) => handleCustomerInputChange('workinghours_start', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Working Hours End</label>
                    <input
                      type="time"
                      value={customerFormData.workinghours_end}
                      onChange={(e) => handleCustomerInputChange('workinghours_end', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Shipment Receive Pref Day</label>
                    <input
                      type="text"
                      value={customerFormData.shipmentrcvprefday}
                      onChange={(e) => handleCustomerInputChange('shipmentrcvprefday', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={20}
                    />
                  </div>
                </div>
              </div>

              {/* Order Quantity & Tolerance Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Order Quantity & Tolerance</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Order Qty</label>
                    <input
                      type="number"
                      value={customerFormData.minorderqty}
                      onChange={(e) => handleCustomerInputChange('minorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Max Order Qty</label>
                    <input
                      type="number"
                      value={customerFormData.maxorderqty}
                      onChange={(e) => handleCustomerInputChange('maxorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Qty Ship Tolerance</label>
                    <input
                      type="number"
                      value={customerFormData.qtyshiptolerance}
                      onChange={(e) => handleCustomerInputChange('qtyshiptolerance', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Overship Tolerance</label>
                    <input
                      type="number"
                      value={customerFormData.overshiptolerance}
                      onChange={(e) => handleCustomerInputChange('overshiptolerance', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Undership Tolerance</label>
                    <input
                      type="number"
                      value={customerFormData.undershiptolerance}
                      onChange={(e) => handleCustomerInputChange('undershiptolerance', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Days Early Ship Allowed</label>
                    <input
                      type="number"
                      value={customerFormData.daysearlyshipallowed}
                      onChange={(e) => handleCustomerInputChange('daysearlyshipallowed', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Days Later Ship Allowed</label>
                    <input
                      type="number"
                      value={customerFormData.dayslatershipallowed}
                      onChange={(e) => handleCustomerInputChange('dayslatershipallowed', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Flags Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Customer Flags</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">One Time Flag</label>
                    <select
                      value={customerFormData.onetimeflag}
                      onChange={(e) => handleCustomerInputChange('onetimeflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Small Business Flag</label>
                    <select
                      value={customerFormData.smallbusinessflag}
                      onChange={(e) => handleCustomerInputChange('smallbusinessflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Allow Undership Flag</label>
                    <select
                      value={customerFormData.allowundershipflag}
                      onChange={(e) => handleCustomerInputChange('allowundershipflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Hold Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Hold Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold Flag</label>
                    <select
                      value={customerFormData.holdflag}
                      onChange={(e) => handleCustomerInputChange('holdflag', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="N">No</option>
                      <option value="Y">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold Reason</label>
                    <input
                      type="text"
                      value={customerFormData.holdreason}
                      onChange={(e) => handleCustomerInputChange('holdreason', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      maxLength={240}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold By (User ID)</label>
                    <input
                      type="number"
                      value={customerFormData.holdby}
                      onChange={(e) => handleCustomerInputChange('holdby', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hold Date</label>
                    <input
                      type="date"
                      value={customerFormData.holddate}
                      onChange={(e) => handleCustomerInputChange('holddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dates Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Effective Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={customerFormData.startdate}
                      onChange={(e) => handleCustomerInputChange('startdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={customerFormData.enddate}
                      onChange={(e) => handleCustomerInputChange('enddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleCustomerCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleCustomerClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleCustomerSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New SupplierItem Creation Side Panel */}
      {showNewSupplierItemPanel && entity === MasterEntity.SupplierItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-2xl shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingSupplierItemId ? 'Edit Supplier Item' : 'Create New Supplier Item'}
              </h2>
              <button
                onClick={handleSupplierItemCancel}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-600" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Supplier Information Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Supplier Name <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={supplierItemFormData.suppliername}
                    onChange={(e) => handleSupplierSelect(e.target.value)}
                    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.suppliername ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                    }`}
                    required
                  >
                    <option value="">Select Supplier</option>
                    {supplierDropdownList.map((supplier) => (
                      <option key={supplier.supplierid} value={supplier.suppliername}>
                        {supplier.suppliername}
                      </option>
                    ))}
                  </select>
                  {formErrors.suppliername && (
                    <p className="mt-1 text-sm text-red-500">{formErrors.suppliername}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Supplier Site</label>
                  <input
                    type="text"
                    value={supplierItemFormData.suppliersite}
                    onChange={(e) => handleSupplierItemInputChange('suppliersite', e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                    maxLength={240}
                    readOnly
                  />
                </div>
              </div>

              {/* Item Information Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Item Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Item Code <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={supplierItemFormData.itemcode}
                      onChange={(e) => handleItemSelect(e.target.value)}
                      className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                        formErrors.itemcode ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
                      }`}
                      required
                    >
                      <option value="">Select Item</option>
                      {itemDropdownList.map((item) => (
                        <option key={item.itemid} value={item.itemcode}>
                          {item.itemcode} - {item.itemdesc || 'No Description'}
                        </option>
                      ))}
                    </select>
                    {formErrors.itemcode && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.itemcode}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Item Description</label>
                    <input
                      type="text"
                      value={supplierItemFormData.itemdesc}
                      onChange={(e) => handleSupplierItemInputChange('itemdesc', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                      maxLength={100}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Purchase UOM</label>
                    <input
                      type="text"
                      value={supplierItemFormData.puom}
                      onChange={(e) => handleSupplierItemInputChange('puom', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                      maxLength={5}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sales UOM</label>
                    <input
                      type="text"
                      value={supplierItemFormData.suom}
                      onChange={(e) => handleSupplierItemInputChange('suom', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                      maxLength={5}
                      readOnly
                    />
                    {formErrors.suom && (
                      <p className="mt-1 text-sm text-red-500">{formErrors.suom}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Item Type</label>
                    <input
                      type="text"
                      value={supplierItemFormData.itemtype}
                      onChange={(e) => handleSupplierItemInputChange('itemtype', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                      maxLength={20}
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                    <select
                      value={supplierItemFormData.status}
                      onChange={(e) => handleSupplierItemInputChange('status', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Lead Time & Order Quantity Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Lead Time & Order Quantity</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Manufacturing Lead Time (Days)</label>
                    <input
                      type="number"
                      value={supplierItemFormData.mfgleadtime}
                      onChange={(e) => handleSupplierItemInputChange('mfgleadtime', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Supply Lead Time (Days)</label>
                    <input
                      type="number"
                      value={supplierItemFormData.supplyleadtime}
                      onChange={(e) => handleSupplierItemInputChange('supplyleadtime', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Order Quantity</label>
                    <input
                      type="number"
                      value={supplierItemFormData.minorderqty}
                      onChange={(e) => handleSupplierItemInputChange('minorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Max Order Quantity</label>
                    <input
                      type="number"
                      value={supplierItemFormData.maxorderqty}
                      onChange={(e) => handleSupplierItemInputChange('maxorderqty', e.target.value === '' ? '' : parseInt(e.target.value))}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dates Section */}
              <div className="border-t pt-3">
                <h3 className="text-lg font-semibold text-slate-800 mb-3">Effective Dates</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={supplierItemFormData.startdate}
                      onChange={(e) => handleSupplierItemInputChange('startdate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={supplierItemFormData.enddate}
                      onChange={(e) => handleSupplierItemInputChange('enddate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 flex gap-3 justify-end">
              <button
                onClick={handleSupplierItemCancel}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSupplierItemClear}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Clear
              </button>
              <button
                onClick={handleSupplierItemSave}
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterDataView;
