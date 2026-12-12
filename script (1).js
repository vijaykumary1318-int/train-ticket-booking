/* Real trains. stops: [station, km from first stop, minutes from midnight of the first stop's day, approx?] */
const ALL = [0,1,2,3,4,5,6], MON_SAT = [1,2,3,4,5,6];
const TRAINS = [
  {no:"17261",name:"Guntur Tirupati Express",days:ALL,cl:["SL","3A","2A"],stops:[["Nandyal",0,1280],["Banaganapalle",28,1310,1],["Kadapa",162,1480,1],["Renigunta Jn",287,1628],["Tirupati",297,1665,1]]},
  {no:"17262",name:"Tirupati Guntur Express",days:ALL,cl:["SL","3A","2A"],stops:[["Tirupati",0,1165],["Renigunta Jn",10,1190],["Kadapa",135,1305,1],["Banaganapalle",269,1444],["Nandyal",297,1550]]},
  {no:"77401",name:"Nandyal Kadapa DEMU",days:MON_SAT,cl:["2S"],stops:[["Nandyal",0,370,1],["Banaganapalle",28,405],["Kadapa",162,570,1]]},
  {no:"77402",name:"Kadapa Nandyal DEMU",days:MON_SAT,cl:["2S"],stops:[["Kadapa",0,765,1],["Banaganapalle",134,889],["Nandyal",162,925,1]]},
  {no:"77403",name:"Nandyal Kadapa DEMU",days:MON_SAT,cl:["2S"],stops:[["Nandyal",0,960,1],["Banaganapalle",28,995],["Kadapa",162,1160,1]]},
  {no:"77404",name:"Kadapa Nandyal DEMU",days:MON_SAT,cl:["2S"],stops:[["Kadapa",0,1245,1],["Banaganapalle",134,1375],["Nandyal",162,1410,1]]},
  {no:"12727",name:"Godavari Express",days:ALL,cl:["SL","3A","2A"],stops:[["Visakhapatnam",0,1040],["Duvvada",18,1068],["Anakapalle",33,1080],["Pithapuram",138,1173],["Rajahmundry",193,1235,1],["Eluru",291,1323],["Vijayawada",349,1380,1],["Khammam",462,1511],["Warangal",560,1625,1],["Secunderabad",701,1785,1],["Hyderabad Deccan",709,1815]]},
  {no:"12728",name:"Godavari Express",days:ALL,cl:["SL","3A","2A"],stops:[["Hyderabad Deccan",0,1025],["Secunderabad",8,1045,1],["Warangal",149,1175,1],["Khammam",247,1285,1],["Vijayawada",360,1435,1],["Rajahmundry",516,1565,1],["Visakhapatnam",709,1795]]},
  {no:"57305",name:"Kacheguda Guntur Passenger",days:ALL,cl:["2S"],stops:[["Kacheguda",0,880],["Nandyal",366,1470]]},
  {no:"57306",name:"Guntur Kacheguda Passenger",days:ALL,cl:["2S"],stops:[["Nandyal",0,10],["Kacheguda",366,585]]}
];
const ST = {
  "Banaganapalle":{c:"BGNP",a:["banganapalli","banaganapalli","banganapalle"]}, "Tirupati":{c:"TPTY",a:["tirupathi","tirumala"]},
  "Renigunta Jn":{c:"RU",a:["renigunta"]}, "Kadapa":{c:"HX",a:["cuddapah"]}, "Nandyal":{c:"NDL",a:[]},
  "Kacheguda":{c:"KCG",a:["hyderabad"]}, "Hyderabad Deccan":{c:"HYB",a:["nampally","hyderabad"]}, "Secunderabad":{c:"SC",a:[]},
  "Warangal":{c:"WL",a:[]}, "Khammam":{c:"KMT",a:[]}, "Vijayawada":{c:"BZA",a:["bezawada"]}, "Eluru":{c:"EE",a:[]},
  "Rajahmundry":{c:"RJY",a:["rajamahendravaram"]}, "Pithapuram":{c:"PAP",a:[]}, "Anakapalle":{c:"AKP",a:[]},
  "Duvvada":{c:"DVD",a:[]}, "Visakhapatnam":{c:"VSKP",a:["vizag","vishakhapatnam"]}
};
const HAS = new Set(TRAINS.flatMap(t => t.stops.map(s => s[0])));
const DIR = "Guntur|GNT|;Tenali|TEL|;Nellore|NLR|;Ongole|OGL|;Chirala|CLX|;Bapatla|BPP|;Samalkot|SLO|;Kakinada Town|CCT|kakinada;Tadepalligudem|TDD|;Tanuku|TNKU|;Nidadavolu|NDD|;Bhimavaram Jn|BVRM|bhimavaram;Narasapur|NS|;Machilipatnam|MTM|bandar,masulipatnam;Gudivada|GDV|;Tuni|TUNI|;Srikakulam Road|CHE|srikakulam;Vizianagaram|VZM|;Palasa|PSA|;Kazipet Jn|KZJ|kazipet;Lingampalli|LPI|;Kurnool City|KRNT|kurnool;Dhone|DHNE|done;Guntakal|GTL|;Anantapur|ATP|;Dharmavaram|DMM|;Yerraguntla|YA|;Markapur Road|MRK|;Adoni|AD|;Mantralayam Road|MALM|mantralayam;Gooty|GY|;Tadipatri|TU|;Pakala|PAK|;Chittoor|CTO|;Gudur|GDR|;Nizamabad|NZB|;Kamareddy|KMC|;Mahbubnagar|MBNR|;Dornakal|DKJ|;Mahabubabad|MABD|;Peddapalli|PDPL|;Karimnagar|KRMR|;Adilabad|ADB|;Bhadrachalam Road|BDCR|;Ramagundam|RDM|;Sirpur Kaghaznagar|SKZR|;Raichur|RC|;Wadi|WADI|;Kalaburagi|KLBG|gulbarga;Solapur|SUR|sholapur;Hosapete|HPT|hospet;Ballari|BAY|bellary;Hubballi|UBL|hubli;Mysuru|MYS|mysore;Bengaluru City|SBC|bangalore,bengaluru,ksr;Bengaluru Cantt|BNC|bangalore,bengaluru;Yesvantpur|YPR|yeshwanthpur,bangalore;Krishnarajapuram|KJM|kr puram,bangalore;Chennai Central|MAS|chennai,madras;Chennai Egmore|MS|chennai,egmore;Tambaram|TBM|chennai;Arakkonam|AJJ|;Katpadi|KPD|vellore;Jolarpettai|JTJ|jolarpet;Salem|SA|;Erode|ED|;Tiruppur|TUP|;Coimbatore|CBE|kovai;Villupuram|VM|;Tiruchirappalli|TPJ|trichy;Thanjavur|TJ|tanjore;Madurai|MDU|;Tirunelveli|TEN|;Kanniyakumari|CAPE|kanyakumari;Rameswaram|RMM|;Palakkad|PGT|palghat;Thrissur|TCR|trichur;Ernakulam Jn|ERS|kochi,cochin;Kozhikode|CLT|calicut;Mangaluru Central|MAQ|mangalore;Thiruvananthapuram Central|TVC|trivandrum;Mumbai CSMT|CSMT|mumbai,bombay,vt;Dadar|DR|mumbai;Lokmanya Tilak T|LTT|mumbai;Mumbai Central|BCT|mumbai;Pune|PUNE|poona;Nagpur|NGP|;Balharshah|BPQ|;Bhopal|BPL|;Itarsi|ET|;Jhansi|VGLJ|;Gwalior|GWL|;Agra Cantt|AGC|agra;Mathura|MTJ|;New Delhi|NDLS|delhi;Old Delhi|DLI|delhi;Hazrat Nizamuddin|NZM|delhi,nizamuddin;Kanpur Central|CNB|kanpur;Prayagraj|PRYJ|allahabad;Varanasi|BSB|benares,kashi;Lucknow|LKO|;Gorakhpur|GKP|;Patna|PNBE|;Gaya|GAYA|;Pt Deen Dayal Upadhyaya|DDU|mughalsarai;Howrah|HWH|kolkata,calcutta;Kolkata|KOAA|calcutta;Sealdah|SDAH|kolkata;Kharagpur|KGP|;Bhubaneswar|BBS|;Cuttack|CTC|;Puri|PURI|;Brahmapur|BAM|berhampur;Khurda Road|KUR|;Titlagarh|TIG|;Raipur|R|;Durg|DURG|;Bilaspur|BSP|;Ranchi|RNC|;Tatanagar|TATA|jamshedpur;Guwahati|GHY|;Jaipur|JP|;Ajmer|AII|;Jodhpur|JU|;Udaipur City|UDZ|;Ahmedabad|ADI|;Vadodara|BRC|baroda;Surat|ST|;Rajkot|RJT|;Chandigarh|CDG|;Ambala Cantt|UMB|ambala;Ludhiana|LDH|;Amritsar|ASR|;Jammu Tawi|JAT|jammu;Dehradun|DDN|;Haridwar|HW|";
DIR.split(";").forEach(r => { const [n,c,a] = r.split("|"); if (!ST[n]) ST[n] = {c, a: a ? a.split(",") : []}; });
const STATIONS = Object.keys(ST);
const SAMPLES = [["Banaganapalle","Tirupati"],["Tirupati","Banaganapalle"],["Banaganapalle","Kadapa"],["Nandyal","Kacheguda"],["Visakhapatnam","Hyderabad Deccan"]];
const CLASSES = {
  "2S":{name:"Second Sitting",rate:.28,base:10,total:90}, SL:{name:"Sleeper",rate:.55,base:20,total:72},
  "3A":{name:"AC 3 Tier",rate:1.45,base:40,total:64}, "2A":{name:"AC 2 Tier",rate:2.1,base:60,total:48}
};
const KEY = "trainBookings", AKEY = "trainAlarms", REFUND = .8, MAX_PAX = 4, DAY = 864e5;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const trainSvg = `<svg class="tr"><use href="#trainSym"/></svg>`;
const loader = txt => `<div class="loader"><div class="orbit">${trainSvg}</div><p>${txt}</p></div>`;
const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const wr = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let bookings = rd(KEY), alarms = rd(AKEY);

