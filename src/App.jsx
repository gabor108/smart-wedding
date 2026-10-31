import { createElement, useState } from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Heart,
  Leaf,
  Menu,
  X,
  Check,
  Smartphone,
  Send,
  LayoutDashboard,
  MousePointer2,
  Sparkles,
  Mail,
  Users,
  CalendarDays,
  Copy,
  Plus,
  Trash2,
} from "lucide-react";
import "./App.css";

const baseUrl = import.meta.env.BASE_URL;

const designs = [
  {
    id: "botanika",
    name: "Botanika",
    tag: "TERMÉSZETES & IDŐTLEN",
    style: "botanical",
    names: "Lili & Bence",
    image: `${baseUrl}theme1.png`,
    category: "Botanikus",
  },
  {
    id: "pillanat",
    name: "Egy pillanat",
    tag: "RÓLATOK, ŐSZINTÉN",
    style: "photo",
    names: "Anna & Márk",
    category: "Fényképes",
  },
  {
    id: "romanca",
    name: "Románca",
    tag: "FINOM & ROMANTIKUS",
    style: "romantic",
    names: "Eszter & Ádám",
    image: `${baseUrl}theme_rosas.png`,
    category: "Romantikus",
  },
];
const initial = {
  names: "Lili & Bence",
  date: "2027-06-19",
  place: "Deák Udvarház, Kakucs",
  intro:
    "Egy történet. Két szív. Egy közös élet. Szeretettel meghívunk, hogy velünk ünnepeld a nagy napunkat.",
};
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">
        <Leaf size={23} />
      </span>
      igen<span className="brand-dot">.</span>
      <span className="brand-sub">OKOSMEGHÍVÓ</span>
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="nav-wrap">
        <Brand />
        <nav className={open ? "nav open" : "nav"}>
          <a href={`${baseUrl}#sablonok`} onClick={() => setOpen(false)}>
            Meghívóink
          </a>
          <a href={`${baseUrl}#hogyan`} onClick={() => setOpen(false)}>
            Így működik
          </a>
          <a href={`${baseUrl}#extrak`} onClick={() => setOpen(false)}>
            Ami benne van
          </a>
          <a href={`${baseUrl}#egyedi`} onClick={() => setOpen(false)}>
            Egyedi tervezés
          </a>
        </nav>
        <Link className="account" to="/admin">
          <LayoutDashboard size={16} /> Saját felületem{" "}
          <ArrowUpRight size={15} />
        </Link>
        <button
          className="menu"
          aria-label="Menü"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function CardArt({ design, large = false }) {
  return (
    <div className={`card-art ${design.style} ${large ? "large" : ""}`}>
      {design.style === "photo" ? (
        <>
          <div className="photo-shade" />
          <span className="mini-label">EGYÜTT A LEGSZEBB</span>
          <div className="photo-names">{design.names}</div>
          <span className="mini-date">2027. JÚNIUS 19.</span>
        </>
      ) : (
        <>
          <img
            className="floral"
            src={design.image}
            alt="Virágos meghívódísz"
          />
          <div className="invite-type">
            <span className="mini-label">ÖRÖMMEL MEGHÍVUNK</span>
            <div className="script-names">
              {design.names.split(" & ")[0]}
              <i>&</i>
              {design.names.split(" & ")[1]}
            </div>
            <span className="mini-date">2027. JÚNIUS 19.</span>
            <span className="tiny-line" />
            <span className="mini-foot">Együtt. Veletek.</span>
          </div>
        </>
      )}
    </div>
  );
}
function Home() {
  const [filter, setFilter] = useState("Összes");
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefSaved, setBriefSaved] = useState(false);
  return (
    <>
      <Header />
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> EGY NAGY NAP. EGY IGAZÁN SZEMÉLYES MEGHÍVÓ.
            </div>
            <h1>
              A ti történetetek.
              <br />
              Egy gyönyörű <em>igen.</em>
            </h1>
            <p>
              Az első pillanattól az utolsó visszajelzésig.
              <br />
              Személyre szabható esküvői okosmeghívók, amelyek
              <br className="desktop" /> épp olyan különlegesek, mint ti ketten.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#sablonok">
                Megtalálom a meghívónkat <ArrowRight size={17} />
              </a>
              <Link className="text-link" to="/demo/botanika">
                Kipróbálom a demót <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-proof">
              <div className="avatars">
                <span>É</span>
                <span>A</span>
                <span>D</span>
                <span>V</span>
              </div>
              <div>
                <div className="stars">★★★★★</div>
                <span>Apró részletek. Életre szóló emlékek.</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="floating-note">
              <Heart size={16} /> Szeretettel, nektek.
            </span>
            <div className="hero-envelope">
              <div className="envelope-back" />
              <div className="hero-paper">
                <img
                  src={`${baseUrl}theme1.png`}
                  alt="Olajágakkal díszített esküvői meghívó"
                />
                <div className="paper-words">
                  <span>ÖRÖMMEL MEGHÍVUNK</span>
                  <strong>
                    Lili <i>&</i> Bence
                  </strong>
                  <small>2027. JÚNIUS 19.</small>
                  <div className="paper-rule" />
                  <em>A közös történetünk veletek teljes.</em>
                </div>
              </div>
              <div className="envelope-front" />
              <div className="seal">
                L<span>&</span>B
              </div>
            </div>
            <div className="visual-label">
              <span className="small-spark">✧</span> Egy meghívó, ami élményt
              ad.
            </div>
            <span className="visual-caption">
              DIGITÁLISAN KÜLDÖD. SZÍVBŐL ÉRKEZIK.
            </span>
          </div>
        </section>
        <div className="benefits-strip">
          <span>
            <Leaf /> Kevesebb papír, több szeretet
          </span>
          <span>
            <Smartphone /> Mobilra tervezve
          </span>
          <span>
            <Send /> Egy link. Minden vendég.
          </span>
          <span>
            <Heart /> Teljesen a tiétek
          </span>
        </div>
        <section id="sablonok" className="templates section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">MEGTALÁLJUK A HOZZÁTOK ILLŐT</div>
              <h2>
                Melyik legyen a ti <em>meghívótok?</em>
              </h2>
            </div>
            <p>
              Más hangulat, ugyanaz a varázslat.
              <br />
              Nyissátok meg, és képzeljétek el a saját neveitekkel.
            </p>
          </div>
          <div className="filter-row">
            <div className="filters">
              {["Összes", "Botanikus", "Romantikus", "Fényképes"].map((f) => (
                <button
                  className={f === filter ? "active" : ""}
                  onClick={() => setFilter(f)}
                  key={f}
                >
                  {f}
                  {f === "Összes" && <span>3</span>}
                </button>
              ))}
            </div>
            <span className="demo-hint">
              <MousePointer2 size={14} /> Minden meghívó élőben kipróbálható
            </span>
          </div>
          <div className="template-grid">
            {designs
              .filter((d) => filter === "Összes" || d.category === filter)
              .map((d, i) => (
                <Link className="template-card" to={`/demo/${d.id}`} key={d.id}>
                  <div className="preview-wrap">
                    {i === 0 && filter === "Összes" && (
                      <span className="popular">KEDVENCETEK</span>
                    )}
                    <CardArt design={d} />
                    <span className="preview-hover">
                      Megnyitom a demót <ArrowUpRight size={18} />
                    </span>
                    <span className="card-open">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                  <div className="card-detail">
                    <div>
                      <h3>{d.name}</h3>
                      <span>{d.tag}</span>
                    </div>
                    <span className="color-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
          <p className="under-note">
            <Sparkles size={15} /> Mindegyik sablon a ti neveitekkel,
            színeitekkel és történetetekkel válik teljessé.
          </p>
        </section>
        <section className="how section" id="hogyan">
          <div className="eyebrow">EGYSZERŰEN, ÖRÖMMEL</div>
          <h2>
            A nagy naphoz vezető <em>három lépés.</em>
          </h2>
          <div className="steps">
            {[
              [
                "01",
                "Válasszatok egy hangulatot",
                "Találjátok meg a hozzátok illő sablont, vagy álmodjunk meg együtt valami egyedit.",
              ],
              [
                "02",
                "Töltsétek meg élettel",
                "A saját felületeteken megadhatjátok a neveket, helyszíneket és a nagy nap részleteit.",
              ],
              [
                "03",
                "Küldjétek el szeretettel",
                "Egyetlen link Messengeren vagy e-mailben. A visszajelzések pedig egy helyre érkeznek.",
              ],
            ].map(([n, t, p]) => (
              <article key={n}>
                <span className="step-number">{n}</span>
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="extras section" id="extrak">
          <div>
            <div className="eyebrow">SZÉP KÍVÜL. OKOS BELÜL.</div>
            <h2>
              Ti az élményekre.
              <br />
              Mi a <em>részletekre.</em>
            </h2>
            <p>
              Minden, ami egy gondtalan meghíváshoz kell.
              <br />
              Egyetlen szép, átlátható helyen.
            </p>
            <Link className="text-link" to="/admin">
              Nézzetek be a saját felületetekre <ArrowRight size={16} />
            </Link>
          </div>
          <div className="feature-grid">
            {[
              [
                Mail,
                "Borítékba zárt élmény",
                "Egy apró mozdulat, és feltárul a meghívótok.",
              ],
              [
                Users,
                "Visszajelzések egy helyen",
                "Ki jön, hányan érkeznek, van-e ételérzékenység?",
              ],
              [
                CalendarDays,
                "A nagy nap minden részlete",
                "Program, időpontok és helyszín, mindig kéznél.",
              ],
              [
                Send,
                "Küldés, ahogy nektek jó",
                "Megosztható link Messengeren, e-mailben vagy bárhol.",
              ],
            ].map(([Icon, t, p]) => (
              <article key={t}>
                {createElement(Icon, { size: 23 })}
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="custom section" id="egyedi">
          <span>✧</span>
          <div className="eyebrow">CSAK NEKTEK, SENKI MÁSNAK</div>
          <h2>
            Van egy egészen <em>saját elképzelésetek?</em>
          </h2>
          <p>
            Meséljetek róla. Az első színfolttól az utolsó apró animációig
            <br />
            megálmodjuk a meghívót, ami igazán ti vagytok.
          </p>
          <button
            className="btn primary"
            onClick={() => setBriefOpen(!briefOpen)}
          >
            Álmodjuk meg együtt <ArrowUpRight size={17} />
          </button>
          {briefOpen && (
            <div className="brief-form">
              {briefSaved ? (
                <div className="notice" role="status">
                  <Check size={18} />
                  Az elképzeléseteket elmentettük ebben a böngészőben. A demó
                  nem küld e-mailt.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    localStorage.setItem(
                      "igen_brief",
                      JSON.stringify(
                        Object.fromEntries(new FormData(e.currentTarget)),
                      ),
                    );
                    setBriefSaved(true);
                  }}
                >
                  <label>
                    Neveitek
                    <input name="names" required placeholder="Anna és Márk" />
                  </label>
                  <label>
                    Meséljetek az elképzelésetekről
                    <textarea
                      name="idea"
                      required
                      rows="4"
                      placeholder="Hangulat, színek, kedvenc virágok, különleges ötletek…"
                    />
                  </label>
                  <button className="btn primary">
                    Elképzelés mentése <Check size={16} />
                  </button>
                  <small>Demó: a vázlatot ezen az eszközön mentjük.</small>
                </form>
              )}
            </div>
          )}
        </section>
      </main>
      <footer>
        <Brand />
        <span>Egy kis digitális varázslat a nagy napotokra.</span>
        <span>© {new Date().getFullYear()} igen.</span>
      </footer>
    </>
  );
}
function Demo() {
  const { id } = useParams();
  const design = designs.find((d) => d.id === id) || designs[0];
  const [opened, setOpened] = useState(design.style === "photo");
  const [sent, setSent] = useState(false);
  const [attending, setAttending] = useState("yes");
  const custom = read("igen_settings", null);
  const data = custom || { ...initial, names: design.names };
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const guests = read("igen_guests", []);
    localStorage.setItem(
      "igen_guests",
      JSON.stringify([
        ...guests,
        {
          id: crypto.randomUUID(),
          name: f.get("name"),
          status: attending,
          count: attending === "yes" ? Number(f.get("count")) : 0,
          message: f.get("message"),
          diet: f.get("diet"),
        },
      ]),
    );
    setSent(true);
  }
  return (
    <>
      <div className="demo-toolbar">
        <Link to="/">← Vissza a sablonokhoz</Link>
        <span>ÉLŐ DEMÓ · {design.name}</span>
        <Link to="/admin">
          Személyre szabom <ArrowUpRight size={14} />
        </Link>
      </div>
      {!opened ? (
        <div className={`envelope-screen ${design.style}`}>
          <span className="eyebrow">EGY KÜLÖNLEGES MEGHÍVÁS ÉRKEZETT</span>
          <h1>{data.names}</h1>
          <button
            className="click-envelope"
            onClick={() => setOpened(true)}
            aria-label="Meghívó kinyitása"
          >
            <Mail size={100} strokeWidth={0.6} />
            <span className="wax">
              <Heart size={23} />
            </span>
          </button>
          <p>Kattints a pecsétre, és nyisd ki a meghívót!</p>
        </div>
      ) : (
        <main className={`demo-page ${design.style}`}>
          <section className="demo-cover">
            <CardArt large design={{ ...design, names: data.names }} />
            <div className="cover-bottom">
              <p>Szeretettel meghívunk az esküvőnkre</p>
              <a href="#tortenet">Fedezd fel a napunkat ↓</a>
            </div>
          </section>
          <section className="demo-story" id="tortenet">
            <Heart />
            <h2>
              A legszebb napunk.
              <br />
              <em>Veletek teljes.</em>
            </h2>
            <p>{data.intro}</p>
            <div className="date-place">
              <span>
                <CalendarDays />
                {new Date(data.date + "T12:00:00").toLocaleDateString("hu-HU", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span>
                <Leaf />
                {data.place}
              </span>
            </div>
          </section>
          <section className="program">
            <div className="eyebrow">A NAGY NAP MENETE</div>
            <h2>
              Ünnepeljünk <em>együtt!</em>
            </h2>
            <div>
              {[
                ["15:00", "Vendégvárás"],
                ["16:00", "Az igen pillanata"],
                ["18:00", "Ünnepi vacsora"],
                ["20:00", "Tánc hajnalig"],
              ].map(([time, title]) => (
                <article key={time}>
                  <span>{time}</span>
                  <Heart size={18} />
                  <h3>{title}</h3>
                </article>
              ))}
            </div>
            <a
              className="text-link"
              target="_blank"
              rel="noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.place)}`}
            >
              Útvonal a helyszínhez <ArrowUpRight size={16} />
            </a>
          </section>
          <section className="rsvp">
            <div className="eyebrow">SZÁMÍTHATUNK RÁD?</div>
            <h2>
              Ott leszel <em>velünk?</em>
            </h2>
            <p>Kérjük, jelezz vissza a nagy nap előtt.</p>
            {sent ? (
              <div className="success" role="status">
                <Check />
                <h3>Köszönjük a visszajelzést!</h3>
                <p>
                  {attending === "yes"
                    ? "Nagyon várjuk, hogy együtt ünnepeljünk!"
                    : "Köszönjük, hogy jelezted. Gondolunk rád!"}
                </p>
                <small>
                  A demó válaszát a saját felületen is megtalálod ebben a
                  böngészőben.
                </small>
              </div>
            ) : (
              <form onSubmit={submit}>
                <label>
                  Neved
                  <input
                    name="name"
                    required
                    placeholder="Hogy szólíthatunk?"
                    maxLength={100}
                  />
                </label>
                <div className="rsvp-choice">
                  <button
                    type="button"
                    className={attending === "yes" ? "selected" : ""}
                    onClick={() => setAttending("yes")}
                  >
                    Örömmel ott leszek ♡
                  </button>
                  <button
                    type="button"
                    className={attending === "no" ? "selected" : ""}
                    onClick={() => setAttending("no")}
                  >
                    Sajnos nem tudok menni
                  </button>
                </div>
                {attending === "yes" && (
                  <>
                    <label>
                      Hányan érkeztek?
                      <select name="count">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n}>{n}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Ételérzékenység, különleges kérés
                      <input
                        name="diet"
                        placeholder="Például: gluténmentes étkezés"
                      />
                    </label>
                  </>
                )}
                <label>
                  Üzenet a párnak
                  <textarea
                    name="message"
                    rows="3"
                    placeholder="Néhány kedves szó…"
                  />
                </label>
                <button className="btn primary">
                  Visszajelzés elküldése <Send size={16} />
                </button>
                <small>Demó: a válasz ezen az eszközön kerül mentésre.</small>
              </form>
            )}
          </section>
          <div className="demo-end">
            <h2>{data.names}</h2>
            <Heart />
            <Link to="/">Készült szeretettel · igen.</Link>
          </div>
        </main>
      )}
    </>
  );
}
function Dashboard() {
  const [data, setData] = useState(() => read("igen_settings", initial));
  const [guests, setGuests] = useState(() => read("igen_guests", []));
  const [notice, setNotice] = useState("");
  const [name, setName] = useState("");
  function save(e) {
    e.preventDefault();
    localStorage.setItem("igen_settings", JSON.stringify(data));
    setNotice("A meghívó adatait elmentettük.");
  }
  function updateGuests(next) {
    setGuests(next);
    localStorage.setItem("igen_guests", JSON.stringify(next));
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${location.origin}${baseUrl}demo/botanika/`);
      setNotice(
        "A meghívólinket a vágólapra másoltuk. Küldheted Messengeren is.",
      );
    } catch {
      setNotice(`Meghívólink: ${location.origin}${baseUrl}demo/botanika/`);
    }
  }
  return (
    <>
      <Header />
      <main className="dashboard section">
        <div className="eyebrow">SAJÁT FELÜLET · KIPRÓBÁLHATÓ DEMÓ</div>
        <div className="dash-title">
          <div>
            <h1>
              A nagy napotok, <em>egy helyen.</em>
            </h1>
            <p>Szerkesszétek a meghívót, és kövessétek a visszajelzéseket.</p>
          </div>
          <Link to="/demo/botanika" className="btn secondary">
            Meghívó megnyitása <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="local-note">
          <Sparkles size={17} /> Ez egy demófelület. Az adatok ebben a
          böngészőben tárolódnak; a link más eszközön az alap demót mutatja.
        </div>
        <div className="stats">
          {[
            ["Meghívottak", guests.length],
            [
              "Visszajelzett",
              guests.filter((g) => g.status !== "pending").length,
            ],
            [
              "Érkező vendégek",
              guests.reduce(
                (s, g) => s + (g.status === "yes" ? g.count : 0),
                0,
              ),
            ],
            ["Nem tud eljönni", guests.filter((g) => g.status === "no").length],
          ].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        {notice && (
          <div className="notice" role="status">
            <Check size={18} />
            {notice}
            <button
              aria-label="Értesítés bezárása"
              onClick={() => setNotice("")}
            >
              <X size={16} />
            </button>
          </div>
        )}
        <div className="dash-grid">
          <section className="dash-panel">
            <h2>A meghívó részletei</h2>
            <form onSubmit={save}>
              {[
                ["names", "Neveitek"],
                ["date", "Esküvő dátuma"],
                ["place", "Helyszín"],
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    required
                    type={key === "date" ? "date" : "text"}
                    value={data[key]}
                    onChange={(e) =>
                      setData({ ...data, [key]: e.target.value })
                    }
                  />
                </label>
              ))}
              <label>
                A ti történetetek
                <textarea
                  rows="4"
                  value={data.intro}
                  onChange={(e) => setData({ ...data, intro: e.target.value })}
                />
              </label>
              <button className="btn primary">
                Változtatások mentése <Check size={16} />
              </button>
            </form>
          </section>
          <section className="dash-panel">
            <div className="panel-head">
              <h2>Vendégek és válaszok</h2>
              <Users size={21} />
            </div>
            <form
              className="guest-add"
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) {
                  updateGuests([
                    ...guests,
                    {
                      id: crypto.randomUUID(),
                      name: name.trim(),
                      status: "pending",
                      count: 0,
                    },
                  ]);
                  setName("");
                }
              }}
            >
              <input
                aria-label="Új vendég neve"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Új vendég neve"
                required
              />
              <button className="btn primary" aria-label="Vendég hozzáadása">
                <Plus size={19} />
              </button>
            </form>
            <div className="guest-list">
              {guests.length === 0 ? (
                <div className="empty">
                  <Mail size={32} />
                  <h3>Minden egy meghívással kezdődik.</h3>
                  <p>
                    Adj hozzá vendéget, vagy töltsd ki a demó visszajelző
                    űrlapját.
                  </p>
                </div>
              ) : (
                guests.map((g) => (
                  <article key={g.id}>
                    <div>
                      <strong>{g.name}</strong>
                      <span>
                        {g.status === "yes"
                          ? `Ott lesz · ${g.count} fő`
                          : g.status === "no"
                            ? "Nem tud eljönni"
                            : "Válaszra vár"}
                      </span>
                      {g.diet && <small>Étkezés: {g.diet}</small>}
                      {g.message && <small>„{g.message}”</small>}
                    </div>
                    <button
                      aria-label={`${g.name} törlése`}
                      onClick={() =>
                        updateGuests(guests.filter((v) => v.id !== g.id))
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </article>
                ))
              )}
            </div>
            <button className="btn secondary" onClick={copy}>
              <Copy size={16} /> Meghívólink másolása
            </button>
            <p className="helper">
              Másold ki, és illeszd be a Messenger-beszélgetésbe.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/demo/:id" element={<Demo />} />
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/login" element={<Dashboard />} />
      <Route
        path="*"
        element={
          <>
            <Header />
            <div className="section">
              <h1>Ez a meghívó még nem érkezett meg.</h1>
              <Link className="btn primary" to="/">
                Vissza a kezdőlapra
              </Link>
            </div>
          </>
        }
      />
    </Routes>
  );
}
