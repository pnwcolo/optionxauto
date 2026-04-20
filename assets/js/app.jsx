// Option X Automotive — redesigned site components
// Single-page app with client-side routing across Home/Services/About/Contact

const { useState, useEffect, useMemo, useRef, useCallback } = React;

// --------------------------------------------------------------
// Copy (two tones, swappable via Tweaks)
// --------------------------------------------------------------
const COPY = {
  plain: {
    heroKicker: "File №·001 · Independent Repair",
    heroTitle: ["Honest repair,", { accent: "one set of hands." }],
    heroSub:
      "Cars, trucks, small equipment, and boats — diagnosed, parts-ordered, and fixed by the person who answers the phone. No service writer. No handoff. No surprises on the bill.",
    heroCta1: "See the work",
    heroCta2: "Email the shop",
    workEyebrow: "01 — The Work",
    workTitle: ["If it runs on fuel,", "it comes through the door."],
    workMeta:
      "Five broad categories, most makes, most model years. If a job needs a dealer tool or a machine shop, you'll hear that up front — not after the bill is printed.",
    talkEyebrow: "02 — Straight Talk",
    talkTitle: ["No service writer.", "No game of telephone."],
    talkMeta:
      "Whoever answers the phone is also the one who diagnoses the problem, orders the parts, and does the repair.",
    areaEyebrow: "03 — Service Area",
    areaTitle: ["Based in", "Snohomish County."],
    ctaHome: ["Got something ", { em: "sitting in the driveway?" }, " Let's take a look."],
    ctaServices: ["Not sure if it fits? ", { em: "Ask anyway." }],
    ctaAbout: ["Ready to talk about ", { em: "your project?" }],
    ctaContact: [{ em: "One engine" }, " at a time. That's the whole operation."],
  },
  warm: {
    heroKicker: "Snohomish County · Since the first tune-up",
    heroTitle: ["Your mechanic,", { accent: "and only your mechanic." }],
    heroTitle: ["A shop run by ", { accent: "the person working on your car." }],
    heroSub:
      "One person answers the phone, writes the estimate, and turns the wrench. Cars, trucks, mowers, boats — if it has an engine and you're tired of looking at it, let's talk.",
    heroCta1: "See what we fix",
    heroCta2: "Say hello",
    workEyebrow: "What we do",
    workTitle: ["If it has an engine,", "bring it by."],
    workMeta:
      "Five broad categories, most makes, most model years. When something's outside our wheelhouse, you'll hear it up front — with a pointer to someone who can help.",
    talkEyebrow: "How we work",
    talkTitle: ["The person who picks up", "is the person with the wrench."],
    talkMeta:
      "No service writers. No handoffs. Nothing lost in translation because there's nobody to translate it to.",
    areaEyebrow: "Where we are",
    areaTitle: ["Right here in", "Snohomish County."],
    ctaHome: ["Got something ", { em: "sitting in the driveway?" }, " Let's take a look."],
    ctaServices: ["Something we didn't list? ", { em: "Ask anyway." }],
    ctaAbout: ["Ready when ", { em: "you are." }],
    ctaContact: [{ em: "One engine" }, " at a time. That's the whole operation."],
  },
};

function renderPhrase(phrase) {
  if (typeof phrase === "string") return phrase;
  if (Array.isArray(phrase))
    return phrase.map((p, i) => <React.Fragment key={i}>{renderPhrase(p)}</React.Fragment>);
  if (phrase && phrase.accent) return <span style={{ color: "var(--accent)" }}>{phrase.accent}</span>;
  if (phrase && phrase.em) return <em>{phrase.em}</em>;
  return null;
}