/* ---------- time helpers ---------- */
const clock = m => String(Math.floor((m%1440)/60)).padStart(2,"0") + ":" + String(Math.round(m%60)).padStart(2,"0");
const dateMs = iso => new Date(iso + "T00:00:00").getTime();
const isoOf = ms => { const d = new Date(ms); return new Date(d.getTime() - d.getTimezoneOffset()*6e4).toISOString().slice(0,10); };
const originOf = (boardISO, dep) => isoOf(dateMs(boardISO) - Math.floor(dep/1440)*DAY);
const runsOn = (t, originISO) => t.days.includes(new Date(originISO + "T00:00:00").getDay());
const absMs = (originISO, min) => dateMs(originISO) + min*6e4;
const daysLabel = t => t.days.length === 7 ? "Daily" : "Mon–Sat";
const dayShift = (arr, dep) => Math.floor(arr/1440) - Math.floor(dep/1440);
const hash = s => { let h = 0; for (const c of s) h = (h*31 + c.charCodeAt(0)) >>> 0; return h; };
const inr = n => "₹" + n.toLocaleString("en-IN");
const prettyDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const span = a => { a = Math.abs(Math.round(a)); return a >= 60 ? `${Math.floor(a/60)}h ${a%60}m` : `${a}m`; };
const inMsg = ms => ms >= 0 ? `in ${span(ms/6e4)}` : `${span(ms/6e4)} ago`;

