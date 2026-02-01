Insert into planforge.users
(
 username,
	userfullname,
	usertype,
	supplier,
	customer,
	employeeid,
    email,
    password_hash,
    status,
	created_at,
	createdby,
    last_login,
	startdate,
	enddate,
	passworddate,
	Passwordlife)
values
(
'planner', -- username,
'Kaushik Prajapati',	--userfullname,
'Employee',--	usertype,
null,--	supplier,
null, --	customer,
1422,--	employeeid,
'kaushik.g.prajapati@gmail.com',--    email,
'welcome123',--    password_hash,
 'Active',--   status,
NOW(), --	created_at,
1,--	createdby,
NOW(),--   last_login,
NOW(),--	startdate,
null,--	enddate,
NOW(),--	passworddate,
90--	Passwordlife
);
