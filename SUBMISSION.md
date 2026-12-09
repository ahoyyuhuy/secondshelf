# SecondShelf — Gnome Tavern Hackathon submission draft

**One-liner:** A surplus-food rescue board as a Gno.land realm — stalls post
food that would be thrown away, neighbours claim it before it expires, and
the chain keeps the one-claimer rule honest.

**Problem.** Small food stalls end the day with unsold portions. The food is
fine for a few more hours, but there is no trusted, public way to say "this
is available, first come first served" — chat groups race, double-claim, and
send people to pickups that are already gone or already expired.

**What we built.** A single stateful realm (`secondshelf`) with a gnoweb
`Render()` board:

- `PostItem(name, quantity, area, hoursValid)` — list surplus with a 1–72 h
  rescue window.
- `ClaimItem(id)` — exactly one claimer; the poster cannot claim their own
  listing; expired listings reject claims.
- `ReleaseClaim`, `ConfirmPickup` (poster-confirmed handover, rescued
  counter), `CancelItem`.
- `GetItem` / `Stats` getters and a Markdown board (`""` newest first,
  `item/<id>` detail).
- Direct-wallet-call enforcement (`IsUserCall`) and markdown sanitisation of
  user text. No coins are custodied or moved.

**Why Gno.land.** The board *is* the app: state, rules, and UI live in one
realm and render on gnoweb with no separate frontend or server to run. That
fits a neighbourhood tool that must stay up for free.

**Network.** Onyx testnet (`onyx-1`), package
`gno.land/r/g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk/secondshelf`.

**Tests.** `gno test -v .` — 3 tests: post→claim→collect flow,
release/cancel flow, render.

**Honest limits.** Pickup itself is off-chain trust between poster and
claimer; the realm records claims and confirmations, it cannot verify the
food. Areas are free text, not geolocation. Testnet only.