function leg(t, from, to){
  const a = t.stops.find(s => s[0] === from), b = t.stops.find(s => s[0] === to);
  if (!a || !b || t.stops.indexOf(b) <= t.stops.indexOf(a)) return null;
  return {dep:a[2], arr:b[2], km:b[1]-a[1]};
}
const fareFor = (km, cls) => Math.round(CLASSES[cls].base + CLASSES[cls].rate*km);
function available(t, date, cls){
  const total = CLASSES[cls].total, start = hash(t.no + date + cls) % total;
  const booked = bookings.filter(b => b.status === "CONFIRMED" && b.trainNo === t.no && b.date === date && b.cls === cls).reduce((n,b) => n + b.passengers.length, 0);
  return Math.max(0, (start < 6 ? 0 : start) - booked);
}
function pnr(){ let p; do { p = String(Math.floor(1e9 + Math.random()*9e9)); } while (bookings.some(b => b.pnr === p)); return p; }

/* ---------- station autocomplete ---------- */
function suggest(q){
  q = q.trim().toLowerCase(); const out = [];
  for (const n of STATIONS){
    const m = ST[n], names = [n.toLowerCase(), ...m.a], code = m.c.toLowerCase(); let s = -1;
    if (!q) s = 5; else if (names.some(x => x.startsWith(q))) s = 0; else if (code.startsWith(q)) s = 1; else if (names.some(x => x.includes(q))) s = 2;
    if (s >= 0) out.push([s,n]);
  }
  return out.sort((a,b) => a[0]-b[0] || (HAS.has(b[1]) - HAS.has(a[1])) || a[1].localeCompare(b[1])).map(x => x[1]);
}
const pick = v => suggest(v)[0] || null;
function combo(inp, onPick){
  const ul = document.createElement("ul"); ul.className = "sug"; ul.hidden = true; inp.parentNode.append(ul);
  let items = [], idx = -1;
  const draw = () => { items = suggest(inp.value).slice(0,8); idx = items.length ? 0 : -1;
    ul.innerHTML = items.map((n,i) => `<li data-n="${esc(n)}" class="${i===idx?"on":""}">${esc(n)}<small>${ST[n].c}${HAS.has(n) ? " 🚆" : ""}</small></li>`).join(""); ul.hidden = !items.length; };
  const choose = n => { inp.value = n; ul.hidden = true; if (onPick) onPick(n); };
  inp.addEventListener("input", draw); inp.addEventListener("focus", () => { inp.select(); draw(); });
  inp.addEventListener("blur", () => setTimeout(() => ul.hidden = true, 150));
  inp.addEventListener("keydown", e => {
    if (ul.hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); idx = (idx + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; [...ul.children].forEach((li,i) => li.classList.toggle("on", i === idx)); }
    else if (e.key === "Enter" && idx >= 0){ e.preventDefault(); choose(items[idx]); } else if (e.key === "Escape") ul.hidden = true;
  });
  ul.addEventListener("mousedown", e => { const li = e.target.closest("li"); if (li){ e.preventDefault(); choose(li.dataset.n); } });
}
combo($("from")); combo($("to")); combo($("schSt"), () => renderSchedule());

