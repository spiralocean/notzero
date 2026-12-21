# Changelog

Notable changes per release. All platforms ship from a unified `main` and publish the **same version**
(mac → Windows → Linux; see `DEPLOY.md`). When cutting a release, move **Unreleased** down under the new
version number and bump `desktop/package.json`.

## Unreleased — next: 0.1.116

**Node**
- **The first-time history check steps aside while you use your computer.** The app's Bitcoin node now runs
  below normal priority, so whatever you're doing gets the processor first and the node takes what's left. It
  still runs flat out while your computer is idle. Once the check finishes the node barely uses the processor, so
  nothing else changes.

**Setup**
- **Honest timing for the history check.** Setup said the background check takes "several hours". On most
  computers it's a day to a couple of weeks. The setup screen now says so, and the dashboard notice says the
  check gives way while you're using the computer.

## 0.1.115

**Security**
- **Linking your computers only happens on your home network.** With other computers listed in Settings, your
  node opened its connection port on every network, so on a café or hotel Wi-Fi anyone there could connect to it
  and see that the laptop runs one. It now links only on the network where you first saved the list, recognised by
  its router (only a hash is stored). On any other network it pauses linking and accepts no connections. It checks
  every minute and on wake, and restarts the node when that changes. Settings shows whether linking is on or paused,
  with a "This is my home network" link for a second home. Computers linked before this update take the network
  they're on when it updates as home.
- **The app's node can't hold a wallet.** It now runs with Bitcoin Core's wallet turned off. It never held one
  (winnings go straight to your own address), but now none can be created in it, by accident or otherwise.

**Mining**
- **Every block you mine carries the notzero marker, even with your own coinbase tag.** Other copies of the app
  spot a win by finding `/BitcoinLottery/0.1/getnotzero.com/` in the block. A custom tag used to replace it, so a
  win by someone who had typed their own message would have gone unnoticed. Your message now follows the marker
  (up to ~60 bytes), and the URL tells any other miner reading the block where it came from.

**Dashboard**
- **The network-win celebration says what it can prove.** Your node can confirm that a tagged block is real, but
  any miner can write the tag, so it no longer claims a solo miner on a regular computer found it. It now says the
  block carries the notzero tag, and whether your node checked it or it was only seen on a public explorer.

## 0.1.114

**Dashboard**
- **The quotes are back while your node checks history.** The check can run a week or two on a slower
  computer, which is too long to hide the quotes. The progress moved into the status pill at the top
  ("submitting tickets · checking history 79% · ~9 days left"), and one short line under the title says why the
  computer is busy and that it quiets down when the check finishes. The usual tagline returns afterwards.

## 0.1.113

**Dashboard**
- **The top of the dashboard says why your computer is busy.** For hours after mining starts, your node
  verifies the older history behind the snapshot, and that's when the fan runs. The only explanation was in the
  Blockchain Sync panel, collapsed down the page. While it runs, the two lines under the title now say so, with
  the percent and time left, and that it quiets down to near-idle when it finishes. The quote comes back after.

## 0.1.112

**Node**
- **Bitcoin Core 32.1.** The new major release, up from 31.2. Nothing here needs it, but it's where fixes land
  first: a hardened RPC server (libevent replaced), parallel input fetching for faster validation, and fixes
  beyond the 2026-10-28 three. Existing installs fetch 32.1 on their next start, checked against the pinned
  hashes, and run it on the same chain data: no resync, and the 31.2 folder is removed. Tested against a copy
  of a synced 31.2 node (ready to mine in seconds, dashboard data and block assembly byte-for-byte unchanged)
  and on a fresh install loading the hosted 935000 snapshot.

## 0.1.111

**Node**
- **Bitcoin Core 31.2.** Fixes the three issues Bitcoin Core disclosed on 2026-10-28. The one that matters
  here: on Mac and Windows, any peer the node connects to could crash it by running it out of memory (TCP
  urgent data, medium severity; Linux unaffected). Also fixed: slow memory growth from paused old-protocol
  peers (medium) and an undo-file overflow (low, impractical to trigger). Existing installs fetch 31.2 from
  bitcoincore.org on their next start, checked against the pinned hashes (verified against the PGP-signed
  SHA256SUMS), and run it on the same chain data: no resync. The hosted 935000 snapshot is still valid in 31.2.
- **Old Core versions are removed after an upgrade.** The previous release's folder (~125 MB, and after this
  bump a known-vulnerable binary) used to stay behind. It's now deleted once the new one is in place.

## 0.1.110

**Dashboard**
- **Your other computers are labeled by name.** The ring under one of your own computers said "your
  computer", which read as *this* computer. It now shows the name you gave it in Settings (stephens-macbook-pro),
  or "your other computer" if it connected in without being on your list.

## 0.1.109

**Node**
- **A computer connected both ways counts once, even over IPv6.** 0.1.108 merged the two connections only
  when both came from the same address. A Mac usually dials another Mac's name over IPv6, so its connection
  arrives from an fe80:: address while ours went out on IPv4, and the peer view still showed it twice. Every
  address a listed computer's name looks up to now counts as that one computer.

## 0.1.108

**Node**
- **A computer connected both ways counts once.** Two computers that list each other both dial when they
  start, and Bitcoin keeps both connections, so the peer view showed one other computer as two. They're now
  shown as one.
- **See what kind each peer is.** Peers that keep the whole chain are drawn solid; pruned peers, which keep
  only recent blocks like your node, are drawn hollow, with a key under the arch and a count above it.
- **Hover a peer to see what it is:** one of your computers or a full or pruned peer, who connected to whom,
  which Bitcoin software it runs, and what it's sending you right now.

## 0.1.107

**Node**
- **Your own computers show in the peer view.** In Blockchain Sync, a peer that's one of your computers gets
  the same ring as your node, sits at the top of the arch, and is labelled "your computer". It's always shown,
  however many other peers there are. "Yours" means a computer on your list (by name or IP address, even on
  another subnet or a company network) or one on your home network.
- **Find says when it's stuck.** Each computer hears its own announcement come back. If that hasn't happened
  within a few seconds, the page now says the computer isn't getting onto the network and to reopen the app,
  instead of quietly counting down to "didn't find any". Each window also logs how many announcements it sent
  and heard.

**Security**
- **The app can't be run as a plain script runner or have a debugger attached.** Electron's run-as-node,
  inspector and NODE_OPTIONS switches are now turned off in the shipped app, so another program on the
  computer can't use them to run code inside Bitcoin Lottery.

## 0.1.106

