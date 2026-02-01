/*
Performance Recommendations
Recursive BOM Exploration: Use WITH RECURSIVE queries in PostgreSQL to explode the BOM across multiple levels.
Indexing: Ensure indices are created on item_id, supplier_id, and due_date columns, as these will be the most filtered fields in MRP calculations.
Audit Logs: For a world-class system, consider adding a triggers based audit table to track every change to inventory and master data.
JSONB: Used for permissions and shift_config to allow flexible scaling without schema migrations.
*/

CREATE TABLE planforge.users (
    userid UUID 	PRIMARY KEY DEFAULT gen_random_uuid(),
    username 		VARCHAR(50) UNIQUE NOT NULL,
	userfullname 	VARCHAR(100) UNIQUE NOT NULL,
	usertype 		VARCHAR(20), --Employee, Supplier, Customer
	supplier 		VARCHAR(100), --dropdown from supplier master
	customer 		VARCHAR(100), --dropdown from customer master
	employeeid 		VARCHAR(20),
    email 			VARCHAR(100) ,
    password_hash 	VARCHAR(20),
    status  		VARCHAR(10) DEFAULT 'Active',
	created_at 		TIMESTAMPTZ DEFAULT NOW(),
	createdby 		INTEGER,
    last_login 		TIMESTAMPTZ,
	startdate 		DATE,
	enddate 		DATE,
	passworddate 	DATE,
	Passwordlife 	INTEGER
);


--Identity & Access Management (A1, A2) --localhost:5432:*:postgres:jamesbond

CREATE TYPE user_status AS ENUM ('Active', 'Inactive', 'Suspended');

CREATE TABLE planforge.roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) UNIQUE NOT NULL,
    permissions JSONB DEFAULT '{}', -- Fine-grained access control
    created_at TIMESTAMPTZ DEFAULT NOW()
);


--Organizational Hierarchy (A3, A4, A5)
CREATE TABLE planforge.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    org_type VARCHAR(50), -- Corp, Division, Subsidiary
    parent_id UUID REFERENCES organizations(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE planforge.warehouses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    organization_id UUID REFERENCES organizations(id),
    location_address TEXT,
    manager_id UUID REFERENCES users(id),
    capacity_sqft DECIMAL(12,2),
    warehouse_type VARCHAR(50) -- Cold storage, Raw Material, Finished Goods
);

CREATE TABLE planforge.factories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    organization_id UUID REFERENCES organizations(id),
    monthly_capacity_hours INT DEFAULT 0,
    working_hours_per_day INT DEFAULT 8,
    shift_config JSONB DEFAULT '{"shifts": 1}' -- Configuration for planning
);


--Engineering & Manufacturing (A6, A7, A8, A9)
CREATE TYPE planforge.item_category AS ENUM ('Raw', 'Finished', 'Sub-Assembly', 'MRO');

CREATE TABLE planforge.items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    uom VARCHAR(10) NOT NULL, -- EA, KG, L, MT
    category item_category NOT NULL,
    safety_stock_level DECIMAL(12,2) DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE planforge.bill_of_materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_item_id UUID REFERENCES items(id),
    component_item_id UUID REFERENCES items(id),
    quantity_required DECIMAL(12,4) NOT NULL,
    scrap_factor DECIMAL(5,2) DEFAULT 0, -- % of expected loss
    effective_from DATE DEFAULT CURRENT_DATE,
    effective_to DATE,
    UNIQUE(parent_item_id, component_item_id)
);

CREATE TABLE planforge.production_resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    factory_id UUID REFERENCES factories(id),
    name VARCHAR(100) NOT NULL,
    resource_type VARCHAR(20), -- Machine, Labor, Tooling
    daily_capacity_mins INT NOT NULL
);