/* ---------- search ---------- */
const today = new Date(); today.setHours(0,0,0,0);
const todayISO = isoOf(today.getTime());
const max = new Date(today); max.setDate(max.getDate()+120);
$("date").min = todayISO; $("date").max = isoOf(max.getTime()); $("date").value = todayISO;
$("swap").onclick = () => { [$("from").value, $("to").value] = [$("to").value, $("from").value]; };
const overlay = html => { $("ovl").hidden = !html; $("ovl").innerHTML = html || ""; };

let searchToken = 0;
$("searchForm").onsubmit = e => {
  e.preventDefault();
  const from = pick($("from").value), to = pick($("to").value), date = $("date").value;
  if (!from || !to){ $("msg").textContent = "Station not found. Pick from the suggestions (try typing Bana and Tiru)."; return; }
  $("from").value = from; $("to").value = to;
  if (from === to){ $("msg").textContent = "Source and destination must be different."; $("results").innerHTML = ""; return; }
  const token = ++searchToken; $("msg").textContent = ""; $("results").innerHTML = "";
  overlay(loader(`Searching trains from ${esc(from)} to ${esc(to)}...`));
  setTimeout(() => { if (token === searchToken){ overlay(null); renderResults(from, to, date); } }, 1800);
};
function renderResults(from, to, date){
  const now = Date.now();
  const found = TRAINS.map(t => ({t, l:leg(t,from,to)})).filter(x => x.l).map(x => ({...x, o:originOf(date, x.l.dep)}))
    .filter(x => runsOn(x.t, x.o)).sort((a,b) => a.l.dep%1440 - b.l.dep%1440);
  if (!found.length){
    const nd = [from,to].filter(s => !HAS.has(s));
    $("msg").innerHTML = nd.length ? `No train data loaded yet for ${nd.map(esc).join(" and ")}. This demo has real, verified trains only on some routes. Try one of these:` : `No direct train from ${esc(from)} to ${esc(to)} on this date. Try another date or one of these:`;
    $("results").className = ""; $("results").innerHTML = `<div class="chips">${SAMPLES.map(r => `<button class="chip" data-r="${r[0]}|${r[1]}">${r[0]} → ${r[1]}</button>`).join("")}</div>`; return;
  }
  $("msg").textContent = `${found.length} train${found.length>1?"s":""} from ${from} to ${to} on ${prettyDate(date)}`;
  $("results").className = "open";
  $("results").innerHTML = found.map(({t,l,o}) => {
    const mins = l.arr - l.dep, d = dayShift(l.arr,l.dep), depMs = absMs(o,l.dep), gone = depMs < now;
    return `<article class="train"><h3>${esc(t.name)} <small>#${t.no}</small></h3>
      <div class="route"><b>${clock(l.dep)}</b><div class="line"><span>${Math.floor(mins/60)}h ${mins%60}m · ${l.km} km</span></div><b>${clock(l.arr)}${d?` <small>+${d}</small>`:""}</b></div>
      <div class="classes">${t.cl.map(c => { const av = gone ? 0 : available(t,date,c);
        return `<button class="cls" data-t="${t.no}" data-c="${c}" ${av?"":"disabled"}><strong>${CLASSES[c].name}</strong><span class="fare">${inr(fareFor(l.km,c))}</span><br><span class="${av?"ok":"no"}">${gone?"Departed":av?`${av} seats available`:"Sold out"}</span></button>`; }).join("")}</div>
      <div class="meta"><span class="tag">${daysLabel(t)}</span><span class="tag ${gone?"dep":"go"}">${gone?"Departed "+inMsg(depMs-now):"Departs "+inMsg(depMs-now)}</span>
      <button class="ghost" data-trk="${t.no}|${o}|${esc(from)}|${esc(to)}">Track this train</button></div></article>`;
  }).join("");
}
$("results").onclick = e => {
  const rr = e.target.dataset.r; if (rr){ const [f,t] = rr.split("|"); $("from").value = f; $("to").value = t; return $("searchForm").requestSubmit(); }
  const b = e.target.closest(".cls"); if (b) return openBooking(b.dataset.t, b.dataset.c);
  const k = e.target.dataset.trk; if (k){ const [no,o,f,t] = k.split("|"); trackTrain(no, o, {from:f, to:t}); }
};

