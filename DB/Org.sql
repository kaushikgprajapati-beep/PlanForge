
CREATE TABLE planforge.org (
OrgID UUID 	PRIMARY KEY DEFAULT gen_random_uuid(),
OrgCode	VARCHAR(50),
OrgName	VARCHAR(100),
OrgDescription	VARCHAR(100),
Address	VARCHAR(100),
City	VARCHAR(100),
State	VARCHAR(100),
Country	VARCHAR(100),
Located	VARCHAR(30) DEFAULT 'Internal',
Type	VARCHAR(30) DEFAULT 'FG Store',
Lat	INTEGER,
Long	INTEGER,
InvUOM	VARCHAR(10),
OrgMngr	VARCHAR(100),
OrgMngrPhone	VARCHAR(100),
OrgMngrEmail	VARCHAR(100),
WorkCalendar	VARCHAR(100),
WorkHourPerDay	INTEGER,
status	VARCHAR(10) DEFAULT 'Active',
created_at 	TIMESTAMPTZ DEFAULT NOW(),
createdby 	INTEGER,
last_login	TIMESTAMPTZ,
startdate 	DATE,
enddate 	DATE,
WhsCapacityMin_sqft	INTEGER,
WhsCapacityMax_sqft	INTEGER,
WhsCapacityAlert	INTEGER,
WhsCleanCycle	VARCHAR(3) DEFAULT 'Yes',
WhsCleanCycleDays	INTEGER,
ProdMaintCycle	VARCHAR(3) DEFAULT 'No',
ProdCapacityFreqDays	INTEGER,
ProdCapacityMin_MT	INTEGER,
ProdCapacityMax_MT	INTEGER,
ProdCapacityAlert	INTEGER,
ThirdParty	VARCHAR(3) DEFAULT 'No',
TPName	VARCHAR(50)
);

CREATE TABLE planforge.org (
LocCode	VARCHAR(50)
LocName	VARCHAR(100)
LocCapacityMin_sqft	INTEGER,
LocCapacityMax_sqft	INTEGER,
LocCapacityAlert	INTEGER,
LocCleanCycle	Y/N
LocCleanCycleDays	INTEGER,
OrgID UUID INTEGER, CONSTRAINT fk_parent_id FOREIGN KEY (parent_id) REFERENCES parent_table(id)
);

