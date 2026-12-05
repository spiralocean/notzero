#!/usr/bin/env python3
"""Every mined block carries the notzero marker, custom tag or not — it is how other copies of the app find a
win on-chain. A custom tag used to replace it. Offline — no node, no network.

    python3 tests/test_coinbase_marker.py
"""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from lottery_miner import COINBASE_MARKER, build_coinbase_transaction, coinbase_tag_bytes  # noqa: E402

M = COINBASE_MARKER
CASES = [
    ("", M),
    ("   ", M),
    ("hi mom", M + b"hi mom"),
    ("/BitcoinLottery/0.1/getnotzero.com/", M),               # the old default, pasted: not doubled
    ("/BitcoinLottery/my-rig/", b"/BitcoinLottery/my-rig/"),  # their own variant keeps the detection marker
]


def main():
    fails = []
    for tag, want in CASES:
        got = coinbase_tag_bytes(tag)
        print(f"  {'✓' if got == want else '✗'} {tag!r} → {got!r}")
        if got != want:
            fails.append(tag)
    # the marker survives consensus trimming even with an over-long message (scriptSig ≤ 100 bytes)
    tx = build_coinbase_transaction(959666, 312500000, b"\x51", None, "x" * 200)
    ss_len = tx[4 + 1 + 32 + 4]
    ss = tx[4 + 1 + 32 + 4 + 1: 4 + 1 + 32 + 4 + 1 + ss_len]
    ok = ss_len <= 100 and M in ss
    print(f"  {'✓' if ok else '✗'} long tag → scriptSig {ss_len} bytes, marker kept")
    if not ok:
        fails.append("long tag")
    if fails:
        print("FAIL:", fails); sys.exit(1)
    print("ok")


if __name__ == "__main__":
    main()
