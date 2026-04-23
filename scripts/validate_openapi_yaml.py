#!/usr/bin/env python3
"""Validate that OpenAPI YAML is parseable."""

from pathlib import Path
import sys

import yaml


def main() -> int:
    path = Path("packages/api-contract/openapi/openapi.v1.yaml")
    if not path.exists():
        print(f"ERROR: missing file: {path}")
        return 1
    with path.open("r", encoding="utf-8") as f:
        yaml.safe_load(f)
    print(f"OK: parsed {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
