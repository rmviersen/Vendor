# SupplyFlow Monorepo Starter (Implementation Package)

This repository contains a production-oriented starter package for a restaurant
inventory and automated reordering platform.

The package includes:

- PostgreSQL DDL for core domain entities and constraints
- OpenAPI 3.1 API contract for v1 endpoints
- Async queue/job contracts and event payload schemas
- Monorepo starter layout and implementation guidance
- Python validator dependency lock and setup instructions

## Repository Layout

```text
.
├── docs/
│   └── implementation-package.md
│   └── python-setup.md
├── packages/
│   ├── api-contract/
│   │   ├── README.md
│   │   └── openapi/
│   │       └── openapi.v1.yaml
│   ├── contracts/
│   │   ├── README.md
│   │   └── jsonschema/
│   │       ├── events/
│   │       │   ├── domain-event-envelope.json
│   │       │   ├── inventory-low-stock-detected.json
│   │       │   └── purchase-order-submitted.json
│   │       └── jobs/
│   │           ├── pos-sales-sync-job.json
│   │           ├── reorder-recompute-job.json
│   │           └── vendor-po-dispatch-job.json
│   └── db/
│       ├── README.md
│       └── sql/
│           └── 001_init.sql
└── README.md
```

## How to Use

1. Start with `packages/db/sql/001_init.sql` to bootstrap your database.
2. Implement API handlers from `packages/api-contract/openapi/openapi.v1.yaml`.
3. Enforce producer/consumer compatibility using schemas under
   `packages/contracts/jsonschema`.
4. Follow execution guidance in `docs/implementation-package.md`.
5. Install validator dependencies from `requirements.lock` as described in
   `docs/python-setup.md`.

## Notes

- The artifacts are intentionally implementation-ready but framework-agnostic.
- You can pair this package with a Next.js frontend and a FastAPI/NestJS backend.
- Contract payload field names are standardized on `snake_case`.
