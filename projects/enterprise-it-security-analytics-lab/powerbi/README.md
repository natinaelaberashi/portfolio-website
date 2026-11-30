# Power BI report specification — reproducible, not yet published as PBIX

This lab includes **Power BI-ready CSVs and DAX definitions**, not a fabricated `.pbix` file. Power BI Desktop or an authorized Power BI workspace is required to build and validate the native report.

## Data ingestion
1. Run `python src/pipeline.py` from the project root.
2. In Power BI Desktop, choose **Get data → Text/CSV** and load `data/identities.csv` and `data/tickets.csv`.
3. Set `mfa_enabled`, `is_active`, `is_vendor`, and `role_conflict` to whole numbers; keep names, IDs, issue and status fields as text.
4. No relationship is required: identity and ticket records are separate synthetic business entities.
5. Create the measures listed in `measures.dax` in their respective tables.
6. Build cards for Total Identities, Active MFA Coverage %, Access Review Findings and Unresolved Tickets. Add category and priority bar charts, plus a ticket detail table with slicers for status and priority.
7. Cross-check totals against `python src/pipeline.py` and the SQLite queries in `sql/analysis.sql`.

## Caveat
DAX measures are supplied for manual use and have not been executed inside Power BI Desktop. Do not describe this as a completed native Power BI deployment until it has been built and checked there.
