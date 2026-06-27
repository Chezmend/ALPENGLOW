import React, { useState, useEffect, useRef } from "react";

// ALPENGLOW — a high-country tasting-menu restaurant.
// Single-file React site. All styling is self-contained below.

const FONT_IMPORT =
  "@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');";

const CSS = `
:root{
  --ink:#10161f;
  --dusk-1:#141d2c;
  --dusk-2:#1d2940;
  --dusk-3:#2b3550;
  --heather:#5d5570;
  --glow-rose:#d4917a;
  --glow-gold:#edc28c;
  --bone:#f3ecdf;
  --bone-dim:rgba(243,236,223,.62);
  --bone-faint:rgba(243,236,223,.34);
  --line:rgba(243,236,223,.14);
  --pine:#7fa088;
}
*{box-sizing:border-box;margin:0;padding:0}
.ag-root{
  background:var(--ink);
  color:var(--bone);
  font-family:'Hanken Grotesk',system-ui,sans-serif;
  font-weight:300;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
}
.ag-root ::selection{background:var(--glow-gold);color:var(--ink);}

.ag-mono{
  font-family:'Space Mono',ui-monospace,monospace;
  font-size:.72rem;
  letter-spacing:.22em;
  text-transform:uppercase;
}
.ag-serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400;}

/* ---------- NAV ---------- */
.ag-nav{
  position:fixed;top:0;left:0;right:0;z-index:50;
  display:flex;align-items:center;justify-content:space-between;
  padding:1.6rem clamp(1.25rem,5vw,3.5rem);
  transition:background .5s ease,padding .5s ease,backdrop-filter .5s ease;
}
.ag-nav.ag-scrolled{
  background:rgba(16,22,31,.82);
  backdrop-filter:blur(10px);
  padding-top:1rem;padding-bottom:1rem;
  border-bottom:1px solid var(--line);
}
.ag-wordmark{
  font-family:'Instrument Serif',serif;
  font-size:1.5rem;letter-spacing:.34em;
  text-indent:.34em;color:var(--bone);
  text-decoration:none;
}
.ag-navlinks{display:flex;align-items:center;gap:2.2rem;}
.ag-navlink{
  color:var(--bone-dim);text-decoration:none;
  font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;
  transition:color .3s;position:relative;
}
.ag-navlink:hover{color:var(--bone);}
.ag-reserve{
  border:1px solid var(--bone-faint);
  color:var(--bone);background:transparent;
  padding:.6rem 1.3rem;border-radius:2rem;cursor:pointer;
  font-size:.78rem;letter-spacing:.16em;text-transform:uppercase;
  font-family:inherit;transition:all .35s;
}
.ag-reserve:hover{background:var(--glow-gold);border-color:var(--glow-gold);color:var(--ink);}
.ag-burger{display:none;background:none;border:none;color:var(--bone);cursor:pointer;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;font-family:inherit;}

/* ---------- HERO ---------- */
.ag-hero{
  position:relative;min-height:100vh;
  display:flex;flex-direction:column;justify-content:flex-end;
  padding:0 clamp(1.25rem,5vw,3.5rem) clamp(3rem,8vh,6rem);
  isolation:isolate;
}
.ag-sky{
  position:absolute;inset:0;z-index:-3;
  background:
    radial-gradient(120% 80% at 70% 88%, rgba(237,194,140,.55) 0%, rgba(212,145,122,.32) 26%, rgba(93,85,112,.12) 48%, rgba(20,29,44,0) 66%),
    linear-gradient(178deg,#0d141f 0%, #16203250 24%, #243150 52%, #5d5570 74%, #c98a76 88%, #edc28c 100%);
}
.ag-stars{position:absolute;inset:0;z-index:-3;opacity:.5;}
.ag-grain{
  position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.05;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.ag-ridge{position:absolute;left:0;right:0;bottom:0;z-index:-2;width:100%;display:block;}

.ag-hero-inner{max-width:1080px;}
.ag-hero-eyebrow{color:var(--glow-gold);margin-bottom:1.6rem;opacity:0;animation:rise .9s .15s ease forwards;}
.ag-hero-h1{
  font-family:'Instrument Serif',serif;font-weight:400;
  font-size:clamp(3rem,8.4vw,7.4rem);line-height:.96;
  letter-spacing:-.01em;max-width:14ch;
  opacity:0;animation:rise 1s .3s ease forwards;
}
.ag-hero-h1 em{font-style:italic;color:var(--glow-rose);}
.ag-hero-sub{
  margin-top:1.8rem;max-width:46ch;font-size:1.08rem;line-height:1.7;
  color:var(--bone-dim);opacity:0;animation:rise 1s .5s ease forwards;
}
.ag-hero-cta{display:flex;gap:1.4rem;align-items:center;margin-top:2.6rem;flex-wrap:wrap;opacity:0;animation:rise 1s .7s ease forwards;}
.ag-btn-solid{
  background:var(--glow-gold);color:var(--ink);border:none;cursor:pointer;
  padding:.95rem 2rem;border-radius:2rem;font-family:inherit;font-weight:500;
  font-size:.82rem;letter-spacing:.14em;text-transform:uppercase;transition:transform .3s,box-shadow .3s;
}
.ag-btn-solid:hover{transform:translateY(-2px);box-shadow:0 12px 30px -12px rgba(237,194,140,.6);}
.ag-btn-ghost{
  background:none;border:none;color:var(--bone);cursor:pointer;font-family:inherit;
  font-size:.82rem;letter-spacing:.14em;text-transform:uppercase;
  border-bottom:1px solid var(--bone-faint);padding-bottom:.3rem;transition:border-color .3s;
}
.ag-btn-ghost:hover{border-color:var(--glow-gold);}

@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}

/* ---------- SECTIONS ---------- */
.ag-section{padding:clamp(4.5rem,11vh,9rem) clamp(1.25rem,5vw,3.5rem);position:relative;}
.ag-wrap{max-width:1080px;margin:0 auto;}
.ag-eyebrow{color:var(--glow-gold);margin-bottom:1.4rem;display:block;}

.ag-ethos{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(2rem,6vw,5rem);align-items:start;border-top:1px solid var(--line);}
.ag-ethos-lead{font-family:'Instrument Serif',serif;font-size:clamp(1.7rem,3.6vw,2.9rem);line-height:1.18;}
.ag-ethos-lead em{font-style:italic;color:var(--glow-rose);}
.ag-ethos-body p{color:var(--bone-dim);font-size:1.06rem;line-height:1.75;margin-bottom:1.1rem;}
.ag-ethos-sign{margin-top:1.6rem;color:var(--bone-faint);}

/* ---------- MENU ---------- */
.ag-menu{background:linear-gradient(180deg,#10161f 0%, #15202e 100%);}
.ag-menu-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1.5rem;margin-bottom:3.2rem;border-bottom:1px solid var(--line);padding-bottom:2rem;}
.ag-menu-title{font-family:'Instrument Serif',serif;font-size:clamp(2.4rem,5.5vw,4rem);line-height:1;}
.ag-menu-meta{text-align:right;}
.ag-menu-meta .ag-price{font-family:'Instrument Serif',serif;font-size:1.9rem;color:var(--glow-gold);}
.ag-course{
  display:grid;grid-template-columns:auto 1fr auto;gap:1.5rem;align-items:baseline;
  padding:1.55rem 0;border-bottom:1px solid var(--line);transition:padding-left .35s;
}
.ag-course:hover{padding-left:.8rem;}
.ag-course-no{color:var(--glow-gold);font-family:'Space Mono',monospace;font-size:.78rem;letter-spacing:.1em;}
.ag-course-main h4{font-family:'Instrument Serif',serif;font-size:1.5rem;font-weight:400;margin-bottom:.35rem;}
.ag-course-main p{color:var(--bone-dim);font-size:.97rem;line-height:1.55;}
.ag-course-tag{color:var(--bone-faint);font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;font-family:'Space Mono',monospace;}

/* ---------- HOUR ---------- */
.ag-hour{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(2rem,6vw,5rem);align-items:center;}
.ag-hour-card{border:1px solid var(--line);border-radius:14px;padding:clamp(1.6rem,4vw,2.6rem);background:linear-gradient(160deg,rgba(93,85,112,.16),rgba(20,29,44,0));}
.ag-seating{display:flex;justify-content:space-between;padding:1rem 0;border-bottom:1px solid var(--line);}
.ag-seating:last-child{border-bottom:none;}
.ag-seating .ag-time{font-family:'Instrument Serif',serif;font-size:1.4rem;color:var(--glow-rose);}
.ag-seating .ag-desc{color:var(--bone-dim);text-align:right;font-size:.92rem;max-width:22ch;}
.ag-hour h3{font-family:'Instrument Serif',serif;font-size:clamp(1.9rem,4vw,3rem);line-height:1.15;margin-bottom:1.2rem;}
.ag-hour p{color:var(--bone-dim);line-height:1.75;font-size:1.05rem;}

/* ---------- RESERVE ---------- */
.ag-reserve-sec{text-align:center;background:
  radial-gradient(90% 120% at 50% 120%, rgba(212,145,122,.22), rgba(16,22,31,0) 60%);}
.ag-reserve-sec h3{font-family:'Instrument Serif',serif;font-size:clamp(2.2rem,6vw,4.5rem);line-height:1.04;max-width:18ch;margin:1.2rem auto 0;}
.ag-reserve-sec h3 em{font-style:italic;color:var(--glow-rose);}
.ag-form{display:flex;gap:.8rem;flex-wrap:wrap;justify-content:center;margin-top:2.6rem;}
.ag-field{display:flex;flex-direction:column;align-items:flex-start;text-align:left;}
.ag-field label{font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;color:var(--bone-faint);margin-bottom:.5rem;font-family:'Space Mono',monospace;}
.ag-field select,.ag-field input{
  background:rgba(243,236,223,.04);border:1px solid var(--line);color:var(--bone);
  padding:.8rem 1rem;border-radius:8px;font-family:inherit;font-size:.95rem;min-width:9rem;cursor:pointer;
}
.ag-field select:focus,.ag-field input:focus{outline:none;border-color:var(--glow-gold);}
.ag-confirm{margin-top:2rem;color:var(--glow-gold);font-family:'Instrument Serif',serif;font-size:1.4rem;min-height:1.4rem;}

/* ---------- FOOTER ---------- */
.ag-footer{border-top:1px solid var(--line);padding:clamp(3rem,7vh,5rem) clamp(1.25rem,5vw,3.5rem) 2.5rem;}
.ag-footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:2.5rem;max-width:1080px;margin:0 auto 3rem;}
.ag-footer h5{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--bone-faint);margin-bottom:1rem;font-family:'Space Mono',monospace;}
.ag-footer p,.ag-footer a{color:var(--bone-dim);font-size:.95rem;line-height:1.8;text-decoration:none;display:block;}
.ag-footer a:hover{color:var(--bone);}
.ag-foot-mark{font-family:'Instrument Serif',serif;font-size:2.6rem;letter-spacing:.3em;text-indent:.3em;margin-bottom:1rem;}
.ag-foot-base{max-width:1080px;margin:0 auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;color:var(--bone-faint);font-size:.78rem;letter-spacing:.08em;}

@media(max-width:780px){
  .ag-navlinks{display:none;}
  .ag-burger{display:block;}
  .ag-ethos,.ag-hour,.ag-footer-grid{grid-template-columns:1fr;}
  .ag-course{grid-template-columns:auto 1fr;}
  .ag-course-tag{display:none;}
  .ag-seating .ag-desc{max-width:16ch;}
}
@media(prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important;}
  .ag-hero-eyebrow,.ag-hero-h1,.ag-hero-sub,.ag-hero-cta{opacity:1!important;}
}
`;

