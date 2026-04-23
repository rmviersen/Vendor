.PHONY: help tree check-openapi check-jsonschema check

help:
	@echo "Targets:"
	@echo "  make tree            - Show implementation package files"
	@echo "  make check-openapi   - Validate OpenAPI YAML parses"
	@echo "  make check-jsonschema- Validate JSON Schemas parse"
	@echo "  make check           - Run all checks"

tree:
	@rg --files docs packages

check-openapi:
	@python3 scripts/validate_openapi_yaml.py

check-jsonschema:
	@python3 scripts/validate_json_schemas.py

check: check-openapi check-jsonschema
