// Tests for home-network.js — run: node --test desktop/home-network.test.js

const test = require("node:test");
const assert = require("node:assert");
const { MAX_HOME_NETWORKS, normalizeMac, currentNetworkId, isHome, rememberHome } = require("./home-network.js");

// A fake execFileSync answering from a table of "cmd args" → output (anything else throws, like a missing tool).
const fake = (table) => (cmd, args) => { const k = `${cmd} ${args.join(" ")}`; if (k in table) return table[k]; throw new Error(`no ${k}`); };

const MAC_OUT = {
  "/sbin/route -n get default": "   route to: default\ndestination: default\n       mask: default\n    gateway: 192.168.10.1\n  interface: en0\n",
  "/usr/sbin/arp -n 192.168.10.1": "? (192.168.10.1) at 6a:d7:9a:1:3f:a6 on en0 ifscope [ethernet]\n",
};

test("macOS: the router's address identifies the network, stably and without storing the address", () => {
  const id = currentNetworkId({ platform: "darwin", exec: fake(MAC_OUT) });
  assert.match(id, /^[0-9a-f]{16}$/);
  assert.equal(currentNetworkId({ platform: "darwin", exec: fake(MAC_OUT) }), id);
  assert.ok(!id.includes("6ad79a"));
});

test("the same router reads the same on every platform (leading zeros, dashes, case)", () => {
  const mac = currentNetworkId({ platform: "darwin", exec: fake(MAC_OUT) });
  const linux = currentNetworkId({ platform: "linux", exec: fake({
    "ip -4 route show default": "default via 192.168.10.1 dev wlan0 proto dhcp metric 600\n",
    "ip neigh show 192.168.10.1": "192.168.10.1 dev wlan0 lladdr 6a:d7:9a:01:3f:a6 REACHABLE\n",
  }) });
  const win = currentNetworkId({ platform: "win32", exec: fake({
    "route print -4 0.0.0.0": "IPv4 Route Table\r\nActive Routes:\r\nNetwork Destination        Netmask          Gateway       Interface  Metric\r\n          0.0.0.0          0.0.0.0     192.168.10.1   192.168.10.20     25\r\n",
    "arp -a 192.168.10.1": "\r\nInterface: 192.168.10.20 --- 0x7\r\n  Internet Address      Physical Address      Type\r\n  192.168.10.1          6A-D7-9A-01-3F-A6     dynamic\r\n",
  }) });
  assert.equal(linux, mac);
  assert.equal(win, mac);
});

test("a different router is a different network", () => {
  const other = currentNetworkId({ platform: "darwin", exec: fake({ ...MAC_OUT, "/usr/sbin/arp -n 192.168.10.1": "? (192.168.10.1) at 2:11:22:33:44:55 on en0\n" }) });
  assert.notEqual(other, currentNetworkId({ platform: "darwin", exec: fake(MAC_OUT) }));
});

test("fails closed: no route, a VPN's interface-only route, an unresolved or missing ARP entry → null", () => {
  assert.equal(currentNetworkId({ platform: "darwin", exec: fake({}) }), null);
  assert.equal(currentNetworkId({ platform: "darwin", exec: fake({ "/sbin/route -n get default": "   route to: default\n  interface: utun4\n" }) }), null);
  assert.equal(currentNetworkId({ platform: "darwin", exec: fake({ ...MAC_OUT, "/usr/sbin/arp -n 192.168.10.1": "? (192.168.10.1) at (incomplete) on en0\n" }) }), null);
  assert.equal(currentNetworkId({ platform: "darwin", exec: fake({ ...MAC_OUT, "/usr/sbin/arp -n 192.168.10.1": "? (192.168.10.1) at ff:ff:ff:ff:ff:ff on en0\n" }) }), null);
  assert.equal(currentNetworkId({ platform: "sunos", exec: fake(MAC_OUT) }), null);
});

test("normalizeMac", () => {
  assert.equal(normalizeMac("at 6a:d7:9a:1:3f:a6 on"), "6a:d7:9a:01:3f:a6");
  assert.equal(normalizeMac("6A-D7-9A-01-3F-A6"), "6a:d7:9a:01:3f:a6");
  assert.equal(normalizeMac("0:0:0:0:0:0"), null);
  assert.equal(normalizeMac("no mac here"), null);
});

test("isHome: only a known, non-null network", () => {
  assert.equal(isHome("abc", ["abc"]), true);
  assert.equal(isHome("abc", ["def"]), false);
  assert.equal(isHome(null, [null]), false);
  assert.equal(isHome("abc", undefined), false);
});

test("rememberHome: adds once, keeps the most recent, caps the list", () => {
  assert.deepEqual(rememberHome("a", []), ["a"]);
  assert.deepEqual(rememberHome("a", ["a", "b"]), ["b", "a"]);
  assert.deepEqual(rememberHome(null, ["a"]), ["a"]);
  const many = Array.from({ length: MAX_HOME_NETWORKS }, (_, i) => `n${i}`);
  const out = rememberHome("new", many);
  assert.equal(out.length, MAX_HOME_NETWORKS);
  assert.equal(out[out.length - 1], "new");
  assert.ok(!out.includes("n0"));
});