const COURSES = [
  { no: "i", name: "Spruce & Trout", desc: "Spruce-tip cured trout, juniper crème, charred rye, trout roe.", tag: "Amuse" },
  { no: "ii", name: "First Snow Squash", desc: "Hearth-roasted delicata, piñon, brown butter, crisped sage.", tag: "Garden" },
  { no: "iii", name: "Understory", desc: "Foraged mushroom broth, smoked barley, fermented ramp, fir oil.", tag: "Broth" },
  { no: "iv", name: "The High Country", desc: "Slow-smoked elk, blackened carrot, chokecherry, bone jus.", tag: "Hearth" },
  { no: "v", name: "Last Light", desc: "Fireweed honey custard, toasted oat, blackberry, spruce sugar.", tag: "Sweet" },
];

const SEATINGS = [
  { time: "5:45", desc: "Daylight seating — the early table" },
  { time: "7:15", desc: "Golden hour — peaks turn to fire" },
  { time: "8:45", desc: "Blue hour — into the dark" },
];

function Ridgeline() {
  return (
    <svg className="ag-ridge" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#1b2536" fillOpacity="0.85" d="M0,220 L160,150 L320,205 L470,120 L620,200 L780,140 L940,210 L1100,160 L1260,215 L1440,170 L1440,320 L0,320 Z" />
      <path fill="#111824" d="M0,260 L180,200 L340,255 L520,185 L680,250 L860,200 L1040,260 L1220,210 L1440,255 L1440,320 L0,320 Z" />
    </svg>
  );
}

