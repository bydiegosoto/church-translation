// Booth side of the listener link: sends each translated sentence to phones.
import {
  db, auth, ref, set, push, remove, onValue, serverTimestamp, signInAnonymously, onAuthStateChanged,
} from "./firebase-live.js";

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

let uid = null, authorized = false, online = false;
const sentKeys = [];
const KEEP = 30; // how many recent lines stay in the database

function draw() {
  const el = $("liveStatus");
  if (!el) return;
  if (!$("liveOn").checked) { el.textContent = "Off"; el.style.color = ""; return; }
  if (!uid) { el.textContent = "Connecting…"; el.style.color = ""; return; }
  if (!authorized) { el.textContent = "Enter the booth passcode and press Connect"; el.style.color = "#e8b04a"; return; }
  el.textContent = online ? "Connected: phones are receiving captions" : "Offline, will reconnect";
  el.style.color = online ? "#3ecf6e" : "#e0533f";
}

onValue(ref(db, ".info/connected"), (s) => { online = !!s.val(); draw(); });

onAuthStateChanged(auth, async (user) => {
  if (!user) { try { await signInAnonymously(auth); } catch (e) { console.warn(e); } return; }
  uid = user.uid;
  // Test whether this laptop is already authorized by writing the "on air" state
  try { await set(ref(db, "live/state"), { on: false, speaker: "en", ts: serverTimestamp() }); authorized = true; }
  catch { authorized = false; }
  draw();
});

async function connect() {
  const code = $("boothCode").value.trim();
  if (!uid || !code) return;
  $("liveStatus").textContent = "Checking passcode…";
  try {
    await set(ref(db, "booths/" + uid), code);
    await set(ref(db, "live/state"), { on: false, speaker: "en", ts: serverTimestamp() });
    authorized = true;
  } catch {
    authorized = false;
    $("liveStatus").textContent = "Wrong booth passcode";
    $("liveStatus").style.color = "#e0533f";
    return;
  }
  draw();
}

const ok = () => authorized && $("liveOn").checked;
let lastPartial = 0;

window.live = {
  async final(lang, text, src) {
    if (!ok()) return;
    try {
      const r = await push(ref(db, "live/lines"), { lang, text, src, ts: serverTimestamp() });
      await set(ref(db, "live/partial"), null);
      sentKeys.push(r.key);
      while (sentKeys.length > KEEP) remove(ref(db, "live/lines/" + sentKeys.shift())).catch(() => {});
    } catch (e) { console.warn("live send failed", e); }
  },
  partial(lang, text) {
    if (!ok() || Date.now() - lastPartial < 900) return;
    lastPartial = Date.now();
    set(ref(db, "live/partial"), { lang, text }).catch(() => {});
  },
  state(on, speaker) {
    if (!authorized) return;
    set(ref(db, "live/state"), { on: on && $("liveOn").checked, speaker, ts: serverTimestamp() }).catch(() => {});
  },
};

$("liveOn").checked = store.get("liveOn", true);
$("liveOn").addEventListener("change", (e) => { store.set("liveOn", e.target.checked); draw(); window.dispatchEvent(new Event("live-toggle")); });
$("boothConnect").onclick = connect;
draw();
