-- Educational synthetic identity and incident schema (SQLite)
CREATE TABLE identities (
 user_id TEXT PRIMARY KEY,
 user_name TEXT NOT NULL,
 role TEXT NOT NULL,
 mfa_enabled INTEGER NOT NULL CHECK(mfa_enabled IN (0,1)),
 is_active INTEGER NOT NULL CHECK(is_active IN (0,1)),
 is_vendor INTEGER NOT NULL CHECK(is_vendor IN (0,1)),
 role_conflict INTEGER NOT NULL CHECK(role_conflict IN (0,1))
);
CREATE TABLE tickets (
 ticket_id TEXT PRIMARY KEY,
 category TEXT NOT NULL,
 issue TEXT NOT NULL,
 priority TEXT NOT NULL CHECK(priority IN ('High','Medium','Low')),
 status TEXT NOT NULL CHECK(status IN ('Open','In progress','Resolved')),
 action TEXT NOT NULL
);
CREATE VIEW access_findings AS
 SELECT user_id, role, 'Privileged role missing MFA' AS finding FROM identities
 WHERE is_active=1 AND role LIKE '%Admin%' AND mfa_enabled=0
 UNION ALL
 SELECT user_id, role, 'Vendor privileged role: review' FROM identities
 WHERE is_active=1 AND is_vendor=1 AND role LIKE '%Admin%'
 UNION ALL
 SELECT user_id, role, 'Potential role conflict' FROM identities
 WHERE role_conflict=1;
