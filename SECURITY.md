# Security policy

## Supported versions

Plain ships from `main`. Only the latest `main`, and the site and MCP server
deployed from it at https://plain.cjjutba.dev, get security fixes. If you
installed components through the registry, update them by running the
install again.

## Reporting a problem

Please don't open a public issue for a security problem. Report it privately
in one of these ways:

- GitHub private vulnerability reporting: open the
  [Security tab](https://github.com/cjjutba/plain/security) and choose
  "Report a vulnerability".
- Email hello@cjjutba.com.

Say what is affected, how to reproduce it and what an attacker could do with
it. We will reply as soon as we can, keep you posted while we fix it and
credit you when the fix ships, unless you would rather not be named.

## Scope

In scope:

- The code in this repo: the components, blocks, screens and icons that ship
  through the registry, and the registry files in `public/r/`.
- The site at https://plain.cjjutba.dev.
- The MCP server at https://plain.cjjutba.dev/mcp, as well as `/llms.txt`
  and the markdown pages.

Out of scope:

- Problems in third party packages Plain depends on. Report those upstream.
- Denial of service through traffic volume, and reports from automated
  scanners with no working proof.
