# Deployment Guide

This guide explains how to publish the @tw-calendar/calendar package to npm.

## Prerequisites

1. You must have an npm account
2. You must be logged in to npm: `npm login`
3. You must have write access to the package (if publishing updates)

## Pre-publish Checklist

Before publishing, make sure:

- [ ] All tests pass
- [ ] Library builds successfully: `pnpm --filter @tw-calendar/calendar build`
- [ ] Demo app works: `pnpm dev`
- [ ] Version number is updated in `packages/calendar/package.json`
- [ ] CHANGELOG is updated (if you have one)
- [ ] README is up to date
- [ ] All TypeScript types are exported correctly

## Publishing Steps

### 1. Update Version

Update the version in `packages/calendar/package.json`:

```json
{
  "version": "0.1.0"  // Update this
}
```

Or use npm version command:

```bash
cd packages/calendar
npm version patch  # 0.1.0 -> 0.1.1
npm version minor  # 0.1.0 -> 0.2.0
npm version major  # 0.1.0 -> 1.0.0
```

### 2. Build the Library

```bash
pnpm --filter @tw-calendar/calendar build
```

### 3. Test the Build

```bash
# Check what will be published
cd packages/calendar
npm pack --dry-run

# Or create a tarball to inspect
npm pack
tar -xzf tw-calendar-calendar-*.tgz
```

### 4. Publish to npm

```bash
cd packages/calendar

# For first time publish
npm publish --access public

# For updates
npm publish
```

### 5. Verify Publication

```bash
# Check on npm
npm view @tw-calendar/calendar

# Test installation
mkdir test-install
cd test-install
npm init -y
npm install @tw-calendar/calendar
```

## Publishing Beta/Alpha Versions

For pre-release versions:

```bash
# Update version
npm version prerelease --preid=beta  # 0.1.0 -> 0.1.1-beta.0

# Publish with tag
npm publish --tag beta

# Users can install with
npm install @tw-calendar/calendar@beta
```

## CI/CD Publishing (Recommended)

For automated publishing, create a GitHub Action:

```yaml
# .github/workflows/publish.yml
name: Publish to npm

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      
      - run: pnpm install
      
      - run: pnpm --filter @tw-calendar/calendar build
      
      - run: cd packages/calendar && npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

Then publish by creating a git tag:

```bash
git tag v0.1.0
git push origin v0.1.0
```

## Post-publish

After publishing:

1. Create a GitHub release with changelog
2. Update documentation site (if you have one)
3. Announce on social media/community
4. Monitor for issues

## Unpublishing

If you need to unpublish (within 72 hours):

```bash
npm unpublish @tw-calendar/calendar@0.1.0
```

⚠️ **Warning**: Unpublishing is permanent and discouraged. Consider deprecating instead:

```bash
npm deprecate @tw-calendar/calendar@0.1.0 "This version has bugs, use 0.1.1 instead"
```

## Package Scope

The package is currently scoped as `@tw-calendar/calendar`. To publish without a scope:

1. Update `package.json` name to just `tw-calendar`
2. Check name availability: `npm view tw-calendar`
3. Publish as normal

## Testing Before Publishing

Always test your package locally before publishing:

```bash
# In packages/calendar
npm pack

# In a test project
npm install /path/to/tw-calendar-calendar-0.1.0.tgz
```

## Troubleshooting

### "You do not have permission to publish"

- Ensure you're logged in: `npm whoami`
- Check package scope permissions
- Use `--access public` for scoped packages

### "Package name too similar to existing packages"

- Choose a different package name
- Or use a scope: `@your-org/package-name`

### Types not working after install

- Ensure `types` field is in package.json
- Check that `.d.ts` files are in the dist folder
- Verify `exports` field is correctly configured

## Version Strategy

Recommended versioning:

- **Patch** (0.1.X): Bug fixes, small changes
- **Minor** (0.X.0): New features, backward compatible
- **Major** (X.0.0): Breaking changes

Use semantic versioning: https://semver.org/
