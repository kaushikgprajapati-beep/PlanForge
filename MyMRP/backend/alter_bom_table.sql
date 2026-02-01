-- SQL script to alter BOM table to support larger decimal values
-- Run this script in your PostgreSQL database to fix the DECIMAL(5,5) constraint issue

-- Alter the prod_quantity column to allow values >= 1
ALTER TABLE planforge.bom 
ALTER COLUMN prod_quantity TYPE NUMERIC(18,5);

-- Alter the quantity_per column to allow values >= 1
ALTER TABLE planforge.bom 
ALTER COLUMN quantity_per TYPE NUMERIC(18,5);

-- Alter the scrap_factor column (this one can stay as DECIMAL(5,5) if you want, 
-- but changing to NUMERIC(18,5) for consistency)
ALTER TABLE planforge.bom 
ALTER COLUMN scrap_factor TYPE NUMERIC(18,5);
