// Which network is this computer on? Used so the node only listens for your other computers at home.
//
// Linking your computers (lan-peers.js) opens the node's P2P port on every network interface. At home that's
// the point. On a café or hotel network it means anyone there can connect to the node, see that this laptop
// runs one, and answer to your other computer's name. So linking only switches on while the computer is on a
// network it was set up on. Anywhere else the node goes back to its usual outbound-only self.
//
// The network is recognised by its router's hardware (MAC) address, read from this computer's own ARP table:
// no permission prompt, no packets sent, and it works over Wi-Fi and Ethernet alike. Wi-Fi names would need
// location permission on recent macOS and aren't unique ("Home", "NETGEAR"). Only a hash is stored, so
// config.json doesn't hold the router's address itself.
//
// Fails closed: no default route, a VPN with no visible router, or a command that won't run all give null,
// which is never a home network.

const { execFileSync } = require("child_process");
const crypto = require("crypto");

const MAX_HOME_NETWORKS = 6;
const MAC_RE = /([0-9a-f]{1,2}(?:[:-][0-9a-f]{1,2}){5})/i;
const IPV4_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/;

function run(cmd, args, exec) {
  try { return String(exec(cmd, args, { timeout: 2000, windowsHide: true, stdio: ["ignore", "pipe", "ignore"] })); } catch (_) { return ""; }
}

// "6a:d7:9a:1:3f:a6" (macOS drops leading zeros) and "6A-D7-9A-01-3F-A6" (Windows) → "6a:d7:9a:01:3f:a6".
function normalizeMac(s) {
  const m = MAC_RE.exec(String(s || ""));
  if (!m) return null;
  const mac = m[1].toLowerCase().split(/[:-]/).map((b) => b.padStart(2, "0")).join(":");
  return /^(00:){5}00$|^(ff:){5}ff$/.test(mac) ? null : mac; // incomplete / broadcast entries aren't a router
}

function defaultGateway(platform, exec) {
  if (platform === "darwin") {
    const m = /gateway:\s*(\S+)/.exec(run("/sbin/route", ["-n", "get", "default"], exec));
    return m && IPV4_RE.test(m[1]) ? m[1] : null;
  }
  if (platform === "linux") {
    const m = /default via (\S+)/.exec(run("ip", ["-4", "route", "show", "default"], exec));
    return m && IPV4_RE.test(m[1]) ? m[1] : null;
  }
  if (platform === "win32") {
    // "          0.0.0.0          0.0.0.0      192.168.1.1     192.168.1.20     25"
    for (const line of run("route", ["print", "-4", "0.0.0.0"], exec).split(/\r?\n/)) {
      const f = line.trim().split(/\s+/);
      if (f[0] === "0.0.0.0" && f[1] === "0.0.0.0" && IPV4_RE.test(f[2])) return f[2];
    }
  }
  return null;
}

function gatewayMac(ip, platform, exec) {
  if (platform === "darwin") return normalizeMac(run("/usr/sbin/arp", ["-n", ip], exec));
  if (platform === "linux") return normalizeMac(run("ip", ["neigh", "show", ip], exec));
  if (platform === "win32") return normalizeMac(run("arp", ["-a", ip], exec));
  return null;
}

// A short, stable id for the network this computer is on right now, or null if it can't tell.
function currentNetworkId({ platform = process.platform, exec = execFileSync } = {}) {
  const gw = defaultGateway(platform, exec);
  const mac = gw && gatewayMac(gw, platform, exec);
  if (!mac) return null;
  return crypto.createHash("sha256").update(`notzero-home/${mac}`).digest("hex").slice(0, 16);
}

function isHome(netId, homes) {
  return !!netId && Array.isArray(homes) && homes.includes(netId);
}

// Add this network to the list (most recent last, capped), returning the new list.
function rememberHome(netId, homes) {
  const list = (Array.isArray(homes) ? homes : []).filter((h) => typeof h === "string" && h && h !== netId);
  if (netId) list.push(netId);
  return list.slice(-MAX_HOME_NETWORKS);
}

module.exports = { MAX_HOME_NETWORKS, normalizeMac, currentNetworkId, isHome, rememberHome };
