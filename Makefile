# The design system's commands, the same words as the other repositories' Makefiles. Each except install (npm ci) and
# clean runs the matching npm script of package.json, which stays the source.

.PHONY: install dev check test build format clean

# Installs the exact dependencies of package-lock.json.
install:
	npm ci

# Starts the dev server of the design website, which reloads on every change.
dev:
	npm run dev

# Type-checks the components and the design website.
check:
	npm run check

# Runs the tests, each a .test.ts beside the file it tests.
test:
	npm test

# Builds the design website into dist/, which compiles every component its pages show.
build:
	npm run build

# Formats every file with Prettier.
format:
	npm run format

# Removes what the build and the dev server write.
clean:
	rm -rf dist .astro
