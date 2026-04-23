## Contracts Package

This package contains JSON Schemas for asynchronous jobs and domain events.

## Layout

- `jsonschema/jobs/*`: worker queue payload contracts.
- `jsonschema/events/*`: event bus payload contracts.

## Versioning

- Use semantic versioning in each schema `title` and envelope `version`.
- Additive changes are allowed in minor versions.
- Breaking changes require a new major version and migration plan.

## Validation Strategy

- Producers MUST validate payloads before publishing.
- Consumers SHOULD reject invalid payloads and write to dead-letter queue.
