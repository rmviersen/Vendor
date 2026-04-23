# Implementation Package Guide

This guide explains how to apply the starter artifacts in this repository to
build the first runnable version of the SupplyFlow platform.

## 1. Database Bootstrapping

Run the SQL DDL file:

- `packages/db/sql/001_init.sql`

Recommended sequence:

1. Create a fresh PostgreSQL database.
2. Execute the SQL file in a privileged migration context.
3. Create your application DB user with least-privilege grants.
4. Wire migration tooling (Flyway, Liquibase, Alembic, Prisma migrations, etc.)
   so the file becomes your baseline migration.

## 2. API Contract-First Development

The OpenAPI file is:

- `packages/api-contract/openapi/openapi.v1.yaml`

Suggested implementation flow:

1. Generate server stubs or request/response types from OpenAPI.
2. Implement endpoints in this order:
   - Auth and org basics
   - POS/vendor integration wiring
   - Inventory read models
   - Reorder compute/recommendation
   - Purchase order lifecycle
3. Add contract tests that validate handler responses against the schema.

## 3. Queue and Event Contracts

Use JSON Schemas in:

- `packages/contracts/jsonschema/jobs`
- `packages/contracts/jsonschema/events`

Recommended queue naming:

- `jobs.pos-sales-sync.v1`
- `jobs.reorder-recompute.v1`
- `jobs.vendor-po-dispatch.v1`

Recommended event bus topics:

- `events.purchase-order-submitted.v1`
- `events.inventory-low-stock-detected.v1`

## 4. Runtime Conventions

- Treat all timestamps as RFC3339 UTC.
- Generate idempotency keys for every outbound PO submit operation.
- Persist raw external payloads in object storage with references in your DB.
- Use dead-letter queues after max retries for integration jobs.
- Standardize payload field naming to `snake_case` across OpenAPI and JSON schema contracts.
- Require `vendor_item_id` on purchase order line items (mapped vendor catalog item is mandatory).

## 5. MVP Hardening Checklist

- Add row-level tenant scoping middleware.
- Add RBAC checks on every write endpoint.
- Add audit-log writes for inventory adjustments and PO actions.
- Add synthetic monitoring for sync jobs.
- Add data quality checks for unmapped POS menu items.

## 6. Python Dependency Setup

The repository uses Python for contract validation scripts.

- Lock file: `requirements.lock`
- Setup instructions: `docs/python-setup.md`

## 7. Next.js Web App Bootstrap

A starter Next.js App Router frontend is scaffolded in:

- `apps/web`

Important files:

- `apps/web/.env.example` for required Supabase and service environment variables
- `apps/web/lib/env.ts` for server-side environment validation
- `apps/web/lib/supabase/server.ts` and `apps/web/lib/supabase/client.ts` helper clients
- `apps/web/app/api/health/route.ts` for setup verification

Vercel setup walkthrough:

- `docs/vercel-deploy.md`
