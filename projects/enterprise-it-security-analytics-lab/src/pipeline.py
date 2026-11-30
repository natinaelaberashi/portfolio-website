"""Deterministic, synthetic IAM and service-desk data pipeline. Python stdlib only."""
from __future__ import annotations
import csv
import pathlib
import sqlite3

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / 'data'
SQL = ROOT / 'sql'

USERS = [
    ('U101','Amina','Employee',1,1,0,0), ('U102','Daniel','Security Admin',1,1,0,0),
    ('U103','Marta','Employee',0,1,0,0), ('U104','Alex','Privileged Admin',0,1,0,0),
    ('U105','Sam','Auditor',1,1,0,1), ('U106','Lina','Employee',1,0,0,0),
    ('U107','Vendor Demo','Privileged Admin',1,1,1,0), ('U108','Chris','Employee',1,1,0,0),
    ('U109','Priya','Employee',1,1,0,0), ('U110','Noah','Employee',0,1,0,0),
    ('U111','Zoe','Security Admin',1,1,0,0), ('U112','Ibrahim','Auditor',1,1,0,0)
]
CATEGORIES = ['Login / MFA','Access request','Permission conflict','Application error','Network connectivity','Account lockout']
ISSUES = ['MFA sign-in failed','New starter requests group access','Incompatible role grants detected','Cloud app returns sign-in error','Office network cannot reach service','Account locked after repeated attempts']
ACTIONS = ['Validate enrolment and escalate','Check approvals and scope','Hold change; escalate to IAM','Collect reproduction details','Check connectivity; escalate','Verify identity; follow reset procedure']

def make_tickets():
    for i in range(36):
        c = i % 6
        yield (f'INC-{1001+i}', CATEGORIES[c], ISSUES[c],
               'High' if i % 9 == 0 else 'Medium' if i % 3 == 0 else 'Low',
               'Open' if i % 4 == 0 else 'In progress' if i % 5 == 0 else 'Resolved', ACTIONS[c])

def write_csv(filename, fields, records):
    DATA.mkdir(parents=True, exist_ok=True)
    with (DATA / filename).open('w', newline='', encoding='utf-8') as fp:
        writer = csv.writer(fp)
        writer.writerow(fields)
        writer.writerows(records)

def build():
    write_csv('identities.csv', ['user_id','user_name','role','mfa_enabled','is_active','is_vendor','role_conflict'], USERS)
    write_csv('tickets.csv', ['ticket_id','category','issue','priority','status','action'], make_tickets())
    db_path = DATA / 'lab.sqlite'
    if db_path.exists():
        db_path.unlink()
    conn = sqlite3.connect(db_path)
    try:
        conn.executescript((SQL / 'schema.sql').read_text(encoding='utf-8'))
        conn.executemany('INSERT INTO identities VALUES (?,?,?,?,?,?,?)', USERS)
        conn.executemany('INSERT INTO tickets VALUES (?,?,?,?,?,?)', list(make_tickets()))
        conn.commit()
        flags = conn.execute('SELECT COUNT(*) FROM access_findings').fetchone()[0]
        if flags != 3:
            raise AssertionError(f'Unexpected finding count: {flags}')
        out = conn.execute('SELECT role, finding FROM access_findings ORDER BY user_id, finding').fetchall()
        write_csv('access_findings.csv', ['role','finding'], out)
        print('Identity rows:', conn.execute('SELECT COUNT(*) FROM identities').fetchone()[0])
        print('Ticket rows:', conn.execute('SELECT COUNT(*) FROM tickets').fetchone()[0])
        print('Access review flags:', flags)
        print('MFA coverage (active users):', conn.execute('SELECT ROUND(100.0*SUM(mfa_enabled)/COUNT(*),1) FROM identities WHERE is_active=1').fetchone()[0], '%')
        print('Unresolved cases:', conn.execute("SELECT COUNT(*) FROM tickets WHERE status <> 'Resolved'").fetchone()[0])
    finally:
        conn.close()

if __name__ == '__main__':
    build()
