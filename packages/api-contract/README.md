# API Contract Package

This package contains the OpenAPI contract for SupplyFlow API v1.

## File

- `openapi/openapi.v1.yaml` - OpenAPI 3.1 source of truth

## Usage

1. Generate server stubs and request validators from the OpenAPI spec.
2. Generate typed API clients for web and worker services.
3. Enforce contract tests in CI to prevent breaking API changes.

## Contract Rules

- Breaking changes require version bump (v2).
- New fields should be additive and optional by default.
- All write endpoints should support idempotency where practical.
