# Forma's commands, the same words as the other repositories' Makefiles. Each except install (npm ci) and clean runs
# the matching npm script of package.json, which stays the source.

.PHONY: install check test api-references check-api-references format clean

# Installs the exact dependencies of package-lock.json.
install:
	npm ci

# Type-checks the components, the examples and the scripts' readers.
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

# Formats every file with Prettier.
format:
	npm run format

# Removes the types that astro check writes.
clean:
	rm -rf .astro
