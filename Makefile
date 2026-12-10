# Forma's commands, the same words as the other repositories' Makefiles. Each except install (npm ci) and clean runs
# the matching npm script of package.json, which stays the source.

.PHONY: install check test api-references check-api-references examples brand format clean

# Installs the exact dependencies of package-lock.json.
install:
	npm ci

# Checks the markers of the documentation's pages (scripts/page-markers.ts), then type-checks the components, the
# examples and the scripts' readers.
check:
	npm run check

# Runs the tests, each a .test.ts beside the file it tests, in src/ and scripts/.
test:
	npm test

# Writes the Components and Styles API Reference, docs/api-references/components/ and styles/, from the components' and
# the stylesheets' own source (scripts/api-references.ts). Run it after changing a component's properties, a token or
# a class.
api-references:
	npm run api-references

# Fails when a page of docs/api-references differs from what make api-references writes from the source today, or is
# missing or no longer written. It writes the pages into a temporary folder, so docs/ is never changed. The release
# workflow runs it before it publishes.
check-api-references:
	npm run check-api-references

# Builds the example pages the Help site shows on the documentation pages into dist/examples/ (scripts/examples-build.ts).
# Help builds its own for its local pages; the release workflow packs them into the docs bundle.
examples:
	npm run examples

# Builds the brand files the website's Brand page offers into build/brand/, with their zip (scripts/brand.ts), to look
# at them before a release. Only the release workflow uploads them.
brand:
	npm run brand

# Formats every file with Prettier.
format:
	npm run format

# Removes the types that astro check writes, the built example pages and the built brand files.
clean:
	rm -rf .astro dist build
