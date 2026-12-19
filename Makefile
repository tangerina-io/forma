# Forma's commands, the same words as the other repositories' Makefiles. Each except install and clean runs
# the matching script of package.json, which stays the source.

.PHONY: install check test api-references check-api-references examples brand format clean

# Installs the exact dependencies of pnpm-lock.yaml.
install:
	pnpm install --frozen-lockfile

# Checks the markers of the documentation's pages (scripts/page-markers.ts), then type-checks the components, the
# examples and the scripts' readers.
check:
	pnpm run check

# Runs the tests, each a .test.ts beside the file it tests, in src/ and scripts/.
test:
	pnpm test

# Writes the Components and Styles API Reference, docs/api-references/components/ and styles/, from the components' and
# the stylesheets' own source (scripts/api-references.ts). Run it after changing a component's properties, a token or
# a class.
api-references:
	pnpm run api-references

# Fails when a page of docs/api-references differs from what make api-references writes from the source today, or is
# missing or no longer written. It writes the pages into a temporary folder, so docs/ is never changed. The release
# workflow runs it before it publishes.
check-api-references:
	pnpm run check-api-references

# Builds the example pages the Help site shows on the documentation pages into dist/examples/ (scripts/examples-build.ts).
# Help builds its own for its local pages; the release workflow packs them into the docs bundle.
examples:
	pnpm run examples

# Builds the brand files the website's Brand page offers into build/brand/, with their zip (scripts/brand.ts), to look
# at them before a release. Only the release workflow uploads them.
brand:
	pnpm run brand

# Formats every file with Prettier.
format:
	pnpm run format

# Removes the types that astro check writes, the built example pages and the built brand files.
clean:
	rm -rf .astro dist build