/* ---------- booking dialog ---------- */
const dlg = $("dlg");
function openBooking(no, cls){
  const t = TRAINS.find(x => x.no === no), from = $("from").value, to = $("to").value, date = $("date").value;
  const l = leg(t,from,to), unit = fareFor(l.km,cls);
  dlg.innerHTML = `<h2>Passenger details</h2>
    <p style="color:var(--muted);margin:0 0 10px">${esc(t.name)} · ${esc(from)} → ${esc(to)} · ${prettyDate(date)} · ${CLASSES[cls].name}</p>
    <form id="bf"><div id="paxList"></div><button type="button" class="ghost" id="addPax">+ Add passenger</button>
      <div class="total"><span>Total fare</span><span id="tot"></span></div>
      <div class="row"><button type="button" class="ghost" id="cancelDlg">Cancel</button><button class="primary" type="submit">Confirm booking</button></div></form>`;
  const list = $("paxList");
  const total = () => { $("tot").textContent = inr(unit * list.children.length); $("addPax").disabled = list.children.length >= MAX_PAX; };
  const addRow = () => {
    if (list.children.length >= MAX_PAX) return;
    const r = document.createElement("div"); r.className = "pax";
    r.innerHTML = `<input name="n" placeholder="Full name" required minlength="2" maxlength="40" pattern="[A-Za-z .]+" title="Letters and spaces only" />
      <input name="a" type="number" min="1" max="120" placeholder="Age" required />
      <select name="g"><option>Male</option><option>Female</option><option>Other</option></select><button type="button" aria-label="Remove passenger">✕</button>`;
    r.querySelector("button").onclick = () => { if (list.children.length > 1){ r.remove(); total(); } };
    list.append(r); total();
  };
  $("addPax").onclick = addRow; $("cancelDlg").onclick = () => dlg.close(); addRow();
  $("bf").onsubmit = ev => {
    ev.preventDefault();
    const rows = [...list.children], av = available(t,date,cls);
    if (rows.length > av){ alert(`Only ${av} seats left in this class.`); return; }
    const occ = CLASSES[cls].total - av;
    const passengers = rows.map((r,i) => ({name:r.querySelector("[name=n]").value.trim(), age:+r.querySelector("[name=a]").value, gender:r.querySelector("[name=g]").value, seat:`${cls}-${occ+i+1}`}));
    const b = {pnr:pnr(), trainNo:t.no, trainName:t.name, from, to, date, originDate:originOf(date,l.dep), dep:l.dep, arr:l.arr, cls, passengers, fare:unit*rows.length, status:"CONFIRMED", bookedAt:new Date().toISOString()};
    bookings.unshift(b); wr(KEY, bookings); refresh();
    dlg.innerHTML = `<h2>Booking your ticket</h2>${loader("Confirming seats and generating PNR...")}`;
    setTimeout(() => {
      dlg.innerHTML = `<h2>Booking confirmed 🎉</h2><p style="color:var(--muted);margin:0">Track this train and set a destination alarm.</p>${ticket(b,false,true)}
        <div class="row"><button class="ghost" id="trackNow">Track and set alarm</button><button class="primary" id="done">Done</button></div>`;
      $("done").onclick = () => dlg.close();
      $("trackNow").onclick = () => { dlg.close(); trackBooking(b.pnr); };
    }, 2400);
    $("results").innerHTML = ""; $("msg").textContent = "Search again to see updated seat availability.";
  };
  dlg.showModal();
}

/* ---------- tickets / my bookings ---------- */
function ticket(b, actions, fresh){
  const d = dayShift(b.arr,b.dep);
  return `<div class="ticket">${trainSvg}${fresh?`<div class="stamp">CONFIRMED</div>`:""}
    <div class="top"><div><small style="color:var(--muted)">PNR</small><div class="pnr">${b.pnr}</div></div>
    <div style="text-align:right"><span class="status ${b.status}">${b.status}</span><br><small style="color:var(--muted)">${prettyDate(b.date)}</small></div></div>
    <p style="margin:12px 0 2px"><strong>${esc(b.trainName)}</strong> <small style="color:var(--muted)">#${b.trainNo} · ${CLASSES[b.cls].name}</small></p>
    <p style="margin:0;font-size:1.1rem">${esc(b.from)} <b>${clock(b.dep)}</b> → ${esc(b.to)} <b>${clock(b.arr)}${d?` +${d}`:""}</b></p>
    <hr><ul>${b.passengers.map(p => `<li>${esc(p.name)}, ${p.age} ${esc(p.gender)} · Seat ${esc(p.seat)}</li>`).join("")}</ul>
    <div class="top" style="align-items:center"><span>${b.status==="CANCELLED"?`Refund: <b>${inr(Math.round(b.fare*REFUND))}</b>`:`Total paid: <b>${inr(b.fare)}</b>`}</span>
    ${actions && b.status==="CONFIRMED" ? `<span><button class="ghost" data-track="${b.pnr}">Track and alarm</button> <button class="ghost danger" data-cancel="${b.pnr}">Cancel ticket</button></span>`:""}</div></div>`;
}
function renderBookings(){
  const q = $("pnrSearch").value.trim().toLowerCase();
  const list = bookings.filter(b => !q || b.pnr.includes(q) || b.passengers.some(p => p.name.toLowerCase().includes(q)));
  $("bookings").innerHTML = list.length ? list.map(b => ticket(b,true)).join("") : `<p class="empty">${bookings.length?"No tickets match your search.":"No bookings yet. Book your first train ticket!"}</p>`;
}
function refresh(){ $("badge").textContent = bookings.filter(b => b.status==="CONFIRMED").length; renderBookings(); renderChips(); }
$("pnrSearch").oninput = renderBookings;
$("bookings").onclick = e => {
  const c = e.target.dataset.cancel, k = e.target.dataset.track;
  if (k) return trackBooking(k);
  const b = c && bookings.find(x => x.pnr === c);
  if (b && confirm(`Cancel ticket ${c}? You will get ${inr(Math.round(b.fare*REFUND))} back (80% refund).`)){ b.status = "CANCELLED"; wr(KEY, bookings); refresh(); }
};