const SERVICES = [
  {
    id: "automotive",
    num: "01",
    title: "Automotive",
    img: "assets/img/automotive.jpg",
    short:
      "Brakes, suspension, engine and drivetrain repair, fluid services, and general maintenance on cars and light trucks.",
    intro:
      "The bread and butter — cars and light trucks, most makes and model years. Daily drivers, project cars, and the one that's been sitting because you don't know where to start.",
    list: [
      "Brake service — pads, rotors, calipers, lines",
      "Suspension — shocks, struts, bushings, alignment referrals",
      "Engine & drivetrain repair",
      "Fluid services — oil, coolant, transmission, differential",
      "General maintenance & tune-up work",
    ],
  },
  {
    id: "diesel",
    num: "02",
    title: "Diesel & Drivetrain",
    img: "assets/img/diesel.jpg",
    short:
      "Heavier work on trucks and work vehicles — drivetrain, cooling, and fuel system repairs that keep a rig earning its keep.",
    intro:
      "Heavier work on trucks and work vehicles. Driveshafts, u-joints, cooling systems, fuel delivery — the stuff that keeps a rig earning its keep instead of sitting on jack stands.",
    list: [
      "Driveshaft & u-joint replacement",
      "Cooling system diagnosis & repair",
      "Fuel system service",
      "Transfer case & differential work",
      "Preventive maintenance for work vehicles",
    ],
  },
  {
    id: "diagnostics",
    num: "03",
    title: "Diagnostics & Electrical",
    img: "assets/img/diagnostics.jpg",
    short:
      "Chasing the weird one — no-starts, intermittent faults, check-engine lights nobody else can pin down.",
    intro:
      "Chasing the weird one — no-starts, intermittent faults, check-engine lights that nobody else could pin down. Logical, patient troubleshooting without the shotgun parts approach.",
    list: [
      "Check-engine / OBD-II diagnostics",
      "No-start & intermittent fault diagnosis",
      "Battery, alternator, starter testing & replacement",
      "Wiring repair & accessory install",
      "Sensor diagnosis & replacement",
    ],
  },
  {
    id: "small-equipment",
    num: "04",
    title: "Small Equipment",
    img: "assets/img/small-equipment.jpg",
    short:
      "Mowers, generators, and similar gas-powered machines. If it has a pull cord or a key, give it a shot.",
    intro:
      "Mowers, generators, pressure washers, and similar gas-powered machines. Season prep and the usual won't-start calls. Smaller than a car, bigger than a headache.",
    list: [
      "Riding & push-mower repair",
      "Generator service & load testing",
      "Carburetor cleaning & tune-up",
      "Fuel system service",
      "Seasonal prep & winterization",
    ],
  },
  {
    id: "marine",
    num: "05",
    title: "Marine",
    img: "assets/img/marine.jpg",
    short:
      "Outboards and basic inboard maintenance. Season prep, winterization, and the usual get-it-running-again calls.",
    intro:
      "Outboards and basic inboard maintenance. The boat that's been under a tarp since last October, or the one you want ready for opening day on the lake.",
    list: [
      "Outboard service & repair",
      "Basic inboard maintenance",
      "Impeller & water pump service",
      "Winterization & spring commissioning",
      "No-start & running-issue diagnosis",
    ],
  },
];

const NOT_A_FIT = [
  { name: "Heavy machine work", why: "Goes out to a specialist machine shop" },
  { name: "Factory reprogramming / module flashing", why: "Requires dealer-only tools" },
  { name: "Dealer-tool-only diagnostics", why: "Some manufacturers lock out independent shops" },
  { name: "Collision / body work", why: "Not our specialty — we'll point you to a good one" },
];

const PRINCIPLES = [
  {
    num: "Principle · 01",
    title: "No handoffs.",
    text: "The person you talk to is the person turning the wrench. Nothing gets lost in translation because there's nobody to translate to.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 12h10"/><path d="m13 6 6 6-6 6"/>
      </svg>
    ),
  },
  {
    num: "Principle · 02",
    title: "Estimates before surprises.",
    text: "If a job is going to cost more or take longer, you hear about it before the work happens — never after the bill is already printed.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8"/><path d="M8 14h5"/>
      </svg>
    ),
  },
  {
    num: "Principle · 03",
    title: "Honest referrals out.",
    text: "Dealer-tool-only jobs and heavy machine work go elsewhere. You'll hear that up front, along with a pointer to someone who can.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"/>
      </svg>
    ),
  },
];

const AREA_TOWNS = ["Snohomish", "Monroe", "Lake Stevens", "Everett", "Marysville", "Granite Falls"];

