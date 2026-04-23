#!/usr/bin/env python3
"""Validate JSON schema files parse as valid JSON documents."""

from __future__ import annotations

import json
from pathlib import Path


def main() -> None:
    base = Path(__file__).resolve().parent.parent
    schema_dir = base / "packages" / "contracts" / "jsonschema"
    paths = sorted(schema_dir.rglob("*.json"))
    if not paths:
        raise SystemExit(f"No JSON files found under {schema_dir}")

    for path in paths:
        with path.open("r", encoding="utf-8") as f:
            json.load(f)

    print(f"JSON parse OK: {len(paths)} files")


if __name__ == "__main__":
    main()
