Create table planforge.bom (
bom_id UUID	PRIMARY KEY DEFAULT gen_random_uuid(),
product_code	VARCHAR(50),
product_desc	VARCHAR(100),
bom_version	VARCHAR(20),
bom_status	VARCHAR(20) DEFAULT 'Active',
bom_class	VARCHAR(20) DEFAULT 'Product',
startdate 	DATE,
enddate 	DATE,
prod_quantity	DECIMAL(5,5), 
base_uom	VARCHAR(5),
bom_type	VARCHAR(50) DEFAULT 'Manufacturing',
operation	VARCHAR(50),
line_no	INTEGER,
itemcode	VARCHAR(50),
itemdesc	VARCHAR(100),
quantity_per DECIMAL(5,5),
component_uom	VARCHAR(5),
scrap_factor	DECIMAL(5,5),
itemtype	VARCHAR(5) DEFAULT 'Input',
supply_type	VARCHAR(20) DEFAULT 'Purchased',
lnstartdate 	DATE,
lnenddate 	DATE,
created_at 	TIMESTAMPTZ DEFAULT NOW(),
createdby 	INTEGER,
last_login	TIMESTAMPTZ
);	


ALTER TABLE planforge.bom ADD CONSTRAINT fk_prod_code FOREIGN KEY (product_code) REFERENCES planforge.item(itemcode);

ALTER TABLE planforge.bom ADD CONSTRAINT fk_item_code FOREIGN KEY (itemcode) REFERENCES planforge.item(itemcode);


