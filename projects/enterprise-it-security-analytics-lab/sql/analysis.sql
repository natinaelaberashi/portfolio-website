-- Run after: python src/pipeline.py
SELECT COUNT(*) AS synthetic_identities FROM identities;
SELECT ROUND(100.0*SUM(mfa_enabled)/COUNT(*),1) AS active_mfa_coverage_pct FROM identities WHERE is_active=1;
SELECT user_id, role, finding FROM access_findings ORDER BY user_id, finding;
SELECT status, COUNT(*) AS tickets FROM tickets GROUP BY status ORDER BY tickets DESC;
SELECT category, COUNT(*) AS tickets FROM tickets GROUP BY category ORDER BY category;
SELECT priority, COUNT(*) AS unresolved FROM tickets WHERE status <> 'Resolved' GROUP BY priority;
