# Review instructions

`docs/PRODUCT.md` says what matters here and `docs/THREAT-MODEL.md` what we
protect and accept. `AGENTS.md` has the rules.

## What Important means here

Plain is copied into other people's apps, so a small bug ships many times.
Important is a finding that would:

- break an app that installs or updates a part: a missing `registryDependencies`
  entry or npm package, or an export, prop, token or file renamed or removed
  without a `breaking` note (not before the first release)
- lose or misreport what a user did: a failed save shown as saved, a callback
  whose error is dropped, state that isn't put back
- shut someone out: focus lost or invisible, a control the keyboard can't reach,
  text under 4.5 to 1
- break light, dark, compact or phone width
- cross a line in `docs/THREAT-MODEL.md`

Anything else is a Nit at most. Report at most five.

## Always check

- A new prop, default or behaviour is in the catalog, the guide in `lib/details/`
  and the change note, and all three say what the code does.
- A handler the caller passes runs first, and the component's own only if the
  event was not prevented.
- A slow, throwing or `{ error }` callback, a double click, and an unmount while
  it waits.
- A screen carries no name, logo, copy or paid font of another company, and
  nothing in the change names one as a reference.
- A change in `public/apps/owed/` is a build shipped from the Owed project, and
  the pull request says so. Its source isn't here, so flag any other change there.
- A test would fail without the fix.

## Do not report

- What CI checks: lint, types, `pnpm check:consistency`, page size, a missing
  change note.
- `public/r/` and `pnpm-lock.yaml`, unless they don't match their source.
- The version number. Only a release changes it.
- What `docs/THREAT-MODEL.md` says we accept.

## Evidence

Say how the bug happens: the steps, or the input and what comes out, with the file
and line. If you can't, leave it out.