/* ---------- alarm ---------- */
let actx, ringTimer;
function unlockAudio(){ try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch {} try { if (Notification.permission === "default") Notification.requestPermission(); } catch {} }
function beep(){ if (!actx) return; try { const o = actx.createOscillator(), g = actx.createGain(); o.type = "square"; o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + .25); } catch {} }
function ring(title, msg){
  $("alTitle").textContent = title; $("alMsg").textContent = msg; $("alarm").hidden = false;
  clearInterval(ringTimer); beep();
  ringTimer = setInterval(() => { beep(); if (navigator.vibrate) navigator.vibrate([300,150,300]); }, 700);
  try { if (Notification.permission === "granted") new Notification(title, {body:msg}); } catch {}
}
$("alStop").onclick = () => { clearInterval(ringTimer); $("alarm").hidden = true; };
const getAlarm = (no, o, to) => alarms.find(a => a.trainNo === no && a.originDate === o && a.to === to);
function checkAlarms(){
  const now = Date.now();
  for (const a of alarms){
    if (!a.on || a.fired) continue;
    const t = TRAINS.find(x => x.no === a.trainNo), s = t && t.stops.find(x => x[0] === a.to); if (!s) continue;
    const arr = absMs(a.originDate, s[2]);
    if (now >= arr - a.mins*6e4 && now <= arr + 60*6e4){ a.fired = true; wr(AKEY, alarms); ring("Wake up! Almost there", `${t.name} reaches ${a.to} in about ${Math.max(0, Math.round((arr-now)/6e4))} minutes.`); }
  }
}
setInterval(checkAlarms, 10000);

