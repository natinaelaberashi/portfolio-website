"""Run: python -m unittest discover -s tests -v"""
import csv
import pathlib
import sqlite3
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'src'))
from pipeline import USERS, make_tickets, build

class LabPipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        build()
        cls.connection = sqlite3.connect(ROOT / 'data' / 'lab.sqlite')

    @classmethod
    def tearDownClass(cls):
        cls.connection.close()

    def test_synthetic_user_count(self):
        self.assertEqual(len(USERS), 12)
        self.assertEqual(self.connection.execute('SELECT COUNT(*) FROM identities').fetchone()[0], 12)

    def test_ticket_count_and_unique_ids(self):
        tickets = list(make_tickets())
        self.assertEqual(len(tickets), 36)
        self.assertEqual(len({t[0] for t in tickets}), 36)

    def test_privileged_mfa_and_vendor_flags(self):
        findings = self.connection.execute('SELECT finding FROM access_findings').fetchall()
        self.assertEqual(len(findings), 3)
        self.assertEqual(len([v for v in findings if 'MFA' in v[0]]), 1)

    def test_active_mfa_denominator(self):
        self.assertEqual(self.connection.execute('SELECT COUNT(*) FROM identities WHERE is_active=1').fetchone()[0], 11)
        self.assertEqual(self.connection.execute('SELECT SUM(mfa_enabled) FROM identities WHERE is_active=1').fetchone()[0], 8)

    def test_unresolved_count(self):
        count = self.connection.execute("SELECT COUNT(*) FROM tickets WHERE status <> 'Resolved'").fetchone()[0]
        self.assertEqual(count, sum(t[4]!='Resolved' for t in make_tickets()))

    def test_csv_rows_match_database(self):
        for name, table in [('identities.csv','identities'), ('tickets.csv','tickets')]:
            with (ROOT / 'data' / name).open(newline='',encoding='utf-8') as f:
                rows = list(csv.DictReader(f))
            self.assertEqual(len(rows), self.connection.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0])

    def test_constraints_reject_invalid_mfa(self):
        with self.assertRaises(sqlite3.IntegrityError):
            with self.connection:
                self.connection.execute('INSERT INTO identities VALUES (?,?,?,?,?,?,?)', ('BAD','Bad','Employee',2,1,0,0))

if __name__ == '__main__':
    unittest.main()
