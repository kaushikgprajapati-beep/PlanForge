Create table planforge.supplieritem (
supplieritemid UUID	PRIMARY KEY DEFAULT gen_random_uuid(),
suppliername VARCHAR(240),
suppliersite VARCHAR(240),
itemcode VARCHAR(50),
itemdesc VARCHAR(100),
puom VARCHAR(5),
suom VARCHAR(5),
itemtype VARCHAR(20),
mfgleadtime	INTEGER,
supplyleadtime INTEGER,
minorderqty	INTEGER,
maxorderqty	INTEGER,
status	VARCHAR(10) DEFAULT 'Active',
created_at TIMESTAMPTZ DEFAULT NOW(),
createdby INTEGER,
last_login TIMESTAMPTZ,
startdate DATE,
enddate DATE
)