/* ---------- track your train ---------- */
let timer = 0, raf = 0;
const stopTracking = () => { clearInterval(timer); cancelAnimationFrame(raf); };
function bestOrigin(t){
  const now = Date.now(), end = t.stops[t.stops.length-1][2];
  for (let d = -2; d <= 3; d++){
    const o = isoOf(today.getTime() + d*DAY);
    if (runsOn(t,o) && absMs(o,end) + 30*6e4 > now) return o;
  }
  return todayISO;
}
function trackBooking(p){ tab("track"); $("trkQ").value = p; $("trkForm").requestSubmit(); }
function trackTrain(no, o, ctx){
  tab("track"); const t = TRAINS.find(x => x.no === no); if (!t) return;
  $("trkQ").value = no; stopTracking(); $("trkOut").innerHTML = loader("Locating your train..."); $("trkOut").className = "";
  setTimeout(() => showTrack(t, o || bestOrigin(t), ctx || {}), 1400);
}
function renderChips(){
  const last = bookings.find(b => b.status === "CONFIRMED");
  $("chips").innerHTML = (last ? `<button class="chip" data-q="${last.pnr}">My latest ticket · ${last.pnr}</button>` : "") +
    ["17261","17262","77401","12727"].map(n => { const t = TRAINS.find(x => x.no === n); return `<button class="chip" data-q="${n}">${n} ${esc(t.name)}</button>`; }).join("");
}
$("chips").onclick = e => { const q = e.target.dataset.q; if (q){ $("trkQ").value = q; $("trkForm").requestSubmit(); } };
$("trkForm").onsubmit = e => {
  e.preventDefault(); const q = $("trkQ").value.trim();
  const b = bookings.find(x => x.pnr === q), t = b ? TRAINS.find(x => x.no === b.trainNo) : TRAINS.find(x => x.no === q);
  if (!t){ $("trkOut").innerHTML = `<p class="empty">No train or PNR found. Try 17261, 17262, 77401, 12727 or a PNR from My bookings.</p>`; return; }
  const o = b ? (b.originDate || originOf(b.date, b.dep)) : null;
  trackTrain(t.no, o, b ? {from:b.from, to:b.to, pnr:b.pnr} : {});
};
function showTrack(t, originISO, ctx){
  const st = t.stops, m = st.map(s => s[2]), n = st.length, H = 72, o = dateMs(originISO);
  const fi = ctx.from ? st.findIndex(s => s[0] === ctx.from) : -1, ti = ctx.to ? st.findIndex(s => s[0] === ctx.to) : -1;
  const dayOf = x => Math.floor(x/1440) - Math.floor(m[0]/1440);
  const al = ti >= 0 ? getAlarm(t.no, originISO, ctx.to) : null;
  $("trkOut").className = "open";
  $("trkOut").innerHTML = `<div class="tcard"><h3>${esc(t.name)} <small>#${t.no} · starts ${prettyDate(originISO)}${ctx.pnr?` · PNR ${ctx.pnr}`:""}</small></h3>
    <p id="trkStatus"></p><div class="eta" id="eta"></div>
    ${ti>=0?`<div class="alarmBox"><label><input type="checkbox" id="alOn" ${al&&al.on?"checked":""}/> ⏰ Destination alarm for ${esc(ctx.to)}</label>
      <select id="alMins" aria-label="Minutes before arrival">${[5,10,15,30].map(v => `<option value="${v}" ${(al?al.mins:15)===v?"selected":""}>${v} min before</option>`).join("")}</select>
      <button type="button" class="ghost" id="alTest">Test alarm</button></div>`:""}
    <div class="tl" id="tl" style="height:${(n-1)*H+34}px"><div class="tbase" style="height:${(n-1)*H}px"></div><div class="tfill" id="tfill"></div>
    ${st.map((s,i) => `<div class="ts" style="top:${i*H}px"><i></i><div><b>${esc(s[0])}${i===fi?" · your station":""}${i===ti?" · destination":""}</b><small>${s[1]} km</small></div><span>${s[3]?"~":""}${clock(s[2])}${dayOf(s[2])?` +${dayOf(s[2])}`:""}</span></div>`).join("")}
    <div class="tmark" id="tmark">🚆</div></div>
    <div class="row" style="margin-top:14px"><button class="ghost" id="live">● Live position</button><button class="primary" id="sim">▶ Simulate full journey</button></div></div>`;
  const rows = [...document.querySelectorAll(".ts")], tl = $("tl"); let simRang = false;
  const setAlarm = () => {
    let a = getAlarm(t.no, originISO, ctx.to);
    if (!a){ a = {trainNo:t.no, originDate:originISO, to:ctx.to, mins:15, on:false, fired:false}; alarms.push(a); }
    a.on = $("alOn").checked; a.mins = +$("alMins").value; a.fired = false; if (a.on) unlockAudio(); wr(AKEY, alarms);
  };
  if (ti >= 0){
    $("alOn").onchange = setAlarm; $("alMins").onchange = setAlarm;
    $("alTest").onclick = () => { unlockAudio(); ring("Test alarm", `This is how your alarm for ${ctx.to} will ring.`); };
  }
  function update(mins, sim){
    let pos;
    if (mins <= m[0]) pos = 0; else if (mins >= m[n-1]) pos = n-1;
    else { let i = 0; while (m[i+1] < mins) i++; pos = i + (mins - m[i])/(m[i+1] - m[i]); }
    const i = Math.min(Math.floor(pos), n-2), km = Math.round(st[i][1] + (pos - i)*(st[i+1][1] - st[i][1]));
    $("tmark").style.top = (pos*H - 5) + "px"; $("tfill").style.height = (pos*H) + "px";
    rows.forEach((r,k) => r.classList.toggle("passed", mins >= m[0] && k <= pos + 1e-6));
    const w = Math.max(0, m[0] - mins), tag = sim ? `Simulated time ${clock(mins)} · ` : "";
    $("trkStatus").textContent = mins < m[0] ? `${tag}Not started. ${st[0][0]} departure in ${span(w)}.`
      : mins >= m[n-1] ? `${tag}Journey completed. Reached ${st[n-1][0]} at ${clock(m[n-1])}.`
      : `${tag}Running between ${st[i][0]} and ${st[i+1][0]} · ${km} km covered · next stop ${st[i+1][0]} at ${clock(m[i+1])} · estimated from timetable`;
    const box = (k, label) => k < 0 ? "" : `<div><small>${mins < m[k] ? label : "Passed"} ${esc(st[k][0])}</small><b>${clock(m[k])}</b><span>${mins < m[k] ? "in " + span(m[k]-mins) : span(mins-m[k]) + " ago"}</span></div>`;
    $("eta").innerHTML = box(fi, "Arrives at") + box(ti, "Reaches");
    $("eta").hidden = fi < 0 && ti < 0;
    if (sim && ti >= 0 && $("alOn").checked && !simRang && mins >= m[ti] - (+$("alMins").value)){ simRang = true; ring("Wake up! Almost there", `Simulated: ${t.name} reaches ${ctx.to} in about ${$("alMins").value} minutes.`); }
  }
  const live = () => { tl.classList.remove("sim"); stopTracking(); const f = () => update((Date.now() - o)/6e4, false); f(); timer = setInterval(f, 20000); };
  $("live").onclick = live;
  $("sim").onclick = () => {
    stopTracking(); tl.classList.add("sim"); simRang = false;
    if (ti >= 0 && $("alOn").checked) unlockAudio();
    const a = m[0] - 20, z = m[n-1] + 15, dur = 6000 + n*1800, t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0)/dur); update(a + p*(z - a), true); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  live();
}

