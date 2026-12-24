# What Plain is for

Read this when a task leaves you a choice. `DESIGN.md` says how Plain looks,
`AGENTS.md` how the repo works, and [THREAT-MODEL.md](THREAT-MODEL.md) what we
protect.

## Who uses it

- **A developer building a web app** with React, Tailwind and shadcn. They
  install a part, own the file and change it.
- **Someone building their own product alone.** They want the sign up, the
  billing and the settings to exist already, so they can work on their idea. Pro
  is for them.
- **A coding agent working for that developer.** It finds parts through the MCP
  server, `/llms.txt` and the `.md` pages, and copies what it reads.

## What matters, in this order

1. **It works in someone else's app.** One install brings everything a part
   needs, and an update doesn't break code that uses it.
2. **Everyone can use it.** Keyboard, focus, contrast, reduced motion, light,
   dark and both densities are part of a component, not extras.
3. **It looks finished.** The defaults are good enough to ship unchanged.
4. **It is honest.** Real apps, real numbers. Nothing made up.
5. **There is more of it.** A new part comes after the first four hold for the
   parts we have.

When two of these pull apart, the higher one wins.

## What we decided

- The components, blocks and screens in this repository are free and MIT. Pro is
  a whole AI assistant app and sets of screens, in a private repository. It is
  paid once or yearly. The prices are in `lib/pricing.ts`, and it has no licence or
  date yet.
- The site shows the product first, then its parts. People look for a finished
  thing, or for one piece by what it does.
- The kit is white and black with one blue accent. An app changes it through
  `--brand`. The main button stays ink.
- The site has no accounts, no database and no user content.
- Fewer dependencies beat a shorter file. Each package we add lands in someone
  else's app.
- `main` can wait. What is on `production` is what people install from.

## When you are not sure

If it can be undone in a pull request, choose, and say what you chose. Ask CJ
first about a price, a licence, a release, a new kind of thing to offer, or
removing something people may already have installed.
