# Enterprise IT Security & Analytics Lab

**Live static dashboard:** https://natinaelaberashi.github.io/portfolio-website/projects/enterprise-it-security-analytics-lab/

This educational portfolio lab connects foundational **Identity & Access Management (IAM)** concepts with **service desk incident analytics**. It supports study for both identity/security and analytics trainee positions.

## Implemented and locally tested

- **Interactive browser dashboard:** 12 simulated users, 36 service desk cases, privileged-access findings, active-user MFA coverage, KPI cards, incident filters and CSV export.
- **Python data engineering:** deterministic synthetic data generator, CSV exports, SQLite loading, validation and summary metrics (Python 3 standard library only).
- **SQLite schema and SQL analysis:** tables, constraints, a risk-review view, and queries for role security, case priority, status and MFA coverage.
- **Automated tests:** 7 Python `unittest` tests passed locally, covering record counts, data consistency, MFA calculation, risk flags and integrity constraints.
- **Power BI-ready artifacts:** exported CSVs, a recommended model/report layout, and example DAX measures. **No native PBIX report has been built or tested.**
- **GitHub Actions workflow:** checks in `.github/workflows/test-enterprise-lab.yml`, intended to rerun Python tests on changes. Actual hosted-run status should be inspected separately.

## Run locally

Requires Python 3.10+ and a browser. No third-party Python packages or accounts are needed.

```bash
cd projects/enterprise-it-security-analytics-lab
python src/pipeline.py
python -m unittest discover -s tests -v
```

Open `index.html` in a browser to explore the dashboard. Data is saved as CSV and to a local `data/lab.sqlite` database. Run the SQL queries in `sql/analysis.sql` against that generated SQLite database.

## Files

- `index.html` – browser dashboard
- `src/pipeline.py` – synthetic data creation, CSV exports and SQLite preparation
- `sql/schema.sql`, `sql/analysis.sql` – data definitions, validation and reporting queries
- `tests/test_pipeline.py` – seven repeatable tests
- `data/identities.csv`, `data/tickets.csv`, `data/access_findings.csv` – published synthetic example exports
- `powerbi/README.md`, `powerbi/measures.dax` – Power BI build guide and unexecuted example measures

## Expected results

| Check | Expected synthetic result |
|---|---:|
| Identity records | 12 |
| Active identity records | 11 |
| Active-user MFA coverage | 72.7% |
| Review findings | 3 |
| Service desk tickets | 36 |
| Open or in-progress tickets | 15 |
| Unit tests | 7 passed locally |

## Scope and security

**Every record is fictional.** This project does not use actual customer records, live Microsoft Entra ID, Active Directory, privileged credentials, real access changes or production telemetry. The browser dashboard uses JavaScript, not Power BI. Microsoft Entra ID tenant-based exercises and a verified native Power BI report require separately available Microsoft tools/accounts.

The project demonstrates **foundational concepts and practical analytics programming**, not professional IAM administration experience.

## Future extensions

- Configure a genuinely isolated Entra ID practice tenant (if available) and document approved access reviews without real personal data.
- Build and verify a native Power BI Desktop report from the included CSVs and DAX.
- Expand SQL unit checks and pipeline reporting.
