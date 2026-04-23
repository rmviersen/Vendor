# Database Package

This package contains the baseline PostgreSQL schema for SupplyFlow.

## Contents

- `sql/001_init.sql`: Initial schema with:
  - multi-tenant and location structures
  - integrations and sync runs
  - catalog, recipes, and inventory ledger
  - reorder rules, purchase orders, and goods receipts
  - notifications and audit logging

## Migration Guidance

1. Execute `001_init.sql` in a new database.
2. Manage future changes in additive migration files (`002_*.sql`, `003_*.sql`).
3. Avoid destructive changes in-place. Use backfill + phased cutover migrations.

## Operational Notes

- `inventory_transactions` is modeled as an append-only ledger.
- Daily snapshots support performant reporting and inventory calculations.
- Indexes are included for common filters by tenant, location, item, and timestamps.