CREATE TABLE planforge.item_routings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id UUID REFERENCES items(id),
    operation_sequence INT NOT NULL,
    operation_name VARCHAR(100),
    resource_id UUID REFERENCES production_resources(id),
    setup_time_mins INT DEFAULT 0,
    cycle_time_mins INT NOT NULL -- Time per unit
);

CREATE TABLE planforge.batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    factory_id UUID REFERENCES factories(id),
    batch_code VARCHAR(50) UNIQUE NOT NULL,
    item_id UUID REFERENCES items(id),
    start_date DATE,
    end_date DATE,
    status VARCHAR(20) -- Planned, Running, QualityCheck, Closed
);

--Supply Chain & CRM (A10, A11, A13, A14)
CREATE TABLE planforge.suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    rating DECIMAL(3,2),
    is_preferred BOOLEAN DEFAULT FALSE
);

CREATE TABLE planforge.supplier_sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    supplier_id UUID REFERENCES suppliers(id),
    site_name VARCHAR(100),
    address TEXT,
    region VARCHAR(50)
);

CREATE TABLE planforge.supplier_item_relationships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    supplier_site_id UUID REFERENCES supplier_sites(id),
    item_id UUID REFERENCES items(id),
    lead_time_days INT NOT NULL,
    transit_time_days INT DEFAULT 0,
    allocation_percent INT DEFAULT 100, -- For multi-sourcing
    unit_cost DECIMAL(15,4)
);

CREATE TABLE planforge.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL
);

CREATE TABLE planforge.customer_sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    site_name VARCHAR(100),
    address TEXT
);

CREATE TABLE planforge.customer_product_relationships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_site_id UUID REFERENCES customer_sites(id),
    item_id UUID REFERENCES items(id),
    contract_price DECIMAL(15,4)
);


-- Inventory & Orders (A12, A15, B)
CREATE TABLE planforge.inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id UUID REFERENCES items(id),
    warehouse_id UUID REFERENCES warehouses(id),
    quantity DECIMAL(15,2) NOT NULL DEFAULT 0,
    last_audit_date TIMESTAMPTZ,
    UNIQUE(item_id, warehouse_id)
);

CREATE TABLE planforge.purchase_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    po_number VARCHAR(50) UNIQUE NOT NULL,
    supplier_site_id UUID REFERENCES supplier_sites(id),
    status VARCHAR(20), -- Draft, Approved, Sent, Partial, Closed
    total_amount DECIMAL(15,2),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE planforge.po_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    po_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
    item_id UUID REFERENCES items(id),
    quantity DECIMAL(15,2) NOT NULL,
    delivery_date DATE NOT NULL,
    received_quantity DECIMAL(15,2) DEFAULT 0
);

CREATE TABLE planforge.demands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_site_id UUID REFERENCES customer_sites(id),
    item_id UUID REFERENCES items(id),
    quantity DECIMAL(15,2) NOT NULL,
    due_date DATE NOT NULL,
    demand_type VARCHAR(20) DEFAULT 'Actual' -- Actual, Forecast
);

--Planning & System Health (Production, Alerts)
CREATE TABLE planforge.production_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id UUID REFERENCES items(id),
    factory_id UUID REFERENCES factories(id),
    quantity DECIMAL(15,2) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20), -- Suggested, Confirmed, InProgress, Completed
    priority VARCHAR(10) DEFAULT 'Medium'
);

CREATE TABLE planforge.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    type VARCHAR(30) NOT NULL, -- Stockout, OverduePO, Capacity
    severity VARCHAR(15) NOT NULL, -- Info, Warning, Critical
    title TEXT NOT NULL,
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

---FOREIGN KEY
CREATE TABLE child_table (
    id SERIAL PRIMARY KEY,
    parent_id INT,
    CONSTRAINT fk_parent_id FOREIGN KEY (parent_id) 
    REFERENCES parent_table(id)
);

ALTER TABLE child_table 
ADD CONSTRAINT fk_parent_id 
FOREIGN KEY (parent_id) REFERENCES parent_table(id);