/* ---------- schedule (upcoming trips + full timetable) ---------- */
let schMode = "up", schTimer = 0;
function renderSchedule(){
  const st = pick($("schSt").value);
  if (!st){ $("schOut").innerHTML = `<p class="empty">Type a station (for example Banaganapalle) to see its trains.</p>`; return; }
  $("schSt").value = st;
  const here = TRAINS.map(t => ({t, i:t.stops.findIndex(s => s[0] === st)})).filter(x => x.i >= 0);
  if (!here.length){ $("schOut").innerHTML = `<p class="empty">No trains loaded for ${esc(st)} yet in this demo. Try Banaganapalle, Nandyal, Kadapa, Tirupati or Visakhapatnam.</p>`; return; }
  if (schMode === "up"){
    const now = Date.now(), list = [];
    for (const {t,i} of here){
      if (i === t.stops.length-1) continue;
      for (let d = -2; d <= 3; d++){
        const o = isoOf(today.getTime() + d*DAY); if (!runsOn(t,o)) continue;
        const dep = absMs(o, t.stops[i][2]); if (dep > now - 5*6e4 && dep < now + 40*36e5) list.push({t,i,o,dep});
      }
    }
    list.sort((a,b) => a.dep - b.dep);
    $("schOut").innerHTML = list.length ? list.slice(0,10).map(({t,i,o,dep}) => {
      const last = t.stops[t.stops.length-1][0], day = isoOf(dep) === todayISO ? "Today" : isoOf(dep) === isoOf(today.getTime()+DAY) ? "Tomorrow" : prettyDate(isoOf(dep));
      return `<div class="up open"><div><div class="t">${t.stops[i][3]?"~":""}${clock(t.stops[i][2])}</div><small>${day}</small></div>
        <div><b>${esc(t.name)}</b> <small>#${t.no} · ${daysLabel(t)}</small><br><span class="in">${dep < now ? "Departing now" : "Departs " + inMsg(dep-now)}</span> <small>· towards ${esc(last)}</small></div>
        <div class="acts"><button class="ghost" data-trk="${t.no}|${o}|${esc(st)}">Track</button><button class="ghost" data-book="${esc(st)}|${esc(last)}|${isoOf(dep)}">Book</button></div></div>`;
    }).join("") : `<p class="empty">No upcoming trains found for ${esc(st)} in the next 40 hours.</p>`;
  } else {
    const rows = here.map(({t,i}) => ({t,i,min:t.stops[i][2]%1440})).sort((a,b) => a.min - b.min);
    $("schOut").innerHTML = `<div class="tablewrap"><table class="tt"><tr><th>Time</th><th>Train</th><th>Towards</th><th>Runs</th></tr>${rows.map(({t,i}) =>
      `<tr><td>${t.stops[i][3]?"~":""}${clock(t.stops[i][2])}</td><td>${esc(t.name)} <small style="color:var(--muted)">#${t.no}</small></td><td>${i===t.stops.length-1?"Terminates here":esc(t.stops[t.stops.length-1][0])}</td><td>${daysLabel(t)}</td></tr>`).join("")}</table></div>`;
  }
}
$("segUp").onclick = () => { schMode = "up"; $("segUp").classList.add("on"); $("segAll").classList.remove("on"); renderSchedule(); };
$("segAll").onclick = () => { schMode = "all"; $("segAll").classList.add("on"); $("segUp").classList.remove("on"); renderSchedule(); };
$("schOut").onclick = e => {
  const k = e.target.dataset.trk, b = e.target.dataset.book;
  if (k){ const [no,o,f] = k.split("|"); trackTrain(no, o, {from:f}); }
  if (b){ const [f,t,d] = b.split("|"); tab("book"); $("from").value = f; $("to").value = t; $("date").value = d < todayISO ? todayISO : d; $("searchForm").requestSubmit(); }
};
$("schSt").oninput = () => { if (pick($("schSt").value) && $("schSt").value.length > 8) renderSchedule(); };

/* ---------- tabs ---------- */
function tab(name){
  const map = {book:["bookView","tabBook"], sch:["schView","tabSch"], my:["myView","tabMy"], track:["trackView","tabTrack"]};
  for (const [k,[v,b]] of Object.entries(map)){ $(v).hidden = k !== name; $(b).classList.toggle("active", k === name); }
  clearInterval(schTimer);
  if (name === "my") renderBookings();
  if (name === "sch"){ if (!$("schSt").value) $("schSt").value = $("from").value || "Banaganapalle"; renderSchedule(); schTimer = setInterval(() => { if (schMode === "up") renderSchedule(); }, 30000); }
  if (name !== "track") stopTracking();
}
$("tabBook").onclick = () => tab("book"); $("tabSch").onclick = () => tab("sch"); $("tabMy").onclick = () => tab("my"); $("tabTrack").onclick = () => tab("track");
refresh();
