# Security policy

## Supported versions

Fixes go into the latest minor release (currently 0.8.x). Before 1.0, older minor versions don't get patches; upgrade to the latest.

## Reporting a vulnerability

Please don't open a public issue. Report it privately through [GitHub's security advisories](https://github.com/Chaitanya-NK/kinetic-ui/security/advisories/new).

Include what's affected (a component, the CLI, the MCP server, the starter or the docs site), how to reproduce it, and the impact you see. You'll get a reply within a week. Once it's fixed and released, we'll credit you in the advisory unless you'd rather not be named.

## Scope

Kinetic UI ships React components and developer tools. The most relevant problems are cross-site scripting through component props (for example Markdown, code or rich text rendering), the CLI or `npm create @kineticui/app` writing files outside the target folder or running unexpected commands, and the registry or MCP server serving content that isn't ours.
