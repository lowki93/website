BUN ?= bun

.DEFAULT_GOAL := help

.PHONY: help install dev build test typecheck verify

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  %-12s %s\n", $$1, $$2}'

install: ## Install dependencies (frozen lockfile)
	$(BUN) install --frozen-lockfile

dev: ## Build, then serve dist/ at http://localhost:4173 and rebuild on change
	$(BUN) run dev

build: ## Build the site into dist/
	$(BUN) run build

test: ## Run all tests
	$(BUN) run test

typecheck: ## Typecheck site/ and scripts/
	$(BUN) run typecheck

verify: ## Full gate (frozen install, typecheck, test, skills check, build)
	$(BUN) install --frozen-lockfile
	$(BUN) run verify
