# SecondShelf — surplus food rescue board

Built for the **Gnome Tavern Hackathon** (DoraHacks × Gno.land). Target
network: Gno.land testnet **Onyx** (`onyx-1`).

Every evening, food stalls and bakeries throw away food that is still good.
SecondShelf is the coordination ledger for rescuing it: a stall posts surplus
food with a pickup area and an expiry window, a neighbour claims it (exactly
one claimer, enforced on-chain), picks it up, and the poster confirms the
handover. Expired listings can no longer be claimed, so nobody is sent after
food that is already past its window. No coins move through the realm.

## Realm

- Package: `gno.land/r/g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk/secondshelf`
- gnoweb (live on Onyx testnet): https://latest.testnets.gno.land/r/g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk/secondshelf

| Function | Who | What |
| --- | --- | --- |
| `PostItem(name, quantity, area, hoursValid)` | any wallet | List surplus food; window 1–72 h; returns listing id |
| `ClaimItem(id)` | any wallet except poster | Reserve it; first claim wins, later claims panic |
| `ReleaseClaim(id)` | claimer | Give the listing back |
| `ConfirmPickup(id)` | poster | Mark collected; increments the rescued counter |
| `CancelItem(id)` | poster | Withdraw an open/claimed listing |
| `GetItem(id)` / `Stats()` | anyone | Machine-readable state |
| `Render(path)` | gnoweb | `""` board newest-first, `item/<id>` one listing |

Write functions require a direct wallet call (`IsUserCall`), so nobody can
post or claim on someone else's behalf through a relay realm. User text is
sanitised before it reaches the Markdown render.

## Run the tests

Toolchain Gno v1.8.1 (https://docs.gno.land/builders/quickstart/). If the
precompiled binaries cannot find their stdlibs, point `GNOROOT` at a matching
v1.8.1 source checkout.

```sh
export PATH="$HOME/.gno/bin:$PATH"
export GNOROOT="$HOME/.gno/src-v1.8.1"   # only if stdlibs are missing
cd secondshelf
gno fmt -w ./...
gno lint ./...
gno test -v .        # 3 tests
```

## Deploy to Onyx testnet

```sh
# 1. Fund the deployer address at https://faucet.gno.land (Onyx, captcha)
#    g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk
# 2. Check balance
gnokey query bank/balances/g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk \
  -remote https://rpc.latest.testnets.gno.land:443
# 3. Deploy (from secondshelf/)
gnokey maketx addpkg \
  -pkgpath "gno.land/r/g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk/secondshelf" \
  -pkgdir . -gas-fee 20000ugnot -gas-wanted 20000000 \
  -chainid onyx-1 -remote https://rpc.latest.testnets.gno.land:443 \
  -broadcast pantry-dev
```

## Layout

- `secondshelf/secondshelf.gno` — the realm
- `secondshelf/secondshelf_test.gno` — 3 tests (post→claim→collect, release/cancel, render)
- `secondshelf/gnomod.toml` — module path
- `rpc-shim.mjs` — local JSON-RPC forwarder for machines where gnokey cannot
  reach the testnet RPC directly (proxy environments)
- `SUBMISSION.md`, `DEMO.md` — hackathon write-up and demo script

## License

MIT

## Demo video

https://github.com/ahoyyuhuy/secondshelf/releases/download/demo-v1/secondshelf-demo.mp4
