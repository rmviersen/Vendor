## Python Setup for Contract Validation

The validation scripts rely on Python 3 and PyYAML.

## Requirements

- Python 3.10+ recommended
- pip

## Install dependencies

Use the locked dependency file:

```bash
python3 -m pip install -r requirements.lock
```

## Run validation

```bash
make check
```

This runs:

- `scripts/validate_openapi_yaml.py`
- `scripts/validate_json_schemas.py`

## Updating lock file

If you intentionally update dependencies:

1. Update dependency versions explicitly.
2. Re-run your install.
3. Commit the updated `requirements.lock`.
