# SecondShelf — demo script (60–90 seconds)

1. **Open the board** on gnoweb:
   `https://latest.testnets.gno.land/r/g1fqexpcxdqh83hhp4583adqfq6ff43zd8vw6ulk/secondshelf`
   Point at the stats line and the newest-first listings.
2. **Post a rescue** (Actions tab or gnokey):
   `PostItem("Ayam kremes surplus", "12 portions", "Shelter Timur PDAM", 6)`
   Refresh — the listing appears with its expiry time.
3. **Claim it from a second wallet:** `ClaimItem(1)`. Refresh — status
   `claimed`, claimer address shown.
4. **Show the guard:** claim the same id again from a third wallet — the
   transaction panics with "item is not open". One claimer only.
5. **Confirm pickup as the poster:** `ConfirmPickup(1)`. Refresh — status
   `collected`, rescued counter increments.
6. **Close:** source tab shows the whole app is one realm file; no server,
   no frontend, no coins custodied.