export default function Alpenglow() {
  const [scrolled, setScrolled] = useState(false);
  const [confirm, setConfirm] = useState("");
  const date = useRef(null);
  const party = useRef(null);
  const seating = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const book = () => {
    const p = party.current?.value || "2";
    const t = seating.current?.value || "7:15";
    setConfirm(`Table for ${p} held at ${t}. We'll see you at last light.`);
  };

  return (
    <div className="ag-root">
      <style>{FONT_IMPORT + CSS}</style>

      <nav className={"ag-nav" + (scrolled ? " ag-scrolled" : "")}>
        <a className="ag-wordmark" href="#top" onClick={(e) => { e.preventDefault(); go("top"); }}>ALPENGLOW</a>
        <div className="ag-navlinks">
          <a className="ag-navlink" href="#menu" onClick={(e) => { e.preventDefault(); go("menu"); }}>Menu</a>
          <a className="ag-navlink" href="#hour" onClick={(e) => { e.preventDefault(); go("hour"); }}>The Hour</a>
          <a className="ag-navlink" href="#visit" onClick={(e) => { e.preventDefault(); go("visit"); }}>Visit</a>
          <button className="ag-reserve" onClick={() => go("reserve")}>Reserve</button>
        </div>
        <button className="ag-burger" onClick={() => go("reserve")}>Reserve</button>
      </nav>

      {/* HERO */}
      <header className="ag-hero" id="top">
        <div className="ag-sky" />
        <svg className="ag-stars" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          {[[12,8],[28,5],[44,11],[60,6],[76,9],[88,4],[20,15],[68,14],[36,18],[52,9]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="0.18" fill="#f3ecdf" opacity={0.5 + (i%3)*0.15} />
          ))}
        </svg>
        <Ridgeline />
        <div className="ag-grain" />
        <div className="ag-hero-inner">
          <div className="ag-hero-eyebrow ag-mono">39.19° N · 106.82° W — 9,712 ft</div>
          <h1 className="ag-hero-h1">Dinner at the <em>edge</em> of daylight.</h1>
          <p className="ag-hero-sub">
            A five-course high-country tasting menu, served as the last sun turns
            the peaks to fire. Foraged, hearth-cooked, and timed to the hour the
            mountains glow.
          </p>
          <div className="ag-hero-cta">
            <button className="ag-btn-solid" onClick={() => go("reserve")}>Reserve a table</button>
            <button className="ag-btn-ghost" onClick={() => go("menu")}>See the menu</button>
          </div>
        </div>
      </header>

      {/* ETHOS */}
      <section className="ag-section">
        <div className="ag-wrap ag-ethos">
          <div>
            <span className="ag-eyebrow ag-mono">Our table</span>
            <p className="ag-ethos-lead">
              We cook the mountain as we find it — <em>fleeting, seasonal, and a little wild.</em>
            </p>
          </div>
          <div className="ag-ethos-body">
            <p>
              Everything begins within a day's drive of the dining room. Trout pulled
              from cold alpine creeks, spruce tips and fireweed gathered along the
              treeline, elk and root vegetables from ranches we know by name.
            </p>
            <p>
              There is one menu each night, and it changes when the weather does. We
              cook over open fire and live coals, cure and smoke what the season gives,
              and pour mostly from the high deserts and slopes of the American West.
            </p>
            <p className="ag-ethos-sign ag-mono">— Est. 2019 · 24 seats · One seating, three times nightly</p>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="ag-section ag-menu" id="menu">
        <div className="ag-wrap">
          <div className="ag-menu-head">
            <div>
              <span className="ag-eyebrow ag-mono">Tonight's menu — late autumn</span>
              <h2 className="ag-menu-title">Five courses,<br/>one fading light.</h2>
            </div>
            <div className="ag-menu-meta">
              <div className="ag-price">$145</div>
              <div className="ag-mono" style={{ color: "var(--bone-faint)", marginTop: ".4rem" }}>per guest</div>
              <div className="ag-mono" style={{ color: "var(--bone-dim)", marginTop: ".8rem" }}>+ $95 pairing</div>
            </div>
          </div>
          {COURSES.map((c) => (
            <div className="ag-course" key={c.no}>
              <div className="ag-course-no">{c.no}</div>
              <div className="ag-course-main">
                <h4>{c.name}</h4>
                <p>{c.desc}</p>
              </div>
              <div className="ag-course-tag">{c.tag}</div>
            </div>
          ))}
          <p className="ag-mono" style={{ color: "var(--bone-faint)", marginTop: "2rem", lineHeight: 1.8 }}>
            Dietary needs are welcome with notice · Whole menu may shift with the morning's haul
          </p>
        </div>
      </section>

      {/* THE HOUR */}
      <section className="ag-section" id="hour">
        <div className="ag-wrap ag-hour">
          <div>
            <span className="ag-eyebrow ag-mono">Why we time it</span>
            <h3>The alpenglow lasts about fifteen minutes. Dinner is built around it.</h3>
            <p>
              Each evening, three seatings move through the same arc the sky does —
              from open daylight, through the brief gold of alpenglow, into the deep
              blue that follows. Choose the table that suits the light you came for.
            </p>
          </div>
          <div className="ag-hour-card">
            {SEATINGS.map((s) => (
              <div className="ag-seating" key={s.time}>
                <span className="ag-time">{s.time}</span>
                <span className="ag-desc">{s.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVE */}
      <section className="ag-section ag-reserve-sec" id="reserve">
        <div className="ag-wrap">
          <span className="ag-eyebrow ag-mono">Reservations</span>
          <h3>Hold a seat for the <em>hour the peaks burn.</em></h3>
          <div className="ag-form">
            <div className="ag-field">
              <label>Date</label>
              <input ref={date} type="date" />
            </div>
            <div className="ag-field">
              <label>Party</label>
              <select ref={party} defaultValue="2">
                {[2,3,4,5,6].map(n => <option key={n} value={n}>{n} guests</option>)}
              </select>
            </div>
            <div className="ag-field">
              <label>Seating</label>
              <select ref={seating} defaultValue="7:15">
                {SEATINGS.map(s => <option key={s.time} value={s.time}>{s.time}</option>)}
              </select>
            </div>
            <div className="ag-field" style={{ justifyContent: "flex-end" }}>
              <label style={{ visibility: "hidden" }}>Go</label>
              <button className="ag-btn-solid" onClick={book}>Request table</button>
            </div>
          </div>
          {confirm && <div className="ag-confirm">{confirm}</div>}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ag-footer" id="visit">
        <div className="ag-footer-grid">
          <div>
            <div className="ag-foot-mark">ALPENGLOW</div>
            <p>Dinner at the edge of daylight, in the Colorado high country.</p>
          </div>
          <div>
            <h5>Visit</h5>
            <p>712 Timberline Road<br/>Aspen, Colorado</p>
            <p>39.19° N · 106.82° W</p>
          </div>
          <div>
            <h5>Hours</h5>
            <p>Wednesday — Sunday</p>
            <p>Seatings 5:45 · 7:15 · 8:45</p>
            <a href="#reserve" onClick={(e)=>{e.preventDefault();go("reserve");}}>Reserve →</a>
          </div>
        </div>
        <div className="ag-foot-base">
          <span>© 2026 Alpenglow</span>
          <span className="ag-mono">Elev. 9,712 ft · Seats 24</span>
        </div>
      </footer>
    </div>
  );
}