// --------------------------------------------------------------
// Primitives
// --------------------------------------------------------------
function Reveal({ children, d = 0, as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${rest.className || ""}`} style={{ "--d": d, ...rest.style }} {...rest}>
      {children}
    </Tag>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>
    </svg>
  );
}

// --------------------------------------------------------------
// Nav + Footer
// --------------------------------------------------------------
function Nav({ route, navigate }) {
  const pages = [
    { id: "home", label: "Home", href: "#/" },
    { id: "services", label: "Services", href: "#/services" },
    { id: "about", label: "About", href: "#/about" },
    { id: "contact", label: "Contact", href: "#/contact" },
  ];
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__brand" href="#/" onClick={(e) => { e.preventDefault(); navigate("home"); }}>
          <img src="assets/img/logo.png" alt="Option X Automotive" />
          <span className="nav__brand-tag">Snohomish Co., WA</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {pages.map((p) => (
            <a
              key={p.id}
              href={p.href}
              aria-current={route === p.id ? "page" : undefined}
              onClick={(e) => { e.preventDefault(); navigate(p.id); }}
            >
              {p.label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn--ghost nav__cta"
          href="#/contact"
          onClick={(e) => { e.preventDefault(); navigate("contact"); }}
        >
          Email the shop <ArrowRight />
        </a>
      </div>
    </header>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="assets/img/logo.png" alt="Option X Automotive" />
            <span className="footer__brand-sub">One set of hands · Start to finish</span>
          </div>
          <div>
            <h4>Site</h4>
            <ul>
              <li><a href="#/" onClick={(e) => { e.preventDefault(); navigate("home"); }}>Home</a></li>
              <li><a href="#/services" onClick={(e) => { e.preventDefault(); navigate("services"); }}>Services</a></li>
              <li><a href="#/about" onClick={(e) => { e.preventDefault(); navigate("about"); }}>About</a></li>
              <li><a href="#/contact" onClick={(e) => { e.preventDefault(); navigate("contact"); }}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Reach</h4>
            <ul>
              <li><a href="mailto:hello@optionxauto.com">hello@optionxauto.com</a></li>
              <li>By appointment</li>
              <li>Snohomish County, WA</li>
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61570070305459"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Option X Auto on Facebook"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Hours</h4>
            <ul>
              <li>Weekdays · by appt.</li>
              <li>Evenings · sometimes</li>
              <li>Weekends · often</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 Option X Automotive</span>
          <span>One set of hands · Start to finish</span>
        </div>
      </div>
    </footer>
  );
}

// --------------------------------------------------------------
// Map (Snohomish County, stylized)
// --------------------------------------------------------------
function CountyMap() {
  return (
    <div className="map-card">
      <span className="map-card__label">Fig. 03 · Service Radius</span>
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <defs>
          <pattern id="grid-map" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(14,17,22,0.08)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#grid-map)"/>
        <path
          d="M 40 50 L 340 48 L 352 82 L 358 132 L 346 172 L 330 205 L 298 235 L 236 250 L 180 245 L 128 230 L 82 206 L 54 170 L 44 118 Z"
          fill="color-mix(in oklch, var(--accent) 8%, transparent)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
        <g transform="translate(200,150)">
          <circle r="30" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 4" opacity="0.5"/>
          <circle r="18" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 3"/>
          <circle r="5" fill="var(--accent)"/>
        </g>
        <text x="200" y="102" fontFamily="var(--ff-mono)" fontSize="9" fill="var(--accent)" textAnchor="middle" letterSpacing="2">THE SHOP</text>
        <g fontFamily="var(--ff-mono)" fontSize="8" fill="var(--muted)">
          <circle cx="160" cy="180" r="2" fill="var(--muted)"/>
          <text x="166" y="183">Snohomish</text>
          <circle cx="250" cy="120" r="2" fill="var(--muted)"/>
          <text x="256" y="123">Monroe</text>
          <circle cx="120" cy="130" r="2" fill="var(--muted)"/>
          <text x="80" y="125">Everett</text>
        </g>
      </svg>
      <span className="map-card__coord">47.9°N · 122.1°W</span>
    </div>
  );
}

// --------------------------------------------------------------
// Home
// --------------------------------------------------------------
function Home({ copy, navigate, heroVariant }) {
  return (
    <>
      <section className={`hero hero--${heroVariant}`}>
        <div className="container">
          <div className="hero__grid">
            <div className="hero__copy">
              <Reveal>
                <div className="hero__kicker"><span className="dot"/>{copy.heroKicker}</div>
              </Reveal>
              <Reveal d={1} as="h1" className="display hero__title" style={{ fontSize: "clamp(22px, 1rem + 2.2vw, 48px)", whiteSpace: "nowrap" }}>
                {renderPhrase(copy.heroTitle[0])}{" "}
                {renderPhrase(copy.heroTitle[1])}
              </Reveal>
              <Reveal d={2} as="p" className="hero__sub">{copy.heroSub}</Reveal>
              <Reveal d={3} className="hero__ctas">
                <a className="btn btn--accent btn--lg" href="#/contact" onClick={(e) => { e.preventDefault(); navigate("contact"); }}>
                  {copy.heroCta2} <ArrowRight />
                </a>
                <a className="btn btn--ghost btn--lg" href="#work" onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>
                  {copy.heroCta1}
                </a>
              </Reveal>
              <Reveal d={4} as="dl" className="hero__meta">
                <div><dt>Based</dt><dd>Snohomish Co., WA</dd></div>
                <div><dt>Works on</dt><dd>Cars · Trucks · Boats</dd></div>
                <div><dt>Philosophy</dt><dd>Straight talk</dd></div>
                <div><dt>Response</dt><dd>1–2 days</dd></div>
              </Reveal>
            </div>
            {heroVariant === "split" && (
              <Reveal d={2} as="figure" className="hero__media" style={{ margin: 0 }}>
                <img src="assets/img/diagnostics.jpg" alt="Mechanic inspecting a cylinder head" />
              </Reveal>
            )}
          </div>
          {(heroVariant === "centered" || heroVariant === "stacked") && (
            <Reveal d={4} className="hero__media">
              <img src="assets/img/diagnostics.jpg" alt="Mechanic inspecting a cylinder head" />
            </Reveal>
          )}
        </div>
      </section>

      <section className="section section--paper" id="work">
        <div className="container">
          <Reveal as="header" className="section-head">
            <div>
              <span className="eyebrow section-head__eyebrow">{copy.workEyebrow}</span>
              <h2 className="display display--l section-head__title">
                {renderPhrase(copy.workTitle[0])}<br/>{renderPhrase(copy.workTitle[1])}
              </h2>
            </div>
            <p className="section-head__meta">{copy.workMeta}</p>
          </Reveal>
          <ol className="work">
            {SERVICES.map((s, i) => (
              <Reveal as="li" className="work__row" key={s.id} d={i}
                onClick={() => navigate("services", s.id)}>
                <span className="work__num">{s.num}</span>
                <h3 className="work__title">{s.title}</h3>
                <p className="work__desc">{s.short}</p>
                <a
                  className="work__more"
                  href={`#/services/${s.id}`}
                  onClick={(e) => { e.preventDefault(); navigate("services", s.id); }}
                >
                  Details
                </a>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <Reveal as="header" className="section-head">
            <div>
              <span className="eyebrow section-head__eyebrow" style={{ color: "color-mix(in oklch, var(--bone) 55%, transparent)" }}>{copy.talkEyebrow}</span>
              <h2 className="display display--l section-head__title" style={{ color: "var(--bone)" }}>
                {renderPhrase(copy.talkTitle[0])}<br/>{renderPhrase(copy.talkTitle[1])}
              </h2>
            </div>
            <p className="section-head__meta">{copy.talkMeta}</p>
          </Reveal>

          <div className="principles">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="article" className="principle" key={p.title} d={i}
                style={{ background: "var(--ink-2)", color: "var(--bone)" }}>
                <div className="principle__icon" style={{ background: "var(--accent)" }}>{p.icon}</div>
                <div className="principle__num" style={{ color: "color-mix(in oklch, var(--bone) 55%, transparent)" }}>{p.num}</div>
                <h3 className="principle__title">{p.title}</h3>
                <p className="principle__text" style={{ color: "color-mix(in oklch, var(--bone) 70%, transparent)" }}>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <Reveal as="header" className="section-head">
            <div>
              <span className="eyebrow section-head__eyebrow">{copy.areaEyebrow}</span>
              <h2 className="display display--l section-head__title">
                {renderPhrase(copy.areaTitle[0])}<br/>{renderPhrase(copy.areaTitle[1])}
              </h2>
            </div>
            <p className="section-head__meta">A local shop for local work. Drop-off by appointment — email ahead and we'll find timing that works.</p>
          </Reveal>
          <div className="area-grid">
            <Reveal><CountyMap /></Reveal>
            <Reveal d={1}>
              <h3 className="display display--m" style={{ marginBottom: 20 }}>A local shop<br/>for local work.</h3>
              <p style={{ color: "var(--muted)", maxWidth: "40ch" }}>
                Most jobs come from the communities right around the shop — daily drivers, work trucks, farm equipment, and the boat that's been sitting under a tarp since last fall.
              </p>
              <ul className="area-list">
                {AREA_TOWNS.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand phrase={copy.ctaHome} navigate={navigate} />
    </>
  );
}

// --------------------------------------------------------------
// Services
// --------------------------------------------------------------
function Services({ copy, navigate, focusId }) {
  useEffect(() => {
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  }, [focusId]);

  return (
    <>
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero__grid">
            <div>
              <Reveal>
                <div className="hero__kicker"><span className="dot"/>File №·002 · Service Index</div>
              </Reveal>
              <Reveal d={1} as="h1" className="display display--xxl" style={{ marginTop: 22 }}>
                The work.
              </Reveal>
            </div>
            <Reveal d={2} as="p" className="hero__sub">
              What typically comes through the door — and what doesn't. Most makes, most model years. If you don't see it listed, ask anyway.
            </Reveal>
          </div>
          <Reveal d={3} style={{ marginTop: 48, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {SERVICES.map((s) => (
              <a
                key={s.id}
                className="btn btn--ghost"
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{ fontFamily: "var(--ff-mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}
              >
                {s.num} · {s.title}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          {SERVICES.map((s, i) => (
            <article className={`svc-row ${i % 2 ? "svc-row--reverse" : ""}`} key={s.id} id={s.id}>
              <Reveal className="svc-row__media">
                <img src={s.img} alt={s.title} loading="lazy" />
              </Reveal>
              <Reveal d={1}>
                <div className="svc-row__num">{s.num} · Category</div>
                <h2 className="svc-row__title">{s.title}</h2>
                <p className="svc-row__intro">{s.intro}</p>
                <ul className="svc-row__list">
                  {s.list.map((item, j) => (
                    <li key={j} data-num={String.fromCharCode(65 + j)}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <Reveal as="header" className="section-head">
            <div>
              <span className="eyebrow section-head__eyebrow" style={{ color: "color-mix(in oklch, var(--bone) 55%, transparent)" }}>Honesty Index</span>
              <h2 className="display display--l section-head__title" style={{ color: "var(--bone)" }}>
                What we <em style={{ color: "var(--accent)", fontStyle: "italic", fontWeight: 500 }}>won't</em> take on.
              </h2>
            </div>
            <p className="section-head__meta">
              Some jobs aren't a good fit for a one-person shop. You'll hear that upfront — before the work starts — not partway through when it's too late to back out.
            </p>
          </Reveal>
          <div className="honesty">
            <Reveal>
              <p className="honesty__intro">
                Every shop has edges. Being honest about them is how we keep the trust that makes this whole thing work.
              </p>
            </Reveal>
            <Reveal d={1} as="ul" className="honesty__list">
              {NOT_A_FIT.map((n) => (
                <li key={n.name}>
                  <span/>
                  <span className="honesty__name">{n.name}</span>
                  <span className="honesty__why">{n.why}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand phrase={copy.ctaServices} navigate={navigate} />
    </>
  );
}

// --------------------------------------------------------------
// About
// --------------------------------------------------------------
function About({ copy, navigate }) {
  return (
    <>
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero__grid">
            <div>
              <Reveal>
                <img
                  src={window.__IMG['logo']}
                  alt=""
                  aria-hidden="true"
                  style={{ height: 40, width: "auto", opacity: 0.35, filter: "grayscale(1)", display: "block" }}
                />
              </Reveal>
              <Reveal d={1} as="h1" className="display display--xxl" style={{ marginTop: 22 }}>
                About the shop.
              </Reveal>
            </div>
            <Reveal d={2} as="p" className="hero__sub">
              A small independent repair shop in Snohomish County, Washington. One person, one set of hands — start to finish.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <Reveal as="div" className="prose">
            <p className="lead">
              Option X Automotive is a local repair shop based in Snohomish County, Washington. Cars, trucks, small equipment, and boats all come through the same door. If it has an engine and you're tired of looking at it sit in the driveway, it's worth a phone call or email.
            </p>
            <p>
              I thrive on authenticity. Whoever answers the phone is also the one who diagnoses the problem, orders the parts, and does the repair. No service writer, no handoff, no losing details in translation. That keeps overhead down and communication direct.
            </p>
            <p>
              Typical work includes brakes, suspension, electrical, engine and drivetrain repair, diagnostics, fluid services, and general maintenance on most makes and model years. Small equipment covers things like mowers, generators, and similar gas-powered machines. Boat service focuses on outboards and basic inboard maintenance.
            </p>
            <p>
              Some jobs — heavy machine work, factory reprogramming, or anything that requires a dealer-only tool — may need to go elsewhere, and you'll be told that upfront rather than partway through.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 0, paddingBottom: 28 }}>
        <div className="container" style={{ textAlign: "center" }}>
          <Reveal>
            <img
              src={window.__IMG['logo']}
              alt=""
              aria-hidden="true"
              style={{ height: 56, width: "auto", opacity: 0.15, filter: "grayscale(1)", display: "inline-block" }}
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal as="figure" style={{ margin: 0 }}>
            <img
              src="assets/img/about_us.jpg"
              alt="The Option X Auto shop in Snohomish County, Washington"
              loading="lazy"
              decoding="async"
              style={{ width: "100%", height: "auto", maxHeight: 560, objectFit: "cover", display: "block", borderRadius: 4 }}
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--bone">
        <div className="container">
          <Reveal as="header" className="section-head">
            <div>
              <span className="eyebrow section-head__eyebrow">Operating Principles</span>
              <h2 className="display display--l section-head__title">One set of hands,<br/>start to finish.</h2>
            </div>
            <p className="section-head__meta">
              Three rules the shop runs on. They're boring, but they're the whole reason the business works the way it does.
            </p>
          </Reveal>
          <div className="principles">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="article" className="principle" key={p.title} d={i}>
                <div className="principle__icon">{p.icon}</div>
                <div className="principle__num">{p.num}</div>
                <h3 className="principle__title">{p.title}</h3>
                <p className="principle__text">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="container">
          <Reveal as="div" className="pullquote">
            <div className="pullquote__mark" aria-hidden="true">“</div>
            <div>
              <blockquote>
                The goal isn't to be the biggest shop in the county. It's to do honest work at a fair price and be the kind of place people are glad they found.
              </blockquote>
              <span className="pullquote__cite">— Option X Automotive · Mission</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="area-grid">
            <Reveal>
              <span className="eyebrow" style={{ marginBottom: 16, display: "inline-block" }}>Location</span>
              <h2 className="display display--l" style={{ marginTop: 12, marginBottom: 20 }}>Snohomish County,<br/>Washington.</h2>
              <p style={{ color: "var(--muted)", maxWidth: "46ch", fontSize: "var(--step-0)", marginBottom: 14 }}>
                A Pacific Northwest county of small towns, farm roads, boat launches, and trucks that earn their keep. The work reflects the place — practical, weather-beaten, and worth keeping on the road.
              </p>
              <p style={{ color: "var(--muted)", maxWidth: "46ch", fontSize: "var(--step-0)" }}>
                Drop-off by appointment. Email ahead with a short description of what's going on and we'll figure out timing that works for both of us.
              </p>
            </Reveal>
            <Reveal d={1}><CountyMap /></Reveal>
          </div>
        </div>
      </section>

      <CtaBand phrase={copy.ctaAbout} navigate={navigate} />
    </>
  );
}

// --------------------------------------------------------------
// Contact
// --------------------------------------------------------------
function Contact({ copy, navigate }) {
  return (
    <>
      <section className="svc-hero">
        <div className="container">
          <div className="svc-hero__grid">
            <div>
              <Reveal>
                <div className="hero__kicker"><span className="dot"/>File №·004 · Get in Touch</div>
              </Reveal>
              <Reveal d={1} as="h1" className="display display--xxl" style={{ marginTop: 22 }}>
                Drop a line.
              </Reveal>
            </div>
            <Reveal d={2} as="p" className="hero__sub">
              Email is the best way to reach the shop. A couple lines about the vehicle or the problem is all we need to start figuring out next steps.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="contact-grid">
            <Reveal as="div" className="contact-how">
              <span className="eyebrow">How it works</span>
              <h2>The short version.</h2>
              <p>
                No forms, no phone tree, no "please leave a message and someone will call you back." You email the shop, the shop emails you back.
              </p>
              <p>
                If what you're describing isn't a good fit for a one-person independent, you'll hear that too — along with a pointer to somebody who can handle it.
              </p>
              <ol>
                <li>Send a note with year, make, model (or equipment type), and what's going on.</li>
                <li>A photo or short video of the symptom helps — attach if you can.</li>
                <li>Expect a reply within a day or two. Evenings and weekends included when possible.</li>
                <li>If it looks like a fit, we'll talk drop-off timing. If not, you'll get a referral.</li>
              </ol>
            </Reveal>

            <Reveal d={1} as="aside" className="contact-card" id="email-card">
              <span className="eyebrow" style={{ color: "color-mix(in oklch, var(--bone) 55%, transparent)" }}>Direct Line · Email</span>
              <h3>Write the shop.</h3>
              <p style={{ color: "color-mix(in oklch, var(--bone) 75%, transparent)", margin: "0 0 22px", maxWidth: "40ch" }}>
                Click below and your mail client opens with the subject already filled in. Tell us what you're working with.
              </p>
              <a
                className="contact-card__email"
                href="mailto:hello@optionxauto.com?subject=Option%20X%20%E2%80%94%20Service%20Inquiry&body=Year%2FMake%2FModel%20(or%20equipment)%3A%0D%0A%0D%0AWhat%27s%20going%20on%3A%0D%0A%0D%0AHow%20soon%20you%27d%20like%20to%20drop%20it%20off%3A%0D%0A%0D%0A"
              >
                hello@optionxauto.com <ArrowRight />
              </a>
              <dl className="contact-meta">
                <div><dt>Area</dt><dd>Snohomish County, WA</dd></div>
                <div><dt>Hours</dt><dd>By appointment</dd></div>
                <div><dt>Drop-off</dt><dd>Scheduled only</dd></div>
                <div><dt>Response</dt><dd>1–2 days</dd></div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand phrase={copy.ctaContact} navigate={navigate} />
    </>
  );
}

// --------------------------------------------------------------
// CTA Band
// --------------------------------------------------------------
function CtaBand({ phrase, navigate }) {
  return (
    <section className="cta-band">
      <span className="cta-band__deco" aria-hidden="true">OX</span>
      <div className="container cta-band__inner">
        <Reveal as="h2" className="cta-band__title">
          {renderPhrase(phrase)}
        </Reveal>
        <Reveal d={1}>
          <a
            className="btn btn--accent btn--lg"
            href="#/contact"
            onClick={(e) => { e.preventDefault(); navigate("contact"); }}
          >
            Email the shop <ArrowRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// --------------------------------------------------------------
// Tweaks panel
// --------------------------------------------------------------
const TWEAK_OPTIONS = {
  palette: [
    { id: "ink", label: "Ink", swatch: "#D64242" },
    { id: "slate", label: "Slate", swatch: "#121821" },
    { id: "olive", label: "Olive", swatch: "#C55D2A" },
    { id: "red", label: "Brand red", swatch: "#C8102E" },
  ],
  type: [
    { id: "default", label: "Inter Tight" },
    { id: "editorial", label: "Fraunces" },
    { id: "industrial", label: "Archivo" },
  ],
  hero: [
    { id: "split", label: "Split" },
    { id: "centered", label: "Centered" },
    { id: "stacked", label: "Stacked" },
  ],
  img: [
    { id: "clean", label: "Clean" },
    { id: "mono", label: "Mono" },
    { id: "duotone", label: "Duotone" },
    { id: "warm", label: "Warm" },
  ],
  density: [
    { id: "default", label: "Default" },
    { id: "airy", label: "Airy" },
    { id: "tight", label: "Tight" },
  ],
  tone: [
    { id: "plain", label: "Straight talk" },
    { id: "warm", label: "Warm & personal" },
  ],
};

function Tweaks({ tweaks, setTweaks, editMode }) {
  const [collapsed, setCollapsed] = useState(false);
  if (!editMode) return null;

  const set = (key, val) => setTweaks((t) => ({ ...t, [key]: val }));

  return (
    <aside className="tweaks" data-collapsed={collapsed}>
      <div className="tweaks__head">
        <span className="tweaks__title">Tweaks</span>
        <button className="tweaks__toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "Open ▴" : "Close ▾"}
        </button>
      </div>
      <div className="tweaks__body">
        <Group label="Palette" value={tweaks.palette} onChange={(v) => set("palette", v)} options={TWEAK_OPTIONS.palette} withSwatch />
        <Group label="Typography" value={tweaks.type} onChange={(v) => set("type", v)} options={TWEAK_OPTIONS.type} />
        <Group label="Hero layout" value={tweaks.hero} onChange={(v) => set("hero", v)} options={TWEAK_OPTIONS.hero} />
        <Group label="Imagery" value={tweaks.img} onChange={(v) => set("img", v)} options={TWEAK_OPTIONS.img} />
        <Group label="Density" value={tweaks.density} onChange={(v) => set("density", v)} options={TWEAK_OPTIONS.density} />
        <Group label="Copy tone" value={tweaks.tone} onChange={(v) => set("tone", v)} options={TWEAK_OPTIONS.tone} />
      </div>
    </aside>
  );
}

function Group({ label, value, onChange, options, withSwatch }) {
  return (
    <div className="tweak-group">
      <span className="tweak-group__label">{label}</span>
      <div className="tweak-options">
        {options.map((o) => (
          <button
            key={o.id}
            className="tweak-chip"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
          >
            {withSwatch && <span className="tweak-swatch" style={{ "--swatch": o.swatch }} />}
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// --------------------------------------------------------------
// App
// --------------------------------------------------------------
function App({ initialTweaks }) {
  const [tweaks, setTweaks] = useState(initialTweaks);
  const [route, setRoute] = useState(() => {
    const saved = localStorage.getItem("ox.route");
    return saved || "home";
  });
  const [focusId, setFocusId] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Apply tweaks to <html>
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.palette = tweaks.palette;
    html.dataset.type = tweaks.type;
    html.dataset.img = tweaks.img;
    html.dataset.density = tweaks.density;
    // persist
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: tweaks }, "*");
  }, [tweaks]);

  // Route persistence
  useEffect(() => {
    localStorage.setItem("ox.route", route);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route]);

  // Edit-mode bridge
  useEffect(() => {
    const handler = (e) => {
      if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setEditMode(true);
      if (e.data.type === "__deactivate_edit_mode") setEditMode(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const navigate = useCallback((r, focus) => {
    setRoute(r);
    setFocusId(focus || null);
  }, []);

  const copy = tweaks.tone === "warm" ? COPY.warm : COPY.plain;
  const heroVariant = tweaks.hero;

  return (
    <>
      <Nav route={route} navigate={navigate} />
      <main data-screen-label={`0${["home","services","about","contact"].indexOf(route)+1} ${route}`}>
        {route === "home" && <Home copy={copy} navigate={navigate} heroVariant={heroVariant} />}
        {route === "services" && <Services copy={copy} navigate={navigate} focusId={focusId} />}
        {route === "about" && <About copy={copy} navigate={navigate} />}
        {route === "contact" && <Contact copy={copy} navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
      <Tweaks tweaks={tweaks} setTweaks={setTweaks} editMode={editMode} />
    </>
  );
}

Object.assign(window, { App });

// Mount
try {
  const __oxRoot = ReactDOM.createRoot(document.getElementById("root"));
  __oxRoot.render(<App initialTweaks={window.__OX_DEFAULTS} />);
} catch (err) {
  document.getElementById("root").innerHTML =
    '<pre style="color:#c00;padding:20px;white-space:pre-wrap;font:12px monospace">' +
    (err && err.stack || String(err)) + '</pre>';
  console.error("Mount error:", err);
}