**Node**
- **Find your other computers with one click.** Settings → Your Bitcoin node now has a **Find my other
  computers** button. Click it on each computer within 5 minutes and they find each other on your home
  network and fill in the list; click Save computers to keep them. Only while you're looking does the app
  announce itself, and only on your home network (routers don't pass it on). The rest of the time it sends
  nothing, as before. On a Mac, the first time you may be asked to let Bitcoin Lottery find devices on your
  local network: choose Allow.

## 0.1.105

**Setup**
- **Windows and Linux: the setup screen no longer gives Mac instructions.** It used to say to reopen the app
  from the Dock and quit with ⌘Q. It now points to the Bitcoin Lottery icon in the system tray (Windows) or
  top bar (Linux), and to "Quit and Stop Mining" in that icon's menu.

## 0.1.104

**Node**
- **Your computers can share blocks with each other.** If you run Bitcoin Lottery on more than one computer at
  home, list the others under Settings → Your Bitcoin node → "Your other computers" (for example
  `mac-m1.local`). Each node then keeps your other computers as peers, so a block one of them hears about
  reaches the rest over your home network. Every node keeps its usual internet peers too, so none of them
  depends on another being switched on. Your node only accepts incoming connections once you've listed a
  computer, and never tells the internet its address. Nothing is discovered or announced automatically. The
  dashboard's peer count shows how many of your own computers are connected.

## 0.1.103

**Dashboard and ambient screen**
- **When no new blocks are arriving, the app now says so.** If a computer's internet connection silently
  stops working, its node stops hearing about new blocks while everything on screen looks fine. One of our
  test machines spent 12 hours like that: the top of the dashboard said "submitting tickets" in green, the
  sync panel said "catching up after sleep" (it hadn't slept), and the ambient screen said "syncing 99%".
  Now, if the newest block stays more than 90 minutes old for 10 minutes while you're watching, the status,
  the sync panel, the footer and the ambient screen all say "no new blocks for 12h — check this computer's
  internet connection", and the status turns amber. Right after a computer wakes from sleep it says
  "catching up" instead, which clears by itself within a few minutes.
- **A new best stays on screen until you've seen it.** The "new best" message on the dashboard only appeared
  if the dashboard happened to be open at that moment, so a best that landed overnight was never mentioned.
  Now the message comes back each time you open the dashboard, saying how long ago the best was, until you
  click it away. Until then, the ambient screen also shows "★ new best · 3 leading zeros · 4 days ago" in
  gold.

## 0.1.102

**App**
- **Quitting from the Dock now asks too.** 0.1.101's one-time "Quit and stop mining?" question only came from
  ⌘Q and the menus, so quitting from the Dock stopped mining without a word. Now the Dock's Quit asks the
  same once, and the Dock's right-click menu also has a "Quit and Stop Mining" item. Logging out, restarting
  and shutting down still never ask.

## 0.1.101

**App**
- **Quitting now says what it does.** The Quit command (⌘Q, the app menu, File → Quit, and the tray) is now
  called "Quit and Stop Mining". The first time you use it, the app asks once whether you'd rather keep
  mining, and suggests closing the window instead, which keeps mining in the background. After that one time,
  quitting goes straight through. Updates, log-out and shutdown are never interrupted.

## 0.1.100

**App window**
- **A window that comes up black now fixes itself.** After a restart, the window could open as a plain black
  rectangle — mining was running fine underneath, but nothing appeared until File → Dashboard (⌘D) reloaded
  it. The app now checks its window shortly after it loads, and again when you come back to it; if nothing has
  been drawn, it reloads the page on its own. If a few reloads don't help, it shows the "page didn't load"
  screen instead of a blank one.

## 0.1.99

**Dashboard**
- **Your best hash shows up in YOUR RECORDS again.** If your best was set more than about 1,000 blocks
  before you updated to the release that added the records list, the list was built wrong: it counted your
  first recent hashes as records and put the older, better one at the end with its original date. On screen,
  that best dropped into "+N earlier", and a smaller record was shown as your standing one. The records list now
  keeps only hashes that beat everything before them, and lists already saved this way are fixed the next time
  the miner starts.

## 0.1.98

**Network**
- **The background miner stops asking mempool.space for things nobody sees — about 14,000 fewer requests a
  day.** Earlier releases trimmed the dashboard's traffic to a few hundred requests a day. The miner that runs
  behind it turned out to be the larger source by far: every 30 seconds it fetched the chain tip, that block's
  details, and the block that "beat" your ticket — five requests a pass, around 14,400 a day, whether or not
  the window was open. None of it reached the dashboard; it was there for a terminal view and a retired
  screensaver. One of the five looked up the block currently being mined, which doesn't exist yet, and so
  failed on every pass until someone found it. Under the desktop app the miner now fetches none of this, and
  when your own node is serving the chain tip it no longer asks mempool.space for the tip either. The one
  exception is deliberate: if you ever win a block, the miner still checks the public network to confirm it
  landed. Run from a terminal, the miner behaves as before, minus the doomed lookup.
- **With the window closed, the dashboard asks mempool.space for nothing.** Closing the window only hides it,
  so the page kept running and kept fetching — recent blocks and the difficulty estimate on every block, the
  price every five minutes, the charts hourly. It now fetches only while it can be seen, and catches up once
  when you open it again. Your own node is still polled throughout, which is how a win reaches the app.

**Privacy**
- **Removed code that could have sent your payout address to mempool.space.** The miner contained a balance
  lookup that asked mempool.space about your payout address — which would have shown a third party that
  address together with the IP address mining to it. It sat behind a setting the desktop app never turns on,
  so it has never run in notzero; but "never runs" and "cannot run" are different promises, and the second is
  the one we make. The code is gone, and a test now fails the build if anything in the miner, the dashboard,
  or the app ever looks an address up at an outside service. Your payout address goes into the block your
  machine builds for your own node, and nowhere else.

## 0.1.97

**Updates**
- **Fixes update checks never reaching your node when notzero runs the node for you.** "Verified against your
  own node" is the point of VERIFIED UPDATES — but with an app-managed node (the default setup) the update
  checker looked for the node's login cookie in Bitcoin Core's standard folder instead of the app's own, found
  nothing, and quietly carried on without a node. Releases showed as "anchored" (the proof's own claim) rather
  than confirmed by your node, and an update whose timestamp was still pending was never recognised as
  pending. Mining and the rest of the dashboard were unaffected — they find the node a different way. Nodes
  you run yourself were unaffected too.
- **The "waiting for Bitcoin" hold now actually holds.** Because of the bug above — and because, with no node
  to ask, the app skipped reading the timestamp proof altogether — an update sent out before its timestamp
  confirmed installed straight away instead of waiting. The proof is now always read, node or no node.
  Found by testing the hold on a real release: 0.1.96 went out early on purpose, and installed without
  pausing.

## 0.1.96

**Updates**
- **An update no longer starts with a download attempt that can't succeed.** Before fetching an update the app
  first tried a partial download, which our download server answers with the whole file; the attempt failed,
  logged an error, and the full download went ahead regardless — on every update, on every platform. It now
  goes straight to the full download. Nothing you see changes. This release is also the first one installs
  check against notzero's release signature before installing.

## 0.1.95

**Updates**
- **Updates are now signed, and notzero won't install one that isn't.** A Bitcoin timestamp proves *when* a
  release's checksum list existed — not *who* made it; anyone can timestamp anything. So someone able to write
  to our download server could, in principle, have published their own installer with its own matching
  checksums. From this version on, every release's checksum list is signed with a key that never touches that
  server, the public half is built into the app, and an update is installed only if its list carries that
  signature. On macOS Apple's code-signature check already stood behind updates; on Windows and Linux, where
  the builds aren't code-signed, nothing did. A release can't go live without a valid signature, so you should
  never notice this. If the signed list simply can't be fetched, notzero doesn't install and quietly tries
  again at its next check; a list with a *bad* signature is refused outright.
- **Fixes Windows and Linux updates skipping the fingerprint check.** The app looks a downloaded update up in
  the release's checksum list by file name. The list named the website's downloads (`notzero-win.exe`) but
  the updater fetches the versioned file (`notzero-0.1.94-win.exe`) — same bytes, different name — so on
  Windows and Linux the lookup found nothing, reported "verification not available", and installed without
  comparing a hash. macOS was unaffected. The list now names every file the updater downloads, and an update
  that isn't named in it is no longer installed. Versioned names also mean an old signed list can't be used to
  pass off an old release as a new one.

## 0.1.94

**Updates**
- **Updates now reach you already confirmed in the Bitcoin blockchain.** Every release's checksums have been
  timestamped on Bitcoin since 0.1.29, but a timestamp takes a few hours to land in a block, and releases went
  out straight away — so a fresh update installed with its proof still "pending". Releases are now held back
  on our side until that timestamp has confirmed, then published. The VERIFIED UPDATES panel should show a
  new version as confirmed by your own node from the moment it arrives.
- **A hotfix that can't wait says so, and lets you choose.** When a fix has to go out before its timestamp
  confirms, notzero downloads it, checks its fingerprint against the published checksums as always, and then
  *holds* it: the update pill reads "ready · waiting for Bitcoin". Leave it and it installs by itself once
  the timestamp confirms — nothing to click, so an unattended machine still updates. Or
  click the pill and choose **Install Now**, which skips only the timestamp; the fingerprint check has
  already passed. An install with no reachable node updates exactly as before, and a hold never outlasts
  24 hours.
- **Fixes an update that failed verification being installed anyway when you quit.** notzero refuses to
  install a download whose fingerprint doesn't match the published checksum — but the updater underneath was
  still set to install any downloaded update on quit, so the refused file went in the next time the app
  closed. It no longer does: an update is installed only after it passes the check. Nothing changes for an
  update that verifies.

**Network**
- **Without a node, the block-times history is extended instead of rebuilt.** The demo, and a new install
  while its node syncs, draw the NEXT BLOCK histogram and arrival timeline from mempool.space. That history
  was refetched whole every two minutes — five requests, 3,600 a day — although a new block changes exactly
  one entry, and the first of the five duplicated a request the dashboard was already making for pool names.
  The two now share that one request, a new block is added to the top of what is already held, and the older
  pages are fetched only to fill a real hole: once at startup, and after a sleep too long for one page to
  bridge. A handful of requests a day of its own instead of 3,600. With a synced node nothing changes — it
  never asked.

## 0.1.93

**Network**
- **notzero asks mempool.space for about 85% less.** The recent-blocks list (pool names, lottery tags) and
  the next-difficulty estimate can only change when a block is found, but were being re-fetched every 30
  seconds and every 5 minutes — roughly twenty identical answers per block. They are now fetched when the
  chain tip actually moves, and asked again if mempool.space has not seen the new block yet. The month-long
  hashrate and price charts refresh hourly instead of every 5 minutes; the spot price keeps its 5-minute
  timer. Without a synced node (the demo, and a new install while its node syncs) the tip block is downloaded
  once per block rather than once per cycle. A synced install goes from ~4,300 requests a day to ~650, with
  nothing on screen any staler than before. mempool.space is a free service someone else pays for; this is
  what being a polite client of it looks like at any size.

**Settings**
- **The Settings… menu item (and Cmd+, / Ctrl+,) opens Settings again.** With an app-managed node it made the
  window blink and nothing else: the menu opened the first-run setup view, which hands straight back to the
  dashboard once the node is running. The gear on the dashboard was fixed for this in June; the menu never
  was. Both now open the same place, and a test holds them together.

**Website**
- **The download count comes from the CDN, not the button.** The landing page counted its own download
  clicks, which missed every direct link and would have stalled under a burst of traffic. A scheduled job
  now tallies complete installer fetches from the CDN's own analytics. Nothing new is collected.

## 0.1.92

**Hash build**
- **The packed header now fills with the same characters as the fields above it.** The field row decoded
  in scattered order while the 80-byte row beneath it filled strictly left to right, so the two looked
  unrelated — and prev block, whose zeros lead in the field row, showed them trailing in the packed row with
  only the words "(little-endian)" to say why. That is correct: Bitcoin hashes each field byte-reversed. Now
  every character settles in both rows at the same instant, landing at its byte-reversed spot below, so you
  watch prev block's leading zeros arrive on the right; the caption says so in plain words. Version, prev
  block, merkle root and bits match character for character; time and the nonce are shown as a clock and a
  decimal above, sharing no characters with their hex, so they scatter in step instead.

**Demo site**
- **demo.getnotzero.com no longer presents itself as your live miner.** The synthetic payload the demo has
  shipped since 2026-08-22 is a healthy, synced, mode "live" node, so every check the footer runs passed on it:
  the page said "◉ LIVE solo mining — submits a block if it wins" in green beside a payout address, the word
  "demo" appeared nowhere, and the canvas-only page had no link out. The staged payload now carries a demo
  flag the dashboard branches on: the footer reads "demo — real Bitcoin network · simulated tickets" with a
  real "get the free app → getnotzero.com" link in its centre, and the demo build gets its own title, search
  snippet and social card that say demo and point at the download. The desktop app is untouched — it never
  sets the flag, so its footer, title and controls are exactly as before.

## 0.1.91

**Your tickets**
- **A restarted miner no longer draws the block it already drew.** "Which block did I last ticket?" lived
  only in memory, so every restart began from nothing and the new process ticketed the current tip again —
  same seed, same height, same nonce, same hash. Not a second draw: the same ticket logged twice. Seen on a
  real install: 22 of 1,000 stored tickets were repeats, each a minute or two after a watchdog "miner stalled"
  restart, one block logged four times in ten minutes. They inflated the lifetime ticket count — the yardstick
  a record's depth is judged lucky against — by about 2%, and the odds map counted one hash twice. The last
  attempt was on disk all along; the loop now reads it back on start. A draw in the other mode still counts
  as owed (a symbolic draw does not settle a live one), and a changed machine seed deliberately does not
  reopen a block: one ticket per block is the contract. Records already set are untouched.

## 0.1.90

**Your closeness**
- **The odds map now says what its own axis means.** Attempts are placed by leading-zero bits, and that is a
  logarithmic scale: each step leftward is a doubling, not a step of equal effort. Unlabelled, the eye reads
  horizontal distance as progress — a typical best sits perhaps a sixth of the way from the hash cloud to the
  win line, which *looks* like a sixth of the journey, when the sixty-odd bits still to go are around nine
  billion billion times harder than everything behind it. The lose zone is now ticked in powers of ten and
  captioned "each tick ×10 rarer", so distance reads as an exponent instead. Nothing on the map moved; the gap
  simply stopped flattering. The thin win zone was already drawn this carefully for exactly this reason — this
  is the same honesty applied to the other ninety-one percent of the width.
- **YOUR RECORDS says how far the ladder still goes.** Every row is a rung — beating a record needs one more
  zero bit and twice the wait — but nothing said how many rungs a win is. A line under the rows now does: "a
  win is 79 bits — 63 doublings above your best · each one twice the wait of the last". A count is something a
  person can hold; ten billion billion years is not, and it ticks down by one each time a record lands. A win
  *row* was built first and thrown out: its bar would sit on the two-pixel floor for a century, which reads as
  "your progress is nothing" rather than as scale, and would have brought back the flat line that
  one-row-per-record exists to avoid.
- **A record that stands on luck now says so.** The top row's bar grows toward the wait the odds predict, and
  for a record several bits deeper than your ticket count would usually give, that wait is centuries — so the
  bar sits at its floor and stays there. Simulated across four hundred installs at each of one, three and ten
  years, that is about one in twenty at any moment, and it does not worsen with time (4.8% at a year, 4.0% at
  ten). Nor do the rows decay with depth: the wait is memoryless, so the median row stands 0.59 of its
  expectation at every horizon and a 24-bit row is exactly as lively as a 9-bit one. But a flat bar reads as a
  stall when it means the opposite — that you got lucky. The row now says which, measured against log2 of your
  lifetime tickets: "~91× luckier than typical", and only when the luck is real, so an ordinary record stays
  quiet. A flat line here is a trophy and should not be mistaken for a stall.

## 0.1.89

**After your computer wakes**
- **A machine that slept no longer reports the nap as network data.** Opening a laptop that had been closed for
  seven hours showed "429 min until the node caught up" while the node was in fact already at the tip — it had
  connected the thirty blocks it missed in forty-one seconds. Every figure on that screen was measuring the
  length of the sleep rather than the state of the chain. NEXT BLOCK counts from the timestamp of the newest
  block, so a seven-hour-old block wrapped its ring into a seven-hour "overrun"; it now says it is catching up
  instead, and only when your node agrees it is behind, so a genuinely slow block still gets the dramatic ring
  it deserves. The two "time remaining" estimates sample how fast blocks are arriving over the last ninety
  seconds, and a sample taken before the sleep was being paired with one taken after it — an estimate built
  from a rate of blocks-per-hours-of-nap. Both now discard anything older than the window and rebuild from
  what an awake machine actually saw, so they go briefly quiet after waking rather than confidently wrong.
  A number this app cannot stand behind is worse than no number.

**Diagnostics**
- **The miner's stall reporter can now see the one call that matters.** Building a ticket was the only step of
  the poll loop the monitor could not watch, which had two consequences. A perfectly healthy miner could be
  reported idle — "not seeing the new block" — during the seconds it spent building the ticket for that very
  block, which is what an ordinary eighteen-minute gap between blocks produced on a real install. And had the
  attempt itself ever hung, the report would have said "not stuck in a call", which was the one thing it could
  not have been. Neither changed what the miner does; both made its own account of itself untrustworthy, and
  a diagnostic that cannot be believed is worse than none.
- **A malformed ticket on disk can no longer be a miner that will not start.** A single unparseable hash in a
  long ticket history would have stopped the miner on the first launch after updating, for a value that had
  been sitting harmlessly on disk for months.

## 0.1.88

**Your closeness**
- **Your best hashes now carry a date, and say how long each one lasted.** The dashboard showed your best-ever
  hash and never said when it happened, so a record set an hour ago and one set last month looked identical.
  YOUR RECORDS lists your bests newest first — each with the date and time it landed, the block it was on, and
  how long it stood before a better one turned up. Alongside each is how long the odds said it *should* have
  stood, which is the number that puts a quiet spell in proportion: beating a 13-bit best takes about four
  months of tickets on average, so three days without beating it is not the miner stalling — it is three days
  into four months. The top row is the record still standing, and is drawn as still running. None of it is a
  prediction: the wait is memoryless, so a record that has stood a long time is no more due to fall than a
  fresh one.
- Your record history is now kept properly. It used to be worked out from the last thousand tickets, which
  roll over, so the oldest records quietly rewrote themselves as tickets aged off the end. Each record is now
  written down when it happens and stays put. Existing records are recovered from your stored tickets on first
  run, so the list is not empty on day one.

**App**
- **A computer that has just started up gets a moment to itself before mining begins.** When the app is
  launched *for* you at login, it now lets the machine finish starting up before spawning the Bitcoin node —
  at least a minute, and up to ten if the machine is still busy — rather than adding a multi-gigabyte cache
  and heavy disk activity to a computer already working through its own startup. Opening the app yourself
  starts everything straight away, as does opening its window, and there is always a deadline, so mining
  resumes even with nobody at the keyboard. (Windows does not report the "still busy?" reading the wait uses,
  so there it is the one-minute minimum only.)

## 0.1.87

**App**
- **An update no longer drops you out of full screen.** If you were running the app full screen, it now comes
  back full screen after it updates itself, instead of reopening in a normal window with the dock and menu bar
  over the top of it. Only if that is how it was actually running — an update will never put you into full
  screen when you were not already there.

## 0.1.86

**Ambient view**
- **Your mouse wandering onto another Mac's screen no longer closes the ambient view.** If you leave a second
  Mac running the ambient view as an always-on display and drive it from another machine, the cursor drifting
  across counted as "you're back" and the view you were watching disappeared — then took five minutes of idle
  to return. It now stays up unless someone is actually at that machine. Nothing else changes: a key press, a
  click, or Escape still closes it instantly from either Mac, so it can never get in your way, and physically
  touching that Mac still closes it *and* locks the screen if you have that switched on.

## 0.1.85

**Miner**
- **A slow third-party server no longer holds up your miner.** The app reads the network's block height from
  a public site to show alongside your own node's — useful, but nothing depends on it once your node is
  running, because your node hears about new blocks first. It was still being given fifteen seconds to
  answer, and twice this week it took eleven and thirteen, each time stalling a third of a thirty-second
  cycle for a number already on screen. It now gets four seconds when your own node is the one keeping time,
  and the full fifteen whenever that public number is genuinely what the miner is waiting on — while your
  node is still syncing, or in practice mode, where cutting it short could cost you a ticket.
- **The app no longer restarts the miner moments after starting it.** The miner writes a heartbeat so the app
  can tell a working one from a stuck one. That heartbeat sits in a file, which outlives the miner that wrote
  it — so just after launch the app was reading the *previous* miner's last heartbeat, deciding the brand-new
  one had been silent for minutes, and restarting it. Its first pass is also its slowest, which widened the
  window. A miner now gets the same couple of minutes to check in for the first time that a running one gets
  to miss a check-in, and a genuinely stuck miner is still caught as quickly as before.

## 0.1.84

**Ambient view — important if you use "lock when I come back"**
- **Moving your mouse onto a Mac you're using as a second screen no longer locks it.** If you drive one Mac
  from another — Universal Control, Sidecar, screen sharing — the borrowed cursor looks to macOS's idle timer
  exactly like someone sitting down at the keyboard. So the ambient view treated your pointer drifting across
  that screen as "the owner is back", and locked the machine. Every five minutes, for as long as you kept
  working. It now checks whether any *physical* key or trackpad input actually happened before locking: the
  view still gets out of your way when the cursor arrives, but your machine stays unlocked unless someone is
  really there. Nothing changes if you only ever use the Mac in front of you.
- **The ambient view no longer opens on a screen that's already locked.** It had been putting a full-screen
  window on top of the lock screen every five minutes and re-locking an already-locked Mac, which is what kept
  the loop above going long after you'd walked away.
- **The app now writes down when it locks your screen, and why.** It locks your machine and left no record of
  having done it, which made the problem above almost impossible to see from the outside.

**App**
- **The window comes back the size you left it, and where you left it.** The app never remembered its window,
  so every restart snapped back to the same default shape in the same default spot. You'd mostly notice it
  when an update installed itself and handed you back a window you hadn't asked for. It now remembers, and it
  remembers a maximized window as maximized. If the display you'd put it on is gone — you undocked, or
  unplugged a monitor — it keeps your size but lets your system place it, rather than opening somewhere you
  can't see it.

## 0.1.83

**Node**
- **The dashboard was overstating your node's memory by about six times.** It read the raw figure the
  operating system reports, which counts the chain files your node maps from disk as though they were held in
  memory. A node really using 450 MB was shown as 2.6 GB — and the line carried an apology for the number
  ("will drop when it finishes verifying") that was covering for a measurement mistake rather than anything
  your node was doing. It now shows the same number Activity Monitor or Task Manager shows you.
- **The app's memory use no longer creeps up while it runs in the background.** Bitcoin Core reserves a large
  chunk of memory to speed up the initial sync — on a 16 GB machine, over a gigabyte of it. That's the right
  trade while there's a chain to download, and pure waste afterwards: a synced node sees one block every ten
  minutes or so. The app now recognises when your node is fully caught up (including the background
  verification that runs after a fast start) and gives it a much smaller allowance from then on. You won't see
  a sudden drop — most of what your node uses is the block index it needs either way — but instead of drifting
  up past 1.5 GB over days of running, it now settles around 450–500 MB and stays there. Sync speed is
  unaffected: a node that still has work to do keeps the full allowance, and gets it back automatically if it
  ever falls behind. The change takes effect the second time you restart the app.

## 0.1.82

**Reliability**
- **Only one miner runs per installation now.** If the app ever stopped without taking its miner with it — a
  crash, a force quit — the old miner could keep running, and starting the app again gave you a second one.
  Both wrote to the same files, so your ticket history became a mix of the two. A miner now steps aside the
  moment a newer one takes over, within about half a minute. It does this by leaving on its own rather than
  by going looking for other miners to stop, so a mining setup of your own is never touched.
- **The app no longer restarts your miner when the network is simply quiet.** Blocks don't arrive on a
  schedule — a long gap followed by two blocks seconds apart is ordinary — and the app was reading that as
  your miner having stopped. It now asks the miner directly whether it's still working instead of guessing
  from the blocks going past.

## 0.1.81

**Reliability**
- **The app no longer crashes when the ambient view opens over a full-screen window.** If you put the
  dashboard in full screen and then left the machine long enough for the ambient view to appear, dismissing it
  could take the whole app down — quitting it outright, leaving your node and miner running with nothing
  watching them. macOS objects to the ambient view claiming the screen while another window already owns a
  full-screen space, and it doesn't complain until the moment everything is torn down. The ambient view now
  notices and steps aside; the only difference you'll see is the menu bar staying visible in that one case.

## 0.1.80

**Under the hood**
- **The app stopped reporting a problem with your miner when there wasn't one.** 0.1.79 added a note in the
  log when the miner appears to have stopped working. It was measuring the wrong thing — a quiet stretch with
  no new blocks looked identical to a stuck miner, and blocks genuinely do go 25 minutes apart sometimes. It
  now checks whether your miner has actually fallen behind the chain before saying anything. Nothing about
  mining changed; this only affects what the log claims.

## 0.1.79

**Dashboard**
- **The quotes at the top no longer run off the edges.** The longest ones were drawn at a fixed size whatever
  the window, so a few lost a clause at each end — worst on a narrow window, where one of them had been cut
  short all along. They now shrink just enough to fit, and only when they need to; the shorter ones are
  untouched.
- **Three from antiquity.** Ovid on keeping your hook cast, Ecclesiastes on time and chance, and Cicero — who
  in 44 BC pointed out that the rarest throw of the dice needs no supernatural explanation, only somebody
  throwing often enough. Which is this whole app, argued two thousand years early.

## 0.1.78

**Dashboard**
- **THE CHURN no longer opens showing the same row six times.** When you first opened the panel, every row in
  the grid drew the same bits — SHA-256's starting values, repeated once per row as though nothing were
  changing. It sorted itself out after a few rounds, which is why it only ever looked wrong at a glance. The
  grid now starts empty and fills downward as rounds are built, which is what's actually happening.

## 0.1.77

**Reliability**
- **The last of the spurious miner restarts.** 0.1.76 stopped the app restarting your miner during a slow
  block, but a few still slipped through — roughly one a day. The cause was that blocks carry a timestamp
  written by whoever mined them, and it can run minutes ahead of when the block actually reaches you, which
  made your miner look behind when it was up to date. The app no longer takes that timestamp's word for it:
  it compares block numbers, which come from your own node and can't be misreported.

**Dashboard**
- **YOUR TICKETS now shows how far your best actually is from a win.** The bars compare your tickets to each
  other, which is useful, but a full-height bar looked like you'd nearly got there when it meant nothing of
  the sort. There's now a rail beneath the strip running from your best to what a win needs — with the real
  odds at both ends, so "11 zero bits" and "78 zero bits" read as 1 in 2,048 against 1 in 3×10²³.
- **Bar heights stopped drifting.** They were scaled to the best ticket still on screen, so when a strong one
  scrolled off the left edge every remaining bar grew — the same hash drew at a different height on different
  days. They're now measured against your all-time best, which doesn't move.

## 0.1.76

**Reliability**
- **If your node stops on its own, the app starts it again.** Something outside the app can shut your node
  down — most often the operating system reclaiming memory when the machine is running short of it. When that
  happened, the app noticed and said so, and then waited for you to press a button. If you weren't sitting
  there, mining stayed stopped: on the machine where this was found, for four hours. It now brings the node
  back by itself, within seconds, and only falls back to the error screen if several tries in a row don't
  take. A node that never started in the first place still takes you to the setup screen, because that's
  usually something only you can fix.
- **Your miner is no longer restarted just for being quiet between blocks.** Blocks don't arrive on a
  schedule. Roughly once a day the network goes 40 minutes or more without finding one, and the app was
  reading that quiet as the miner being stuck — restarting it up to a dozen times a day, always within
  seconds of the next block turning up. No tickets were lost, but nothing was wrong in the first place. It
  now waits until your miner has genuinely had a chance at the newest block before deciding anything is
  amiss.
- **The status pill no longer says your miner has stalled when it hasn't.** Same cause: for about half a
  minute after a slow block, the dashboard claimed your miner had fallen behind when it was simply waiting
  its turn.

## 0.1.75

**Reliability**
- **The app no longer opens to a black window.** Restarting the computer — especially after a crash — could
  leave the app running with nothing but a black rectangle where the dashboard should be. Closing the window
  and clicking the icon again didn't help, because it was reopening the same window that had failed to load.
  The cause was the app starting up while the rest of the machine was still coming back, and never trying
  again once it lost that race. It now retries by itself, and recovers in a second or two.
- **If it still can't load, it tells you what happened.** Rather than showing you nothing, you get an
  explanation, a Try again button, and the reassurance that matters at that moment: your mining never
  stopped — the miner and your node keep running the whole time. The same screen covers the rarer case where
  the dashboard stops responding after it has opened; the app quietly reloads it for you first.
- **The app keeps a log now.** If something does go wrong, there's finally something to send to support:
  `app.log`, alongside the other files in the app's data folder. It's capped in size and never grows without
  limit.

## 0.1.74

**Dashboard**
- **NEXT BLOCK now shows when the recent blocks actually arrived.** The panel could tell you how long blocks
  typically take, but not when they turned up — so a burst of blocks in a few minutes looked identical to the
  same blocks spread over hours. There's now a rolling strip along the bottom: one mark per block, placed in
  real time, with the still-unfinished block as the space at the right that grows while you watch. Blocks
  genuinely do arrive in clusters and then keep you waiting, and now you can see it.
- **Those block times come from your own node.** They used to be fetched from mempool.space every cycle, on a
  panel whose other half already read from your node. Block timestamps are part of the block headers your node
  already keeps, so there was no reason to ask anyone else — and the panel now keeps working when
  mempool.space doesn't.
- **The quote at the top changes over properly.** It used to cut: the old one vanished and the new one appeared
  in its place. Now a band of characters sweeps in from off-screen, dissolving the old quote and leaving the
  new one behind it, moving quickly across empty space and slowing over the text. The source line follows just
  behind the quote it belongs to instead of blinking on and off.
- **Quotes no longer repeat before you've seen them all.** They were shuffled, but nothing connected one pass
  to the next, so a quote could come back around after only a couple of others.
- **HASH BUILD tidy-up.** The two "1st/2nd SHA-256" labels are centred like everything else in that section,
  the highlight box around your block's hash is centred on the hash rather than sitting slightly low, and the
  label above it no longer touches the box.

## 0.1.73

**Dashboard**
- **After your computer sleeps, the block timer no longer shows nonsense.** Waking a machine that has been
  asleep leaves your node with blocks to catch up on, and during that catch-up the app was treating the last
  block your node happened to have as though it were the newest block on the network. NEXT BLOCK would read
  something like "+146 min since last block" and then count *downwards* as the node worked through the
  backlog. While your node is behind, the app now takes the current block from the network instead, and
  switches back to your own node the moment it has caught up.

## 0.1.72

**Dashboard**
- **You can start the ambient view whenever you want, without waiting for it.** The full-screen ambient view
  appears on its own once the machine has been idle for a while, and there was a button to open it early —
  but it was an unlabelled circle tucked into the bottom-right corner, next to the version number, and
  essentially nobody found it. It now sits at the top left with the other view controls (motion, text size),
  and tells you what it is when you hover it. It's still there in the menu, and on ⌘⇧A.

## 0.1.71

**Updates**
- **An update can no longer restart the app while a dialog is open.** If the "what's new" recap was still on
  screen when the next update finished downloading, the app would try to quit and reinstall underneath it —
  and on macOS that could leave the update wedged partway through, with the app needing a force quit. It now
  waits until you've dismissed the dialog and installs then, which is what pressing "Later" would have done
  anyway.

## 0.1.70

**Miner**
- **Fixed a coinbase encoding that would have made a won block unacceptable.** The block height written into
  the coinbase has to be encoded as a signed number; without a trailing byte in certain ranges it reads as
  negative and the network rejects the block outright — and the app would then retry it forever. Bitcoin's
  current height isn't in an affected range and won't be for over a century, so no real block was at risk,
  but the encoding is now correct for every height and checked on every build.
- **The direct peer-to-peer fallback now reports honestly.** When your own node can't submit a found block,
  the app pushes it to the network itself. That worked, but a peer going quiet afterwards was counted as a
  failure — so a block that had been delivered looked undelivered, and the app would keep resending it.
- **Payout addresses copied from a QR code now work.** Bech32 addresses are case-insensitive and QR codes
  encode them in uppercase, but setup rejected an uppercase address as invalid. Scanning your wallet's QR and
  pasting the result is an obvious thing to do, and it didn't work.
- **P2WSH addresses are accepted.** A valid `bc1q…` receive address 32 bytes long was refused; only the
  20-byte kind was allowed.
- Every supported address type is now checked against Bitcoin Core itself — the exact script your reward
  would be paid to, for native segwit, taproot, legacy and P2SH addresses. That check runs on every build.

## 0.1.69

**Miner — important**
- **Fixed a bug that would have thrown away a winning block.** The check deciding whether a hash wins read it
  from the wrong end — comparing the block hash big-endian where Bitcoin's consensus rules read it
  little-endian. It was wrong in both directions: a hash that genuinely won would have been scored as a loss,
  and because that check is what triggers submitting the block, the block would have been found and then
  silently never sent. (The dashboard would have shown JACKPOT while it happened, since the display code
  reads the hash correctly — the two disagreed.) It could also declare wins on hashes that didn't qualify,
  which the network rejects. At real difficulty either outcome is about a one-in-10^23 event, so nothing
  would ever have revealed this until it cost somebody a block. Found by building a test that mines real
  blocks on a private test network and follows one all the way through submission, confirmation and maturity.

**Dashboard**
- **A win no longer disappears when you dismiss the celebration.** Everything about a found block — its height,
  hash, confirmations, whether it settled or was beaten to the chain — lived only in the animation that plays
  once. Close it and the sole remaining trace was a marker in the ticket timeline. There is now a YOUR WIN
  panel that appears the moment you find a block and stays, so you can check on it whenever you like.
- **It says when the reward becomes spendable.** A block's coinbase can't be spent until 100 blocks are built
  on top of it — roughly 16 hours — and nothing anywhere said so. The app declared CONFIRMED after 6
  confirmations while your wallet showed an unspendable balance for most of a day, with no explanation for the
  contradiction. The celebration and the win panel now both say the reward was paid to your address by the
  block itself, and count down the confirmations until you can move it.

**Dashboard**
- **Fixes the squashed graphs and overlapping labels in NETWORK.** The node CPU/RAM line added in 0.1.68 was
  drawn without making the panel any taller, and that panel sizes its charts from whatever space is left over
  — so the new row came straight out of the graphs. The panel now grows to fit it.
- **Your node's resource line says when the extra usage ends, not just that it's happening.** It read "higher
  while it verifies history", which described the present and left the obvious question — for how long? —
  unanswered. It now says the usage will drop when the check finishes, and shows how far along that is.

## 0.1.68

**Dashboard**
- **The resource readout now covers your node, and actually appears.** The NETWORK panel was meant to show what
  notzero costs your machine, but it only ever measured the miner — a couple of percent of one core and about
  24 MB — while Bitcoin Core, the process that actually holds gigabytes and spins your fans, went unmentioned.
  It also never appeared at all in any released build: the packaged bridge needs `psutil` to read process
  stats and it wasn't included, so the line silently drew nothing. Both fixed. Your node's line says when its
  usage is temporarily higher because it's still verifying history.
- **The status pill at the top sits properly centred.** Its text was half a pixel high — invisible on a
  standard display, a full pixel on a Retina one.

## 0.1.67

**Desktop**
- **Fixes a false "your node has verified Bitcoin for itself" notification.** It could fire while the check was
  still running — reported here at 85%. The app asks the node for catch-up progress on a 10-second timeout, and
  the node is at its busiest doing exactly that work, so a slow answer is routine; a single timed-out reply was
  being read as "finished" rather than "ask again". An unreadable answer now decides nothing, and a genuine
  finish has to hold across several checks before the app says so. Nothing about a node's actual verification
  changed — only whether the app told the truth about it.
- **The history check is now visible without opening a panel.** Its progress only ever appeared inside
  BLOCKCHAIN SYNC, which is collapsed by default — so during the busiest hours of an install the screen said
  "LIVE solo mining" and nothing else, and there was no way to tell the check was still running short of going
  to look for it. The status line at the bottom now carries it alongside mining.
- **It tells you how much longer.** A percentage doesn't answer the question people actually have, which is
  when their computer stops being busy. Both the status line and the sync panel now show a running estimate
  ("~6h left"), and show nothing at all until the rate is steady enough to be worth stating.

## 0.1.66

**Desktop**
- **Setup now tells you how much it downloads.** It said the first sync "downloads and checks part of the
  blockchain" — which described what your node *keeps* (about 20 GB), not what it *transfers*. It actually
  pulls the whole chain, around 750 GB, checking every block since 2009 for itself before discarding what it
  doesn't need to store. That's a real cost to anyone on a metered or capped connection and it was only
  discoverable after the fact. Setup now states it up front, alongside why it's the price of your node
  verifying Bitcoin rather than trusting someone's summary of it, and explains that setup runs in two parts —
  mining starts within minutes, and the history check continues in the background for hours afterwards.
- **The sync panel explains the busy machine again.** The line saying the background check uses extra CPU and
  memory, and that your computer settles down when it finishes, was lost when the 0.1.65 layout fix compacted
  that strip — leaving the busiest stretch of the install with nothing explaining it.

## 0.1.65

**Dashboard**
- **Fixes the overlapping text in BLOCKCHAIN SYNC.** The "checking Bitcoin's history for itself" line added in
  0.1.64 was drawn on top of the panel's own sync status and progress bar, so the two printed through each
  other. It now sits in its own row below them.

## 0.1.64

**Desktop**
- **The app now tells you when your node is checking Bitcoin's history for itself.** A fast-start node loads a
  verified snapshot of the ledger and begins mining straight away — then spends the next several hours walking
  the chain from 2009 to confirm, for itself, everything it initially took on the snapshot's word. That happens
  *after* setup says "Ready", while you're already mining, and the app said nothing about it: your computer ran
  busy all day with no explanation, which reads as something being wrong. The BLOCKCHAIN SYNC panel now shows
  the progress and says plainly that mining isn't waiting on it and the machine settles down when it's done.
  A one-time notification marks the finish, because that's the moment the node stops assuming anything.

## 0.1.63

**Desktop**
- **Update checks no longer all arrive at once.** The first check on launch now waits a random 0–10 minutes.
  Launches cluster — people boot in the morning, and an update restarts every machine that took it inside the
  same couple of hours, leaving the whole fleet checking in lockstep afterwards. That produced a spike of feed
  checks and, right behind it, a spike of installer downloads. The recurring two-hour check was already spread
  out and is unchanged, and Help → "Check for Updates…" is still instant.
- **The app stops re-downloading proofs that can't change.** The dashboard's "verified releases" list and the
  running version's on-chain badge refresh every 30 minutes, and each refresh re-fetched every release's
  checksum file and timestamp proof from scratch — about 9 requests per cycle, forever, for answers that were
  settled. Confirmed proofs are now kept on disk and read from there. A proof is only treated as settled once
  it actually carries a Bitcoin attestation: a freshly published one is a pending calendar commitment that
  gets rewritten when it lands in a block, so caching it any earlier would pin "pending" permanently and hide
  the confirmation the refresh exists to catch.

**Build**
- CI actions moved to their current majors (`checkout` v4→v7, `setup-node` v4→v7, `setup-python` v5→v7,
  `github-script` v7→v9). Every release run was warning that these still target Node 20 and were being
  forced onto Node 24; that forcing is temporary, and a release workflow that stops running is a release
  we can't ship. Checked for the breaking changes each major introduced — none apply here: nothing pushes
  with the checkout token, no `packageManager` field to trip setup-node's auto-caching, no `pip-install`
  input, and no `require('@actions/github')` in the github-script step.

## 0.1.62

**Desktop**
- **A slow first RPC answer no longer costs you the fast start.** Right after boot, Bitcoin Core reports "done
  loading" but its first `getblockchaininfo` can still block for tens of seconds behind chainstate work. The
  app read that one slow answer as "nothing to do" and skipped the assumeutxo snapshot entirely — quietly
  putting a first-run user into a full sync from genesis, hours of extra wait with nothing on screen saying
  why. It now retries the probe before giving up.
- **The startup screen no longer goes quiet during the handoff.** Between "loading the chain" and the sync
  view there was a stretch — 40 seconds on a cold boot here — where the last message just sat there, looking
  frozen. That step now says what it's doing.
- **Dev runs no longer install a login item.** Running the app from source registered a startup item pointing
  at the bare Electron binary in `node_modules`, so every reboot launched a stray Electron welcome window
  alongside the real app. Development runs now skip the login item and clear any one an earlier run left.

## 0.1.61

**Desktop**
- **First-run setup now defaults to "Set one up for me."** The wizard used to pre-select "I already run a node,"
  so a new user who just pasted a payout address and hit Start landed on the bring-your-own-node path — the
  power-user option — and never got the managed node the app exists to provide. Managed is now the default; the
  wizard flips to "I already run a node" automatically when it detects one already running on this machine.
- **Node auto-detection now finds nodes that log in with an rpcuser/rpcpassword, not just cookie-auth ones.** On
  first run the wizard probes for an existing local node; previously it only recognized a node using Bitcoin
  Core's automatic `.cookie` login, so a node configured with an explicit `rpcuser`/`rpcpassword` looked like
  "no node found." It now also reads those credentials from a `bitcoin.conf` in the default data directory and,
  after a real connection succeeds, pre-fills the RPC fields so you just confirm and start. It never guesses —
  a candidate has to pass a live `getblockchaininfo` first; `rpcauth` hashes (unreversible) and nodes at a
  custom `-datadir` still need manual entry. (This also re-detects nodes an older notzero set up with
  `rpcuser=lottery`, which recent versions had stopped recognizing.)

## 0.1.60

**Dashboard**
- **If you run your own node, the dashboard leans on it instead of the public API.** The current block — the one
  the NEXT BLOCK, VERIFY, and your-ticket panels are built from — now comes straight from your synced node
  (which already knows it) rather than being fetched from mempool.space every 30 seconds. That's two fewer
  public-API calls per cycle, and the block actually updates *faster* (your node is checked every few seconds).
  The public demo, and a node that's still syncing, still use mempool.space as before. A bonus: with your node
  supplying the block, a mempool.space outage no longer even shows a notice — your dashboard just keeps working.
- **Only fetches the busy mempool data when you're actually looking at it.** The mempool detail — the projected
  blocks, the fee weather, the live transaction feed — is drawn only inside the MEMPOOL panel, so when that
  panel is collapsed the dashboard no longer keeps pulling it from the public mempool.space API every 30 seconds.
  If you run your own node, the "N pending" count comes straight from it, so a collapsed panel makes no external
  calls at all. Opening the panel loads everything on demand. (Together with the earlier change, a node user
  with the panel closed now makes only a couple of API calls per cycle instead of ten.)

**Desktop**
- **Clear path to fully uninstall.** Settings now has an "Uninstall notzero completely" note next to "Remove node
  & all data", spelling out the two steps to get back to before you installed — remove the node + data, then quit
  and remove the app the normal way for your system (drag to the Trash on macOS, Settings → Apps on Windows,
  delete the AppImage on Linux). Previously "Remove node & all data" left you at the first-run screen with the app
  still installed, which isn't the same as uninstalling.
- **Clearer status while your node is setting up.** During the initial blockchain sync the bottom of the screen
  used to read "practice mode — set up a node," which was both wrong (the app is setting one up for you) and
  overlapped the disk-usage readout. It now shows the real sync status ("syncing blockchain — NN%"), and the
  duplicate line that caused the overlap is gone until the node is ready.

## 0.1.59

**Node**
- **New nodes reach the point where they can mine much faster.** notzero's managed node fast-starts from a
  verified UTXO snapshot; that snapshot moved from block 880,000 to 935,000 — 55,000 blocks closer to the tip.
  For someone setting up for the first time that's roughly **8 hours instead of 25, and ~41 GB of block data
  instead of ~134** before mining begins (and the snapshot file itself is a touch smaller too). No change for
  anyone already set up. Existing installs on older versions keep working — the previous snapshot stays hosted.

**Dashboard**
- **Gentler on the public mempool.space API when it's under strain.** If mempool.space starts rate-limiting or
  erroring, the dashboard now backs off — waiting well beyond its normal 30-second cadence, and honouring the
  server's own "try again in N seconds" — instead of retrying every few seconds. (A regression from 0.1.58's
  faster-recovery change, which correctly sped up retries for a dropped connection but wrongly applied the same
  speed-up when the server was explicitly asking for less.) A genuinely unreachable host still recovers fast.
- **Lighter touch on the public mempool.space API.** Slow-moving figures — the bitcoin price, the 3-day average
  hashrate, and the next-difficulty estimate — were being refetched every 30 seconds even though they barely
  change minute to minute. They now update on the existing 5-minute cycle instead, cutting roughly a quarter of
  the requests the dashboard makes while it's open, with no visible difference. Live data (the chain tip and the
  mempool) still refreshes every 30 seconds.
- **The tagline sits properly under the title now.** The line under "₿ITCOIN LOTTERY" was close enough to touch
  the title's descenders; it now has room to breathe, with the quote below it moving down to match.

## 0.1.58

**Node**
- **Your node now runs Bitcoin Core 31.1.** A maintenance release from the Bitcoin Core project — bug and security
  fixes on top of 31.0, no new behaviour. If notzero manages your node, it picks up the new node software by itself
  the next time it starts: **your blockchain data is untouched and nothing re-syncs**, so it costs one short
  download and you carry on mining. Every downloaded copy is checked against a hash pinned inside the signed app,
  so a tampered or corrupted download is refused rather than run.
- **You can now see which Bitcoin Core you're running.** Settings and the NETWORK panel show your node's version —
  and it's read from the node itself, not from whatever notzero ships, so it's right whether the app manages your
  node or you connected your own. If you run your own node, that's the difference between assuming you're current
  and knowing it. Nothing in the app showed this before.

**Dashboard**
- **A dropped connection no longer blanks the whole app.** If mempool.space couldn't be reached — a wifi blip, or a
  laptop waking from sleep — the dashboard replaced *every* panel with a single error line, including the panels
  that never needed that site at all (your node, your ticket, the SHA-256 walkthroughs). Now the dashboard stays
  up: panels keep their last known values, and the outage is reported as a small notice in the top-left corner
  that also tells you how old the chain data is.
- **Faster recovery after sleep or a wifi drop.** While offline the app retries every few seconds instead of waiting
  out its 30-second cycle, and it refetches immediately when the network comes back or when the machine wakes —
  so opening the lid no longer leaves stale numbers (or a stale error) sitting on screen.

## 0.1.57

**Linux**
- **No more old copies piling up after updates.** On Linux, each in-place auto-update could leave the previous
  version's background process running — over many updates these idle leftovers accumulated and tripped Ubuntu's
  "obsolete binaries / relogin required" notice. On startup notzero now cleans up any leftover process from a
  prior version (identified precisely by its replaced binary — never the running app, node, or miner), so exactly
  one copy runs and the notice stays clear.

## 0.1.56

**Ambient view**
- **The heat now belongs to the block, not the whole screen.** Instead of the entire sea changing color as a block
  approaches, only the gathered sphere — the block being built — warms toward ember. The surrounding sea stays a
  calm cool blue, so the color actually means something and the forming block becomes the focal point.
- **Warmth bleeds into the nearby sea.** Transactions closest to the sphere pick up its warmth and fade back to
  cool as they drift into the deep — so a sprite gently warms as it nears the block and cools as it moves away,
  rather than the sea being uniformly cold.

**Dashboard**
- **The version no longer hides behind the ambient button.** The status line's version now clears the round
  ambient-view button in the bottom-right corner instead of sitting underneath it.

## 0.1.55

**Ambient view**
- **The sea changes color gently now.** As a block ages the swarm warms from cool blue toward ember, and after a
  block it eases back to cool. That shift used to happen in hard steps that recolored the whole field at once —
  now it glides through a continuous range, and it eases (instead of snapping) when a new block resets it.
- **Each transaction warms on its own schedule.** Rather than the whole field turning color in unison, every sprite
  now shifts at a slightly different time — some quicker, some slower — so the change ripples across the sea as a
  natural scatter instead of a single flip.

## 0.1.54

**Ambient view**
- **Captured transactions no longer dim.** A transaction pulled into the sphere used to draw at about half the
  brightness of the surrounding sea, so it visibly darkened the moment it was caught. Captured sprites now hold the
  sea's brightness, so they stay bright through the gather instead of fading as they join.

## 0.1.53

**Updates**
- **"Update Now" reacts instantly.** After choosing "Update Now," the dashboard used to sit still for up to a minute
  before the download status appeared — it only noticed once its next background refresh came around. Now the app
  pushes the status through immediately: the pill flips to **"Preparing update…"** the moment you press the button,
  then to **"Downloading update… X%"** once the download is underway. No more wondering whether the click registered.

## 0.1.52

**Node**
- **Your node now warns you if the network changes rules under it.** If Bitcoin Core detects that an unknown
  consensus rule has **locked in or activated** — a soft fork your current version doesn't understand — the
  dashboard shows a **"Network rule change detected"** banner and you get a one-time notification, so you know to
  update rather than silently mining under outdated rules. It reads Core's own signal (no per-proposal logic), and
  it deliberately ignores mere miner *signaling* that may never activate — it only speaks up on a real lock-in/
  activation. On desktop, clicking the banner checks for an update.

## 0.1.51

**Ambient view**
- **The deep feels alive and has depth now.** Overall brightness is up a notch, and the sea has real depth: near
  transactions sit steady and bright while far ones recede and slowly **breathe in and out of the dark**, so the water
  reads as deep rather than flat.
- **The sea stays populated when a block is found.** About **45% of the sea is now permanent background** that never
  gets pulled into a block, so the deep no longer empties out the moment a block forms.
- **Blocks form organically.** Instead of the whole sea flipping into the sphere on a single frame, the swarm now
  **streams in gradually** over the gather — you watch transactions join the block rather than blink into it.
- **Transactions resurface naturally.** After the sealed block sinks, fresh transactions return from **both the sides
  and the depths**, fading in on a slow, wide, randomized stagger — no more horizontal line of sprites popping in at
  the bottom.

## 0.1.50

**Updates**
- **The update now shows it's working.** After you choose "Update Now" (or click the update pill), the download used to
  be silent — the dialog closed and the pill just sat there, so it looked like nothing was happening and you might
  click it again. Now the pill turns into a live **"Downloading update… X%"** status with a progress fill, and it's
  **not clickable while downloading** so a stray click can't re-trigger it. It still installs and restarts
  automatically when the download finishes.

**Ambient view**
- **Reworked the block-found sequence.** When a block is found, the gathered transactions now *fuse* — their motion
  leaves persistent tails that build up and fill the sphere into a solid coin — then it locks and sinks: a smooth,
  eased descent (no jerk at the lock), travelling deeper and dimming as one solid disc as it recedes into the deep,
  rather than shrinking to a dot or thinning into gaps. The fill is soft-edged so nothing lingers as a halo when it
  collapses.

**Ambient view**
- **The OS's own screensaver no longer takes over the ambient view.** While the ambient view is showing, the app now
  tells the system the display is in use (`prevent-display-sleep`), so macOS's screensaver / display-sleep won't fire
  on top of it. Released the moment the view is dismissed. (Trade-off: the display won't auto-sleep while the ambient
  view is up — it *is* the screen activity.)

**Ambient view**
- **Removed the full-screen ambient glow — the "halo" is gone for good.** A soft screen-spanning glow (whether a
  gradient or a sprite) always bands into a ring and tints the corners on 8-bit panels, no matter how it's dithered.
  So it's gone: all light and color now come from the swarm's own localized sprites, and the black between them stays
  truly black on every display.
- **The background no longer shifts temperature with the swarm.** The trail-fade was tinting the whole abyss toward the
  swarm color as pressure built; now it's pure abyss, so only the sprites carry the cold→warm shift.

**Linux**
- **Fixed auto-start on Linux — it never actually worked.** The app relied on Electron's `setLoginItemSettings`, which
  is a no-op on Linux, so it never registered itself to launch on login (a reboot or system update left it not
  running). It now writes a proper freedesktop autostart entry (`~/.config/autostart`), using the AppImage's stable
  path, so mining resumes on login. Turn it off with the existing auto-start setting.

**Ambient view**
- **Reworked the glow to fix the "halo" ring (and undo 0.1.45's washed-out blacks).** 0.1.45 tried to dither the glow
  with additive grain, which lifted the black floor. That's removed. The ambient glow is now fainter and more diffuse
  with a gentler falloff, so it no longer bands into a visible ring on 8-bit panels, and the deep stays deep.

## 0.1.45

**Ambient view**
- **Fixed a trap when the OS screensaver/lock engaged over the ambient view.** If macOS's own screensaver or password
  lock came on top of the (always-on-top, full-screen) ambient view, on unlock it could be left stuck — Esc didn't
  reach it and it blocked ⌘-Tab. Now the view dismisses itself on any OS lock/unlock/sleep/wake event (which fire
  reliably where window `blur` doesn't), tears the window down forcefully (drops always-on-top, destroys it), and a
  **global Esc** dismisses it even if it has lost keyboard focus. It can no longer strand you.
- **Fixed the "halo" ring around the sphere on some displays.** The soft ambient glow is a large, faint radial
  gradient, which banded into visible concentric rings on 8-bit panels (notably the Intel Mac and 150% Windows). A
  faint dither grain now breaks up the banding so the glow stays smooth.

**Reliability**
- **The miner now self-heals if it hangs.** Until now the app only restarted the miner engine if it fully *crashed*;
  a hung miner (alive but no longer submitting tickets) would sit stalled until you noticed the "not submitting"
  warning and restarted the app yourself. A watchdog now restarts the miner automatically if it's been silent for
  too long while your node is synced — the same staleness check the dashboard's liveness pill already uses.

## 0.1.43

**Ambient view**
- **Fixed the sphere drawing off-screen on Retina / HiDPI Macs (and the "bottom-right bias" on 150% Windows) — the
  real root cause.** A `<canvas>` is a *replaced element*, so with only `inset:0` it renders at its full-resolution
  bitmap size — 2× too big on a Retina display, 1.5× on 150% Windows — pushing the sphere off the bottom-right.
  Pinning the canvas's CSS size to the logical size fixes it on every display. (This is what all the recent
  window-sizing changes were chasing at the wrong layer.)
- **Full-screen restored.** With the canvas bug gone, the ambient view goes back to true full-screen — covering the
  menu bar / Dock / taskbar — and the sphere stays centred.

**Ambient view**
- **A block now always forms from a visible convergence, never a coin popping from nowhere.** When a block lands, the
  whole swarm is recruited and rushes inward to gather into the sphere for ~0.9s *before* it locks into the coin — so
  even a block found early (or right after the last one, when it's mostly open sea) shows the transactions coming
  together first.

**Dashboard**
- **"Verified Updates" no longer looks empty right after an update.** The release list used to wait for your node to
  finish booting before it populated — a couple of minutes staring at what looked like "nothing verified." Now it
  shows a clear **"Checking recent releases against your node…"** message while it works, and populates immediately
  from each release's published on-chain proof (upgrading to node-confirmed once your node is answering).

## 0.1.41

**Ambient view**
- **Really fixed the sphere off-screen on scaled displays.** The action-safe approach in 0.1.40 helped but didn't fully
  land (Windows recentred toward the bottom-right; the Intel Mac still clipped) because Electron's renderer mis-reports
  `window.screen` on those displays, so the view couldn't reliably detect the visible area. The ambient window now
  skips the fullscreen call entirely and is sized to the display's logical bounds (which the main process reports
  reliably) — a window that size simply cannot exceed the screen, so the sphere always centres. Trade-off on macOS:
  the menu bar (and Dock, unless auto-hidden) stay visible as a thin strip instead of full-screen immersion.
- **Fixed a block occasionally solidifying twice** (two spheres condensing into the coin at once). The node poller is
  `async` on a 4s timer; a slow fetch could let two polls overlap, both see the same new height, and land the block
  twice. Polls are now serialized (no overlap) and a duplicate height can never solidify the same block again.
- Added a **tray menu → "Ambient View (Debug Numbers)"** item that opens the view with an on-screen size readout —
  a one-click way to diagnose a display, no config editing.
- Added a **tray menu → "Ambient View (Immersive test)"** item — a candidate way to hide the menu bar / Dock without
  the fullscreen call that over-sized scaled displays (it raises the window level instead, which can't change the
  size). Opens with the size readout so the sizing can be confirmed; Esc, ⌘-Tab, and a 2-minute auto-close all exit.

## 0.1.40

**Ambient view**
- **Fixed the sphere going off-screen on scaled displays** (Intel Mac at a scaled resolution, Windows at 150%). On a
  scaled/HiDPI display, full-screen can hand the page a canvas *larger* than the visible screen — the drawing anchors
  top-left, so the excess spills off the bottom-right and the sphere lands off-frame. The view now borrows the analog-
  TV idea of an **"action-safe" area**: it pins its stage to the *visible* screen (`window.screen`), centres on that,
  and keeps the sphere within a safe inset — so it can never be drawn past the edges, on any display or aspect. The
  whole composition is also **scaled down** a touch to sit comfortably inside the frame. (Set `ambient.debug: true` in
  config for an on-screen size readout if you ever need to diagnose a display.)
- **Lock-on-wake no longer triggers a scary "wants to control System Events" prompt by default.** On macOS the lock
  now simply sleeps the display (which locks if your Mac requires a password after sleep) — no permission prompt. A
  new **"Force the lock screen"** option (off by default) uses the ⌃⌘Q shortcut for a guaranteed lock, and only that
  asks for the one-time macOS permission. Windows and Linux are unchanged — they lock cleanly with no prompt.

## 0.1.39

**Ambient view**
- **Fixed low-res/fuzzy rendering with the sphere off-screen on some displays** (notably the native screensaver at
  certain resolutions). A missing viewport tag let the canvas render at a smaller logical size than the display and
  scale up — bigger, blurry sprites and mis-placed geometry. Now it renders at the display's true size, and the
  "your attempt" cluster is clamped so a narrow/laptop aspect can't push it off-screen.
- **Sprites scale with the display** so the swarm holds a consistent apparent size, instead of looking oversized /
  chunky on low-resolution or scaled displays.

**Dashboard**
- **The "feel the odds" quote no longer conflates leading zeros with coin-flips.** A coin-flip is one hash *bit*;
  each leading zero in the hex you see is *four* bits, so "count the zeros" and "~79 flips" were off by 4×. Reworded
  to keep both layers straight: every heads is a bit, every four-in-a-row is one leading zero.

## 0.1.38

**Ambient view (new)**
- **An idle screensaver, driven by your own node.** After a few minutes idle, notzero can show a full-screen
  ambient view: **The Deep** — transactions rise from the mempool, gather into a block, and a coin (coloured by the
  real block hash your node just verified) sinks into the deep — or a **Matrix rain** of the live tip hash. Turn it
  on in Settings, with an idle delay, a style picker, and an optional "lock the screen when it wakes." Launch it
  anytime from the dashboard button or ⌘⇧A; press Esc (or move the mouse) to exit.
- Your best-ever near-miss shows as a faint second gathering off to the side — an honest picture of how close
  you've come, without overselling it.

**Node**
- The node bridge now publishes the tip block hash (`bestblockhash`), used to colour each minted coin.

## 0.1.37

**Dashboard**
- **The "block mined" banner no longer overlaps the mempool labels.** When a new block was found, the green
  "⛏ block #… mined" announcement in the MEMPOOL panel landed on top of the "backlog · … sat/vB" row beneath the
  title, smearing both. It now sits on its own line (taking over the fee explainer's row while it shows), clear of
  the labels below.
- **The blockchain train shows the full block height again.** The blocks in the sync/conveyor view labelled their
  height mod 100000, so a tip of 957781 rendered as #57781 — looking like a stale chain 900000 blocks behind the
  real one. They now show the full height, matching the network number.
- **"Preview a block" always shows something now.** It only animated inside the MEMPOOL/SYNC panels — and the sync
  half needs the node at the tip — so pressing it while scrolled away, with those panels closed, or mid-sync did
  nothing. It now always opens the MEMPOOL panel and scrolls to it, so the block-mined harvest is visible wherever
  you are.
- **The fixed top controls no longer overlap panel text when scrolled.** "Preview a block / a win" (top-right) and
  the motion / text-size controls (top-left) sat directly on top of whatever panel had scrolled up behind them.
  They now have a scrim, like the footer, so they stay readable and clear of the content.
- **The "N peers" label no longer overlaps the sync warning.** While the node was catching up, the peer-arch label
  sat on top of the "your computer may warm up…" line. The arch now drops a row while syncing so the two are clear.
- **Node-startup messaging reads as "working," not a to-do.** While your managed node was still starting, the
  dashboard said "start your node (bitcoind)" and "no peers connected" — implying you had to do something, for a
  node the app runs itself. It now shows "starting your node…" / "connecting to the Bitcoin network…" with an
  animated indicator, so it's clearly working, not stalled. (Bring-your-own-node keeps a gentle "waiting for your
  node" variant.)
- **Node status is consistent across panels during startup.** BROADCAST, the miner pill and the footer no longer
  say "node offline / not submitting / node syncing / check your node" while SYNC shows the node still starting —
  in managed mode they all agree on "starting" until it's actually up.
- **The dashboard now narrates what your node is actually doing.** Instead of a generic "starting," managed setup
  shows the real phase from the node itself — "Downloading Bitcoin Core," "Loading the verified snapshot 42%" (with
  a progress bar), "Syncing the blockchain" — and if setup fails, it says so ("Your node hit a snag") with the
  reason, instead of looking stuck forever. The phase also shows in the top pill and footer.

**Desktop**
- **No more false "node offline?" after a reboot.** The on-chain update check ran the instant the app launched, so
  if bitcoind was still starting it stamped VERIFIED UPDATES with "not checked — node offline?" even though the
  node came up moments later. The first check now waits (up to 5 min, with backoff) for the node to answer RPC
  before running; the periodic re-checks are unchanged, so a genuinely offline node still reports honestly.

## 0.1.36

**Dashboard**
- **The closeness panel stays readable on smaller screens.** On a narrow window or a low-resolution display, the
  hash row could run into the description text on the right — or squash into an unreadable smear. Now the hash
  trims with a "…" when there isn't room (always keeping the leading zeros and the labels clear) and still shows
  in full when the window is wide.
- **"Verified updates" wording now reads right on every OS.** The update-verification explainer referred to the
  macOS `.dmg` file for everyone; it now just says "the app," so it's accurate for Windows and Linux users too.
- **Small polish:** the closeness panel labels its "bits" figures consistently — the live stats line and the
  best-hash summary now both show the unit instead of a bare number.

## 0.1.35

**Desktop**
- **macOS: auto-updates install cleanly again.** An update would download but then hang on "installing" —
  the app never fully quit, so the installer couldn't swap in the new version and you had to force-quit and
  relaunch. Fixed: the app now quits properly when installing an update. *(One-time note for macOS: updating
  **from 0.1.34 to 0.1.35** still needs a manual quit — fully **Quit** the app with ⌘Q (not just closing the
  window, which keeps it running), then reopen; from 0.1.35 onward, updates install on their own.)*

## 0.1.34

**Dashboard**
- **Odds you can feel.** Your best hash and the target are now shown as *coin-flips* — each leading zero in the
  hash is one more heads landing in a row — and as how often a hash that good turns up on your machine (once a
  month, once a decade, and so on), right alongside the exact 1-in-N. A win comes out to about 79 heads in a row.
  A new rotating line invites you to flip a real coin and count your streak.

## 0.1.33

**Desktop**
- **Update notices are calmer — the pill, not a popup.** An available update just lights the in-app "update
  available" pill (top-right); it no longer pops an unsolicited dialog while you're working. Clicking the pill
  still shows the release notes with an Update / Later choice, and the notes no longer appear **twice** (once at
  the notice and again after updating) — you see them once.
- **macOS: the window remembers its size + position.** Closing the window now *hides* it (the app keeps mining in
  the dock) instead of destroying it, so reopening from the dock restores exactly where you were — same size,
  same position, same scroll — instead of a fresh default-size window.
- **Mining no longer stalls on a flaky IPv6 connection.** On some networks the route to the public block API
  (mempool.space) over IPv6 silently black-holes — the miner would wait out a long timeout on every call and
  fall minutes behind, occasionally skipping a block's ticket entirely. The engine now prefers IPv4, and in live
  mode it triggers each attempt off **your own synced node's** tip instead of the public API — so a slow or
  broken external route can't delay the one thing that matters. A public-API hiccup now only affects the
  supplementary price/stats display, never the ticket.

**Dashboard**
- **Your best hash shows its exact odds.** The closeness panel used to round rarity to whole zero-bits, so the
  figure only moved in 2× jumps. It now shows the exact 1-in-N for your specific best hash — e.g. *1 in 176*
  rather than a bucketed *1 in 128* — next to the true odds of an actual win, and the "new best" toast carries
  the exact odds too. Framed as a record you've set, not progress toward a win (every ticket is an independent
  draw).

## 0.1.32

**Desktop**
- **A bad build can't strand you silently.** Layers of protection after the 0.1.30 startup-crash incident:
  (1) the release pipeline now **launches the packaged app in CI** and refuses to publish if it doesn't start
  cleanly — plus a static check that every required module is actually bundled; (2) the optional on-chain
  update-verification module loads **defensively**, so a missing/broken optional file degrades to "unverified"
  instead of crashing; (3) if startup ever fails anyway, the app shows a local **"reinstall the latest version"
  page** instead of dying with no explanation.
- **Linux: relaunching no longer piles up stray processes.** A second launch of the tray-resident app now
  hard-exits immediately instead of leaving an orphaned AppImage launcher behind. Those accumulating shims were
  what tripped the system's "obsolete binaries / relogin required" notice.
- **Linux: the "what's new" dialog fits the screen.** Its Update/Later buttons no longer fall off the bottom when
  the release notes are long — the notes are capped to a screen-safe length (with "See Full Notes"), the same fix
  the macOS dialog already had. (Linux GTK dialogs don't scroll a long body, just like macOS; Windows does, so
  it's unchanged.)
- **macOS: fixed the garbled app icon.** The icon rendered as colour noise in Finder and System Settings ›
  Notifications on Apple Silicon — electron-builder's PNG→icns conversion was mangling it. The app now ships a
  native `.icns`.

**Dashboard**
- **VERIFIED UPDATES reads clearly while a proof is still settling.** A freshly-installed version now says
  *"installed & verified — its Bitcoin timestamp is still confirming"* instead of a bare "pending" (which looked
  like the update itself wasn't verified). Once anchored, each release shows its Bitcoin block **plus a live
  confirmation count** (chain tip − the anchor block). In the animation, the stamped block is marked **🔒 locked
  in a block from the moment it's on-chain** — immutable immediately, *not* gated on a confirmation threshold —
  with its confirmation depth beside it (each new block on top just buries it deeper).

## 0.1.31

**Desktop**
- **Hotfix — 0.1.30 crashed on launch.** 0.1.30 shipped without `ots-verify.js` in the packaged app, so it failed
  immediately at startup (`Cannot find module './ots-verify.js'`) on every platform. 0.1.31 bundles it. If you're
  stuck on a crashing 0.1.30, download 0.1.31 from [getnotzero.com](https://getnotzero.com) — a crashed install
  can't auto-update itself. (Also hardened the release workflow so the changelog-publish step can no longer trip
  `pipefail`, which had skipped the on-chain checksum anchoring for 0.1.30.)

## 0.1.30

**Desktop**
- **Updates verified against your own node.** Before installing an auto-update, notzero checks the download's hash
  against the release's `SHA256SUMS` and confirms that checksum file is anchored in a Bitcoin block your node
  validated (OpenTimestamps) — it installs on a checksum match, shows on-chain status when available, and only
  blocks a definitive mismatch. The VERIFIED UPDATES section shows the live status **and a history of recent
  releases** — each re-confirmed against your node (verified on-chain · block N · pending · mismatch).
  electron-updater's signed feed stays the baseline.
- **Release-notes dialog fits the screen (macOS).** The "what's new" dialog no longer grows past the screen on
  smaller Macs — where the buttons could fall off the bottom out of reach. Long notes are capped to a screen-safe
  length (with "See Full Notes" for the rest) and render cleanly without stray markdown.

**Dashboard**
- **Adjustable text size.** A new A−/A+ control (top-left, next to the motion toggle) scales the whole dashboard
  up or down and remembers your choice — easier reading on any display, without hunting for browser zoom. The app
  opens a touch larger by default.
- **Clearer hash walk-throughs.** THE CHURN and several panels got readability and spacing polish: each step's
  explanation now holds long enough to read (then clears as it scrolls out), rows stay put instead of jumping, and
  every result slides cleanly into the running hash state.

## 0.1.29

**Verification**
- **Verify your download against Bitcoin.** Every release now publishes a `SHA256SUMS` and timestamps it onto the
  Bitcoin blockchain (OpenTimestamps, from the release pipeline — no wallet or fee on our side). A new
  [getnotzero.com/verify](https://getnotzero.com/verify) page walks through checking a download's hash and
  confirming it against that immutable on-chain record — ideally against your own node, which needs only block
  headers, so the pruned node notzero already runs is enough. The one moment of risk is your first download;
  verify it once.

**Onboarding**
- **"New to Bitcoin? No wallet yet?" help.** The setup wizard now has an expandable helper under the payout
  field for total newcomers — what a wallet/receive address is, three steps to get one, and self-custody +
  seed-phrase safety — linking to a new plain-language [getnotzero.com/wallet](https://getnotzero.com/wallet)
  page (explains wallet types, the "never share your recovery phrase" rule, and points to a neutral wallet
  chooser). Non-custodial throughout: we only ever want your public receive address.

**Dashboard**
- **VERIFIED UPDATES panel.** A new section animates how the app trusts an update: a new version → its SHA-256
  fingerprint → committed in a Bitcoin block → confirmed by your own node. Only block headers are needed, so the
  pruned node you already run is enough. The visual companion to the new
  [getnotzero.com/verify](https://getnotzero.com/verify) page.
- **THE CHURN: each mix step's output stands out.** The result ("= …") row of every mix step now gets a
  neutral white outline + soft glow, so the output pops without changing the lane colours (teal = from e,
  violet = from a, gold = the sums, green = the new registers).
- **Tidier top level + clearer registers.** MERKLE TREE, THE AVALANCHE, VERIFY THIS BLOCK, and INSIDE THE HASH
  (with all its deep dives) now nest under **HASH BUILD** — so the entire hashing deep-dive folds into a single
  top-level row (collapsed by default). Two-level nesting: HASH BUILD's children indent one step, INSIDE THE
  HASH's dives another.
  And the a–h registers in INSIDE THE HASH each get a defined boundary box (both the 8-register strip and the
  64-round matrix), so it's clear where one register ends and the next begins.
- **THE AVALANCHE.** A new panel showing *why* a hash is unpredictable: flip one bit of the nonce and ~half of
  the 256 output bits change (real double-SHA-256 — before/after, with the flipped bits cascading in gold and a
  live counter). Drives home "there's no aiming — change the nonce and the hash leaps somewhere completely new";
  guess-and-check is the only way.

**Desktop**
- **In-app "update available" pill.** When an update is pending, a persistent gold pill shows in the dashboard
  (top-right) — click it to check + get the what's-new / install choice. No longer just a missable OS
  notification. And the notification now fires **once per version** (persisted across restarts) instead of on
  every 2-hour check — the pill carries ongoing visibility, so no more repeat nags.

## 0.1.28

**Desktop**
- **Release notes / "what's new."** Updates no longer install silently: "Check for Updates" (and notify-only
  when the window is open) shows a dialog with the changelog *since your version* and **Update Now / See Full
  Notes / Later**. After an auto-update, the next launch gives a one-time recap of what changed — with a new
  **Settings → "Show what's new after updates"** toggle. **Help → Release Notes** and a Settings link open the
  new [getnotzero.com/changelog](https://getnotzero.com/changelog) page. Users who skip releases see *every*
  version since theirs, not just the latest. Repeat notify-only notifications are deduped to one per version.

**Mining**
- **Do-whatever-it-takes block submission.** A won block is now pushed through **two gateways at once** from the
  first instant: the node's `submitblock` RPC *and* a direct **P2P broadcast** fanned out in parallel to ~25
  well-connected nodes (your node's own peers first, then the DNS seeds) so it reaches the big miners in ~1–2s.
  If the node RPC keeps failing, a background worker hammers both — RPC retries fast-early and capped at 30s;
  P2P re-pushed to fresh peers every ~45s — and independently confirms via a public explorer,
  until the block lands, the node reports a duplicate, or another block fills the height. Resumes on the next
  launch if the app crashed mid-retry; the found block is still written to disk first so it can never be lost.
  Previously a failed submit only saved the hex for **manual** resubmit — useless for an unattended miner in the
  ~10-minute window. (Opt out with `"p2p_fallback": false` in config.)

**Dashboard**
- **BROADCAST panel.** A live "if you win" view: your miner at the hub with the block radiating out to the
  network (major pools labelled) via your node's peers *and* a direct P2P push, as a sonar wavefront — your
  directly-connected peers light first (instant), then gossip carries it outward, and on an actual win it flips
  to a gold "BLOCK FOUND — broadcasting" burst. Real readiness badges — node sync state + live peer count
  (`getpeerinfo`), and "Direct
  P2P: armed" — so you can see at a glance that a win would go out instantly. Ties together the do-whatever-
  it-takes submission work.
- **VERIFY THIS BLOCK.** A new panel that independently recomputes a real recent block's proof-of-work
  in-browser and shows the three checks a node runs turn green: double-SHA-256 of the 80-byte header matches
  the block's hash, the hash is below the difficulty target, and the merkle root rebuilt from every txid
  matches the header — no trust required. Closes the loop with HASH BUILD, MERKLE TREE, and YOUR CLOSENESS.
- **Best-match odds.** YOUR CLOSENESS now shows the true 1-in-2ⁿ rarity of your best hash (e.g. "7 bits ·
  1 in 128") on the best row and in the ◆ best / ● you hover tooltips, framed against the target ("a win is
  1 in ~10^N").
- **Win celebration — stages + clearer dismiss.** The full-screen win now shows your block's journey as an
  animated stepper (FOUND → SUBMITTING → CONFIRMING n/6 → CONFIRMED), and "preview a win" walks through it
  so you can see the whole flow. Added a visible "✕ close" (it already dismissed on any click).
- Fixed THE FOLD hash chip overlapping the box during the mid-slide keyframe.

## 0.1.27

**Dashboard**
- **THE FOLD** — a new animated panel (under INSIDE THE HASH, after THE CHURN) showing how SHA-256 digests a
  message longer than its 256-bit output. A "64-round machine" slides along the message, eating one 512-bit
  segment at a time; the box has two rows (top = the incoming segment, bottom = the state), the segment drops
  into the state and churns, then the box slides right **leaving the hash** — which slides into the next box as
  its new bottom row, so the previous hash literally becomes the new constants. Includes **play / pause /
  step** transport (like THE CHURN) with non-linear pacing that holds on each readable step.

## 0.1.26

**App**
- **Auto-update opt-out.** A new Settings toggle, *"Install updates automatically"* (default on). Turn it off
  and notzero switches to **notify-only**: it tells you when a version is available but never downloads or
  installs on its own — you install it yourself from **Help → Check for Updates**. For the security-conscious
  who'd rather not have code auto-run from a server; everyone else keeps getting fixes automatically.

**Website**
- The *"The Mac app is signed & notarized by Apple"* trust line now shows to **all** visitors (it was hidden
  for Windows/Linux), scoped clearly to the Mac app and worded so a non-Mac reader isn't misled that their own
  download is signed.

## 0.1.25

**Dashboard**
- **Plain-English explainers on the MEMPOOL and NETWORK panels.** A live one-liner turns the numbers into the
  mechanism behind them: why the backlog sets the fee (*"cheaper txs wait for it to drain"*), and why more
  hashpower means higher difficulty, not faster blocks. Derived from the data already shown — mechanism only,
  no prediction or price commentary.
- **New MERKLE TREE section** — how every transaction folds into one root by hashing in pairs, with the step
  people trip on made explicit: two 32-byte hashes are *concatenated* into one 64-byte string, then hashed.
- **Block-time distribution in NEXT BLOCK** — a histogram of recent block intervals (per-bar minute labels + a
  live "you are here" marker) showing block times are memoryless: 10 min is an average, not a schedule.
- **Block chaining in INSIDE THE HASH** — a strip showing a longer message runs the same churn once per 512-bit
  block, each starting from the *previous* block's output (the Merkle–Damgård fold), not the constants.
- **Hover tooltips on the MEMPOOL blocks** — size, tx count, and miner, plus why a block is taller than its
  neighbor (height = data size; space is capped ~4M weight, so fullness tracks demand).

**App**
- **A clear "Installing update" screen when an update applies.** Auto-updates used to only fire an OS
  notification, then quit + relaunch — which, if notifications were off, looked like a crash. The window now
  shows a full-screen **"Installing update — notzero is restarting… mining resumes automatically"** overlay
  (with the target version) before it relaunches, independent of notification permission, and waits a beat
  longer (6s) so it's readable.

**Security / build**
- **The pinned Bitcoin Core download hashes are now verified against Core's PGP-signed SHA256SUMS in CI.** The
  managed node already refuses to run any bitcoind that doesn't match a SHA-256 pinned inside the signed app;
  a new required release gate (`scripts/verify-core-pins.cjs`) confirms those pins match Core's builder-signed
  checksums, so a mistyped or tampered pin can never ship.
- **Fail-fast on an incomplete assumeutxo snapshot download.** A dropped/partial 10 GB snapshot download is now
  caught by an exact size check *before* it's loaded, with a clear "syncing normally — reopen to retry"
  message, instead of a cryptic failure deep inside Core's load. (Core still validates the contents itself.)

## 0.1.24

**App**
- **New app icon** — a bigger, higher-contrast ₿ that stays legible at small sizes (menu bar, notifications,
  System Settings), where the old one read as a dark blob.
- **Settings: "Send test notification" button** — fires a real OS notification so you can confirm delivery (and
  trigger the macOS permission prompt). If your OS reports notifications aren't available, it says so.
- **Saving settings no longer looks like it disconnects you.** Saving restarts the miner + bridge, and for a
  few seconds the dashboard showed a scary "no node connected." It now holds the last-good state and shows a
  calm **"reconnecting to your node…"** for a short grace window (the panel, status pill, and footer), then
  fills back in once the bridge reconnects.

**Linux**
- **Closing the window no longer quits — it keeps mining.** The Linux build now hides to a system tray on
  close (matching macOS's dock and the Windows tray) instead of stopping. Reopen from the tray, or just launch
  the app again; **Quit** from the tray to actually stop. On desktops that hide the tray (e.g. GNOME without
  the AppIndicator extension), a one-time notification tells you it's still running so it doesn't look like the
  app vanished. (Falls back to quit-on-close only if no tray could be created at all.)

## 0.1.23

**Dashboard — a full, animated walk through one SHA-256 round**
- **THE CHURN** — watch a round get built live, one operation at a time: each register is read in (its source
  blinks, then its row fills), the operation runs (rotate / XOR / choose / majority / add — shown bit by bit,
  with carries), the result scrolls up into a "store" of intermediate values (Σ1, Ch, T1, Σ0, Maj, T2), and
  spent values scroll out. It's a read → operate → store flow you can pause, step through operation by
  operation, and slow down (speed pill: ¼×–4×). The register grid scrolls a row per round so you can watch
  the message spread through a–h.
- **ONE STEP · Σ1 / Ch / Maj** and **ONE ROUND** — roomier, clearer worked examples of each operation on real
  round-0 register values.
- The whole **INSIDE THE HASH** deep dive (previously lab-only) is now on by default.

## 0.1.22

**Dashboard — a "how a hash works" explainer, plus fixes**
- **INSIDE THE HASH** — type anything and watch what a computer actually does to turn it into a 256-bit hash:
  your text → bits → padded 512-bit block → 64 rounds of mixing (the whole state scrambles) → the hash.
- **BIT OPERATIONS** and **ONE ROUND** — readable, labeled panels with worked examples; the four bit ops are
  boxed so they don't read as a pipeline, and ONE ROUND shows the round's registers and math on real values.
- **YOUR TICKETS** — cap the graph at ~100 blocks so long sleep gaps don't stretch it endlessly (a longer
  record is still kept on disk), and **hover tooltips** on the ticket bars + the odds-map "you" marker.
- **Fixed the "not submitting" false alarm** — a genuinely slow block no longer trips the warning; it only
  fires when your ticket is actually stale relative to the chain tip advancing.

**Miner**
- Grow the stored ticket record (→ 1000) so the closeness / odds-map cloud is seeded richer.

## 0.1.21

**App — don't let the managed node fill the disk**
- **Delete the assumeutxo snapshot file after loading it.** The ~9.8 GB `utxo-<height>.dat` is read exactly
  once by `loadtxoutset`; it was being left behind forever. On one shared box that dead weight (plus
  assumeutxo's temporary dual chainstate) filled the disk to 100% and crashed the node. Now deleted right
  after a successful load, and any leftover is swept on the next start (fixes existing installs on update).
- **Disk-space guard.** Skip the ~10 GB snapshot download if there isn't ≥14 GB free (fall back to normal IBD
  instead of filling the disk), and if free space ever drops below ~2 GB while running, **pause the node
  cleanly** with a clear message rather than letting bitcoind hit 100% — a full disk can corrupt the
  chainstate and take down everything else on the machine. A paused node just needs space freed + a restart.

## 0.1.20

**App**
- **Node startup no longer fails on a slow restart.** Reloading the block index + mempool + resuming
  assumeutxo validation after an update can take minutes; the wait went from 90s to 300s and now shows elapsed
  time instead of freezing on "Starting…" then failing.
- **No more "Cannot obtain a lock … already running."** A retry could launch a second bitcoind over the
  first's datadir lock — the app now stops any leftover bitcoind (and waits for the lock to release) before
  every launch.
- **Safer node-error dialog:** "Try again" is now the primary, auto-focused button; the destructive "Remove &
  start over" (which wipes the node and re-syncs) is demoted to a quiet secondary.

**Dashboard — learn how hashing works**
- **INSIDE THE HASH** — a live, from-scratch SHA-256 shown as a 4-stage pipeline (your typed message → bits →
  padded 512-bit block → 64 rounds churning the 8 registers → the hash). Type anything and watch it re-hash.
- **ONE ROUND** — the exact fixed recipe every round runs (Σ0/Σ1, Ch, Maj, +K +W → the two new registers).
- **BIT OPERATIONS** — the four atomic ops (rotate, XOR, AND, add) on 32-bit words.
- Message-bits view wraps to multiple rows (see more without shrinking the squares); the padding stage is
  labeled as the fixed, non-random recipe it is.
- **Odds map** flags the luckiest recent network winner ("beat target by +N bits") when it lands visibly past
  the target line.

## 0.1.19

**App**
- **Fixed mining stalling on 0.1.18 (all platforms).** The CI-built miner shipped without a CA-certificate
  bundle, so its `mempool.space` calls failed SSL verification ("unable to get local issuer certificate") and
  the poll loop stalled before submitting — the pill showed "not submitting · last ticket …h ago." The miner
  now uses `certifi` for its trust store (bundled by PyInstaller), and the release workflow installs `certifi`
  so every build includes it.

**Dashboard**
- The footer no longer claims "LIVE solo mining" when the miner is synced but hasn't submitted a ticket in
  over 20 minutes — it shows "miner not submitting (last ticket …)" instead, matching the top status pill.

## 0.1.18

**Dashboard**
- **No more "jumping" when the node briefly falls behind.** The mining panels now only collapse during the
  *initial* sync; after the node has caught up once, a transient desync (sleep / chainstate flush) keeps every
  panel in place and the sync panel shows "catching up" inline — no reflow.
- **YOUR TICKETS shows downtime gaps as real empty space.** The timeline now places one slot per block height,
  so missed blocks render as actual gaps instead of a compressed "⋯N" marker; participation markers appear only
  at heights where a ticket was entered.
- **Fixed an overlapping label in the sync panel** — the "assembling" text no longer runs into "network mining"
  (most visible on Windows, with its wider fonts).

## 0.1.17

**App**
- **Fixed the dashboard "blinking" after an in-place update.** An old engine process orphaned by the update
  kept writing `node.json` (without the new fields), fighting the new bridge. Now the bridge claims a
  single-writer **lockfile** (a superseded instance exits), and the app **reaps stale engine processes** on
  startup — so exactly one bridge writes `node.json`.
- **"Caught up" no longer flaps to "not connected" during post-sync flushes.** An RPC **timeout** (node alive
  but busy, e.g. a chainstate flush on a slower disk / Intel Mac) was treated like the node being down. It's
  now distinguished from a real connection refusal, and the last-good "synced" state is held through the flush.

**Dashboard**
- **YOUR TICKETS now separates participation from performance.** A consistent **ticket marker** under each bar
  means "a ticket was entered" (so a weak `z=0` hash is never mistaken for a gap); the **bar** is purely hash
  strength. Marker colour shows submit state: amber = normal, green ★ = won & accepted, **red ⚠ = won but
  `submitblock` failed** (saved for manual resubmit) — the one case where "not submitted" critically matters.
- **A "caught up — now mining" moment** when sync completes, instead of the dashboard silently reflowing and
  jumping to the top.

## 0.1.16

**App**
- **"New best" notifications now speak in bits, not just whole leading-"0"s.** The miner takes one attempt
  per block, so your best creeps up bit by bit over days; the alert now fires on each zero-bit gained and
  reads like the dashboard gauge — *"Your closest hash yet: 1 leading "0" (+3/4 toward the next)."* Still
  gated by the **Show notifications** toggle; stays quiet below the first whole "0".
- **Fixed phantom "new best" alerts.** When the node went unreachable past the bridge's grace window
  (typically laptop sleep/wake), `node.json` arrives with no miner data and the notifier read the missing
  best as 0 — then re-fired "new best" the instant the real value reappeared. It now only advances the
  baseline when real miner data is present (`best` is monotonic upstream, so this is safe).

**Dashboard**
- **Nibble gauge under the best hash** — four dots beneath the first non-zero hex char show bit-level
  progress toward the next leading "0" (`zero_bits % 4` filled), the resolution that whole-"0" counts hide.
  The best row also spells it out: *"1 zero · 7 bits (+3/4 to next)."* The closeness panel grew slightly to
  make room below the gauge.

## 0.1.15

**App**
- Status pill: moved up so it no longer overlaps the title; and when the node is synced but there's no
  ticket timestamp yet (e.g. just after an update), it shows "submitting · mining the current block"
  instead of a misleading "not submitting · last ticket —".
- Settings: a **Show notifications** toggle (master on/off for all mining notifications).
- Notifications: **debounce node sync changes** — a brief drop/recover no longer notifies; the
  "out of sync" / "synced" notice only fires once the new state has held ~5 min (a blip that recovers
  within a block doesn't threaten one hash per block).

## 0.1.14

**App**
- **Mining notifications** — native OS notifications for the events that matter, fired from the main
  process so they arrive even when the window is closed: 🎯 block won (confirmed), 📈 new leading-"0"
  milestone, ✅ node synced / ⚠️ node catching up. Each gated by its existing `notify_*` setting (these
  were config-only leftovers from the legacy Swift app — now actually wired up).
- **Auto-start on login** — the app now registers a per-user login item so mining resumes after a reboot.
  It launches into the tray (mining starts headless; open the window from the tray). **Off via a new
  Settings toggle** ("Start automatically when I log in").
- **"Submitting tickets" status pill** at the top of the dashboard — 🟢 submitting (with a *last ticket Xm
  ago* timer) · 🟡 getting ready (syncing %) · 🔴 not submitting (stalled or node offline). No more wondering
  whether it's actually working.
- **Intel Mac fan** — the managed node now caps script-verification threads (`par=2`) on Intel Macs so the
  one-time assumeutxo background validation stays cool and quiet.

**Website**
- Don't show the "signed & notarized by Apple" line to **Windows/Linux** visitors — only the Mac build is
  notarized (Windows/Linux ship unsigned, no paid cert).
- **Downloads counter** is hidden until it reaches **500** — a low count reads as anti-social-proof.

**Build / infra**
- Windows + Linux release scripts (`release-win.ps1`, `release-linux.sh`) with versioned, cacheable
  installer artifacts + stable website aliases (mirrors `release-mac.sh`).

## 0.1.13
- Fix the confusing "new best" toast — consistent units (leading-"0" count vs. zero-bits no longer mixed).

## 0.1.12
- Cap dashboard render CPU (30 fps, throttle when unfocused) and add a **motion: off** mode — fixes the
  high CPU / fan on Intel Macs.

---

[a **spiralocean** project](https://spiralocean.com)
