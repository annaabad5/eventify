/* global React */
const { useState, useEffect } = React;

// ============================================================
// EVENTIFY TIKTOK ADS — matched to the live website
// Brand tokens lifted directly from eventify-mkt.netlify.app
// ============================================================
const C = {
  ink: "#0D1117",      // page background
  card: "#14181F",     // card surface
  line: "#1F2530",     // hairline borders
  white: "#F5F5F7",    // primary text
  mute: "#8A8F99",     // secondary text
  pink: "#FF4D6F",     // brand accent
  pinkSoft: "#FF4D6F1A",
  cyan: "#67E8F9",     // "gratis" + status
};

// ----------------- atoms ------------------
const Logo = ({ size = 28, color = C.white }) => (
  <div
    style={{
      fontFamily: "'Inter', sans-serif",
      fontWeight: 800,
      letterSpacing: "-0.03em",
      fontSize: size,
      color,
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.28,
    }}
  >
    <span
      style={{
        width: size * 0.28,
        height: size * 0.28,
        borderRadius: "50%",
        background: C.pink,
        display: "inline-block",
      }}
    />
    eventify
  </div>
);

const Pill = ({ children, bg = C.pink, color = "#fff", lightning = false, outline = false }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: outline ? "10px 18px" : "10px 18px",
      borderRadius: 999,
      background: outline ? "transparent" : bg,
      border: outline ? `1.5px solid ${bg}` : "none",
      color: outline ? bg : color,
      fontFamily: "'Inter', sans-serif",
      fontWeight: 700,
      fontSize: 18,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {lightning ? <span style={{ fontSize: 18 }}>⚡</span> : null}
    {children}
  </div>
);

// Pink marquee strip exactly like the website
const Marquee = ({ items = DEFAULT_EVENTS, height = 64, fontSize = 22 }) => (
  <div
    style={{
      width: "100%",
      height,
      background: C.pink,
      color: "#fff",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
      fontFamily: "'JetBrains Mono', monospace",
      fontWeight: 600,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      fontSize,
    }}
  >
    <div style={{ display: "flex", gap: 48, paddingLeft: 40, whiteSpace: "nowrap" }}>
      {[...items, ...items].map((e, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: fontSize * 0.7 }}>◆</span>
          <span>{e}</span>
        </span>
      ))}
    </div>
  </div>
);

const DEFAULT_EVENTS = [
  "COLDPLAY · 14 JUN · RIVER PLATE",
  "BRESH INVIERNO · 5 JUL · NICETO",
  "TINI TOUR · 21 MAY · CÓRDOBA",
  "DUKI · 19 JUL · MOVISTAR",
  "FESTIVAL DE JAZZ · 3 AGO · USINA",
  "FERIA DEL VINO · 28 JUN · PALERMO",
];

// Site-style nav bar (compact)
const SiteNav = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "44px 60px 0",
      fontFamily: "'Inter', sans-serif",
    }}
  >
    <Logo size={42} />
    <div
      style={{
        background: C.pink,
        color: "#fff",
        padding: "16px 28px",
        borderRadius: 999,
        fontWeight: 700,
        fontSize: 22,
      }}
    >
      Comenzar gratis
    </div>
  </div>
);

// Mono meta line like the website
const Meta = ({ children, color = C.mute, size = 20 }) => (
  <div
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      color,
      fontSize: size,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

// Phone shell
const Phone = ({ children, w = 480 }) => (
  <div
    style={{
      width: w,
      height: w * 2.05,
      borderRadius: w * 0.13,
      background: "#000",
      padding: 8,
      boxShadow:
        "0 30px 80px rgba(0,0,0,0.55), inset 0 0 0 2px rgba(255,255,255,0.06)",
      position: "relative",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 14,
        left: "50%",
        transform: "translateX(-50%)",
        width: w * 0.3,
        height: 22,
        background: "#000",
        borderRadius: 12,
        zIndex: 3,
      }}
    />
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: w * 0.11,
        overflow: "hidden",
        background: C.ink,
        position: "relative",
      }}
    >
      {children}
    </div>
  </div>
);

// Site "Alertas" notification card
const AlertCard = ({ icon = "⚡", title, body, time, accent = C.pink }) => (
  <div
    style={{
      display: "flex",
      gap: 14,
      padding: "14px 16px",
      borderBottom: `1px solid ${C.line}`,
      alignItems: "flex-start",
      fontFamily: "'Inter', sans-serif",
      color: C.white,
    }}
  >
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: 10,
        background: `${accent}22`,
        color: accent,
        display: "grid",
        placeItems: "center",
        fontSize: 18,
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
      <div style={{ fontSize: 12, color: C.mute, marginTop: 2 }}>{body}</div>
    </div>
    <div style={{ fontSize: 11, color: C.mute, whiteSpace: "nowrap" }}>{time}</div>
  </div>
);

// Static photo helper using <img> (most reliable with html-to-image)
const Pic = ({ src, style = {} }) => (
  <img
    src={src}
    crossOrigin="anonymous"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      ...style,
    }}
  />
);

// ============================================================
// AD 01 — TYPOGRAPHIC HOOK · "Enterate primero"
// Minimal. Site nav, marquee, huge headline, CTA. No image needed.
// ============================================================
const Ad1 = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: C.ink,
      color: C.white,
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <SiteNav />
    <div style={{ marginTop: 36 }}>
      <Marquee height={72} fontSize={24} />
    </div>

    <div style={{ flex: 1, padding: "120px 60px 0", position: "relative" }}>
      <Meta size={22}>// La app de eventos #1</Meta>

      <div
        style={{
          marginTop: 28,
          fontFamily: "'Inter', sans-serif",
          fontWeight: 900,
          fontSize: 220,
          lineHeight: 0.88,
          letterSpacing: "-0.055em",
        }}
      >
        Enterate
        <br />
        <span style={{ color: C.pink }}>primero.</span>
      </div>

      <div
        style={{
          marginTop: 60,
          fontSize: 40,
          fontWeight: 500,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          color: C.white,
          maxWidth: 880,
        }}
      >
        Recibí preventas, fechas nuevas
        <br />
        y planes antes que nadie.
      </div>
    </div>

    {/* footer CTA */}
    <div
      style={{
        padding: "0 60px 100px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Meta color={C.mute}>app · iOS + Android</Meta>
      <div
        style={{
          background: C.pink,
          color: "#fff",
          padding: "26px 44px",
          borderRadius: 999,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: "-0.01em",
        }}
      >
        Comenzar gratis →
      </div>
    </div>
  </div>
);

// ============================================================
// AD 02 — HERO ARTIST · "PREVENTA ACTIVA" (replica del card)
// Big artist photo slot, exactly the way the website shows Coldplay.
// ============================================================
const Ad2 = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: C.ink,
      color: C.white,
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <SiteNav />
    <Marquee height={64} fontSize={20} />

    {/* hero card area */}
    <div style={{ padding: "60px 60px 0", flex: 1, display: "flex", flexDirection: "column" }}>
      {/* big artist visual */}
      <div
        style={{
          position: "relative",
          borderRadius: 32,
          overflow: "hidden",
          flex: 1,
          background: C.card,
          border: `1px solid ${C.line}`,
        }}
      >
        <img
          src="uploads/coldplay-tour.png"
          crossOrigin="anonymous"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* gradient bottom for legibility */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, transparent 0%, transparent 40%, rgba(13,17,23,0.95) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* top-left preventa pill */}
        <div style={{ position: "absolute", top: 32, left: 32 }}>
          <Pill outline bg={C.pink} lightning>
            Preventa activa
          </Pill>
        </div>

        {/* bottom content */}
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            bottom: 36,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 92,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            Coldplay
          </div>
          <div
            style={{
              marginTop: 18,
              display: "flex",
              gap: 18,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Meta size={22} color={C.white}>14 JUN 2026</Meta>
            <Meta size={22} color={C.mute}>·</Meta>
            <Meta size={22} color={C.white}>RIVER PLATE</Meta>
          </div>
        </div>
      </div>

      {/* alert callout below */}
      <div
        style={{
          marginTop: 36,
          background: C.card,
          border: `1px solid ${C.line}`,
          borderRadius: 24,
          padding: "32px 36px",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            background: C.pinkSoft,
            color: C.pink,
            display: "grid",
            placeItems: "center",
            fontSize: 34,
            flexShrink: 0,
          }}
        >
          🔔
        </div>
        <div style={{ flex: 1 }}>
          <Meta size={16} color={C.pink}>Eventify te avisó hace 1 min</Meta>
          <div
            style={{
              fontSize: 36,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              marginTop: 6,
              lineHeight: 1.1,
            }}
          >
            No te quedes afuera.
          </div>
        </div>
      </div>
    </div>

    {/* footer */}
    <div
      style={{
        padding: "36px 60px 60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          fontSize: 26,
          color: C.mute,
          fontWeight: 500,
        }}
      >
        Activá tus alertas en la app
      </div>
      <div
        style={{
          background: C.pink,
          color: "#fff",
          padding: "22px 36px",
          borderRadius: 999,
          fontWeight: 700,
          fontSize: 28,
        }}
      >
        Comenzar gratis →
      </div>
    </div>
  </div>
);

// ============================================================
// AD 03 — ARTIST GRID · "Todo lo que te gusta"
// Cards exactly like the site's event rows (cover thumb, label, title, date, price)
// ============================================================
const ArtistCard = ({ id, category, name, date, venue, price, accent = C.pink, free, img }) => (
  <div
    style={{
      background: C.card,
      border: `1px solid ${C.line}`,
      borderRadius: 28,
      padding: 24,
      display: "flex",
      gap: 22,
      alignItems: "center",
      fontFamily: "'Inter', sans-serif",
      color: C.white,
    }}
  >
    <div
      style={{
        width: 160,
        height: 160,
        borderRadius: 18,
        overflow: "hidden",
        flexShrink: 0,
        background: `linear-gradient(135deg, ${accent}66, #00000088)`,
      }}
    >
      <Pic src={img} />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <Meta size={18} color={C.pink}>{category}</Meta>
      <div
        style={{
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          marginTop: 4,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {name}
      </div>
      <div style={{ marginTop: 8, display: "flex", gap: 12, alignItems: "center" }}>
        <Meta size={18} color={C.mute}>{date}</Meta>
        <Meta size={18} color={C.mute}>·</Meta>
        <Meta size={18} color={C.mute}>{venue}</Meta>
      </div>
    </div>
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        fontWeight: 800,
        fontSize: 32,
        color: free ? C.cyan : C.white,
        whiteSpace: "nowrap",
      }}
    >
      {free ? "GRATIS" : price}
    </div>
  </div>
);

const Ad3 = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: C.ink,
      color: C.white,
      fontFamily: "'Inter', sans-serif",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <SiteNav />
    <Marquee height={64} fontSize={20} />

    <div style={{ padding: "70px 60px 0" }}>
      <Meta size={22}>// Todos los eventos · Buenos Aires</Meta>
      <div
        style={{
          fontSize: 124,
          fontWeight: 900,
          lineHeight: 0.92,
          letterSpacing: "-0.045em",
          marginTop: 24,
        }}
      >
        Todo lo que
        <br />
        te gusta,
        <br />
        <span style={{ color: C.pink }}>en un lugar.</span>
      </div>
    </div>

    <div
      style={{
        padding: "60px 60px 0",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        flex: 1,
      }}
    >
      <ArtistCard
        id="coldplay"
        category="MÚSICA"
        name="Coldplay"
        date="14 JUN 2026"
        venue="River Plate"
        price="$45.000"
        accent="#6C2BD9"
        img="uploads/coldplay.webp"
      />
      <ArtistCard
        id="bresh"
        category="FIESTA"
        name="Bresh — Invierno"
        date="05 JUL 2026"
        venue="Niceto Club"
        price="$12.000"
        accent="#FF1F6D"
        img="uploads/bresh.jpeg"
      />
      <ArtistCard
        id="vino"
        category="GASTRONOMÍA"
        name="Feria del Vino"
        date="28 JUN 2026"
        venue="Palermo"
        free
        accent="#9C4221"
        img="uploads/feriavino.jpeg"
      />
      <ArtistCard
        id="jazz"
        category="MÚSICA"
        name="Festival de Jazz BA"
        date="03 AGO 2026"
        venue="Usina del Arte"
        free
        accent="#3AB6FF"
        img="uploads/jazz.webp"
      />
    </div>

    <div
      style={{
        padding: "50px 60px 70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ fontSize: 28, color: C.mute, fontWeight: 500 }}>
        + 240 eventos esta semana
      </div>
      <div
        style={{
          background: C.pink,
          color: "#fff",
          padding: "22px 36px",
          borderRadius: 999,
          fontWeight: 700,
          fontSize: 28,
        }}
      >
        Descubrir →
      </div>
    </div>
  </div>
);

// ============================================================
// AD 04 — PHONE · "Mis alertas" en vivo (replica del side panel)
// ============================================================
const Ad4 = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: C.ink,
      color: C.white,
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* background grain / glow */}
    <div
      style={{
        position: "absolute",
        width: 800,
        height: 800,
        borderRadius: "50%",
        background: C.pink,
        opacity: 0.18,
        filter: "blur(180px)",
        top: -200,
        left: -200,
      }}
    />
    <div
      style={{
        position: "absolute",
        width: 900,
        height: 900,
        borderRadius: "50%",
        background: C.cyan,
        opacity: 0.1,
        filter: "blur(180px)",
        bottom: -300,
        right: -300,
      }}
    />

    <div style={{ position: "relative" }}>
      <SiteNav />
      <div style={{ marginTop: 36 }}>
        <Marquee height={64} fontSize={20} />
      </div>
    </div>

    {/* headline */}
    <div style={{ padding: "80px 60px 0", position: "relative" }}>
      <Meta size={22}>// Notificaciones inteligentes</Meta>
      <div
        style={{
          marginTop: 24,
          fontSize: 124,
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: "-0.045em",
        }}
      >
        La app te
        <br />
        <span style={{ color: C.pink }}>avisa.</span>
      </div>
    </div>

    {/* phone */}
    <div
      style={{
        position: "absolute",
        bottom: -120,
        left: "50%",
        transform: "translateX(-50%) rotate(-4deg)",
      }}
    >
      <Phone w={620}>
        {/* mock app top */}
        <div
          style={{
            height: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px 0",
            fontFamily: "'Inter', sans-serif",
            color: C.white,
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          <span>9:41</span>
          <span>📶 🔋</span>
        </div>
        <div
          style={{
            padding: "16px 24px 8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          <Logo size={24} />
          <span style={{ color: C.pink, fontSize: 20 }}>🔔</span>
        </div>

        {/* "Mis alertas" panel */}
        <div style={{ padding: "20px 24px 0" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>
              Notificaciones
            </div>
            <Meta size={11} color={C.mute}>MARCAR LEÍDO</Meta>
          </div>

          <div
            style={{
              background: C.card,
              border: `1px solid ${C.line}`,
              borderRadius: 18,
              overflow: "hidden",
              marginTop: 12,
            }}
          >
            <AlertCard
              icon="⚡"
              title="Preventa activa — Coldplay"
              body="River Plate · 14 jun · pocas entradas"
              time="ahora"
            />
            <AlertCard
              icon="🎤"
              title="Tini agregó 2da fecha"
              body="7 jun · River Plate"
              time="1 h"
              accent={C.cyan}
            />
            <AlertCard
              icon="🎉"
              title="Bresh Invierno"
              body="Quedan menos de 200 entradas"
              time="3 h"
              accent="#FFB020"
            />
            <AlertCard
              icon="📅"
              title="Jazz BA confirmó lineup"
              body="Festival 3 ago · Usina del Arte"
              time="ayer"
              accent={C.cyan}
            />
          </div>

          {/* CTA button inside app */}
          <div
            style={{
              marginTop: 18,
              background: C.pink,
              color: "#fff",
              textAlign: "center",
              padding: "14px",
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            Activar alertas
          </div>
        </div>
      </Phone>
    </div>
  </div>
);

// ============================================================
// AD 05 — SOLD OUT · "Nunca más te enteres tarde"
// Strong typographic hook with crossed-out word
// ============================================================
const Ad5 = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: C.ink,
      color: C.white,
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <SiteNav />
    <Marquee height={64} fontSize={20} />

    <div style={{ flex: 1, padding: "150px 60px 0", position: "relative" }}>
      <Meta size={22}>// Nunca más te enteres tarde</Meta>

      {/* SOLD OUT crossed */}
      <div style={{ marginTop: 50, position: "relative", display: "inline-block" }}>
        <div
          style={{
            fontSize: 220,
            fontWeight: 900,
            lineHeight: 0.85,
            letterSpacing: "-0.055em",
            color: "#3A3F4A",
          }}
        >
          Sold
          <br />
          out.
        </div>
        <div
          style={{
            position: "absolute",
            top: "47%",
            left: "-4%",
            width: "108%",
            height: 24,
            background: C.pink,
            transform: "rotate(-7deg)",
            borderRadius: 2,
            boxShadow: `0 0 36px ${C.pink}`,
          }}
        />
      </div>

      {/* huge replacement */}
      <div
        style={{
          marginTop: 80,
          fontSize: 200,
          fontWeight: 900,
          lineHeight: 0.85,
          letterSpacing: "-0.055em",
        }}
      >
        Entradas
        <br />
        <span style={{ color: C.pink }}>en mano.</span>
      </div>
    </div>

    <div
      style={{
        padding: "0 60px 70px",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 30,
      }}
    >
      <div style={{ maxWidth: 600 }}>
        <div
          style={{
            fontSize: 34,
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            color: C.white,
          }}
        >
          Te avisamos cuando arranca la preventa.
        </div>
      </div>
      <div
        style={{
          background: C.pink,
          color: "#fff",
          padding: "26px 40px",
          borderRadius: 999,
          fontWeight: 700,
          fontSize: 30,
          whiteSpace: "nowrap",
        }}
      >
        Comenzar gratis →
      </div>
    </div>
  </div>
);

// ============================================================
// AD 06 — WEEK BOARD · "Esta semana en BA"
// Mosaic of artist tiles with site styling
// ============================================================
const WeekTile = ({ id, day, month, name, venue, tag, tagColor = C.pink, accent, img }) => (
  <div
    style={{
      position: "relative",
      borderRadius: 24,
      overflow: "hidden",
      background: C.card,
      border: `1px solid ${C.line}`,
      aspectRatio: "1 / 1.15",
    }}
  >
    <Pic src={img} style={{ position: "absolute", inset: 0 }} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 30%, rgba(0,0,0,0.92) 100%)",
        pointerEvents: "none",
      }}
    />

    {/* date stamp */}
    <div
      style={{
        position: "absolute",
        top: 18,
        left: 18,
        color: "#fff",
        fontFamily: "'Inter', sans-serif",
        textAlign: "center",
        lineHeight: 1,
      }}
    >
      <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-0.04em" }}>{day}</div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 16,
          letterSpacing: "0.18em",
          color: C.pink,
          marginTop: 2,
        }}
      >
        {month}
      </div>
    </div>

    {/* tag */}
    {tag ? (
      <div style={{ position: "absolute", top: 18, right: 18 }}>
        <div
          style={{
            background: tagColor === "cyan" ? C.cyan : C.pink,
            color: tagColor === "cyan" ? C.ink : "#fff",
            padding: "6px 12px",
            borderRadius: 999,
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {tag}
        </div>
      </div>
    ) : null}

    {/* name */}
    <div
      style={{
        position: "absolute",
        left: 18,
        right: 18,
        bottom: 18,
        color: "#fff",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: "-0.025em",
          lineHeight: 1,
          textTransform: "uppercase",
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14,
          color: C.mute,
          marginTop: 8,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {venue}
      </div>
    </div>
  </div>
);

const Ad6 = () => {
  const week = [
    { id: "coldplay", day: "14", month: "JUN", name: "Coldplay", venue: "River Plate", tag: "preventa", accent: "#6C2BD9", img: "uploads/coldplay.webp" },
    { id: "bresh", day: "05", month: "JUL", name: "Bresh", venue: "Niceto", tag: "últimas", accent: "#FF1F6D", img: "uploads/bresh.jpeg" },
    { id: "tini", day: "07", month: "JUN", name: "Tini", venue: "River Plate", tag: "2da fecha", accent: "#E11D48", img: "uploads/tini-stoessel-2.webp" },
    { id: "duki", day: "19", month: "JUL", name: "Duki", venue: "Movistar", tag: "preventa", accent: "#FFB020", img: "uploads/duki.jpg" },
    { id: "jazz", day: "03", month: "AGO", name: "Jazz BA", venue: "Usina del Arte", tag: "gratis", tagColor: "cyan", accent: "#3AB6FF", img: "uploads/jazz.webp" },
    { id: "vino", day: "28", month: "JUN", name: "Feria Vino", venue: "Palermo", tag: "gratis", tagColor: "cyan", accent: "#9C4221", img: "uploads/feriavino.jpeg" },
  ];

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        background: C.ink,
        color: C.white,
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SiteNav />
      <Marquee height={64} fontSize={20} />

      <div style={{ padding: "60px 60px 0" }}>
        <Meta size={22}>// Esta semana en Buenos Aires</Meta>
        <div
          style={{
            fontSize: 124,
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: "-0.045em",
            marginTop: 24,
          }}
        >
          Lo que se
          <br />
          <span style={{ color: C.pink }}>viene.</span>
        </div>
      </div>

      <div
        style={{
          padding: "60px 60px 0",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 22,
          flex: 1,
        }}
      >
        {week.map((w) => (
          <WeekTile key={w.id} {...w} />
        ))}
      </div>

      <div
        style={{
          padding: "50px 60px 70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          <Logo size={28} />
          <div
            style={{
              fontSize: 22,
              color: C.mute,
              fontWeight: 500,
            }}
          >
            + 240 eventos en BA
          </div>
        </div>
        <div
          style={{
            background: C.pink,
            color: "#fff",
            padding: "22px 36px",
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 28,
          }}
        >
          Ver todos →
        </div>
      </div>
    </div>
  );
};

// ============================================================
// AD 07 — ARTIST WALL · "Elegí tus artistas"
// Mosaic 3x4 of artist faces showing breadth of the catalogue
// ============================================================
const Ad7 = () => {
  const wall = [
    { id: "duki",       img: "uploads/duki.jpg" },
    { id: "tini",       img: "uploads/tini-stoessel-2.webp" },
    { id: "bizarrap",   img: "uploads/bizarrap.jpeg" },
    { id: "lali",       img: "uploads/lali.avif" },
    { id: "nickinicole",img: "uploads/Nicki_nicole.webp" },
    { id: "wos",        img: "uploads/wos.jpg" },
    { id: "trueno",     img: "uploads/trueno.jpg" },
    { id: "charlotte",  img: "uploads/charlottedewitte.jpg" },
    { id: "fisher",     img: "uploads/fisher.jpeg" },
    { id: "airbag",     img: "uploads/airbag.jpeg" },
    { id: "polaco",     img: "uploads/elpolaco.webp" },
    { id: "pappo",      img: "uploads/pappo.webp" },
  ];
  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        background: C.ink,
        color: C.white,
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <SiteNav />
      <Marquee height={64} fontSize={20} />

      <div style={{ padding: "50px 60px 0" }}>
        <Meta size={22}>// Mis artistas</Meta>
        <div
          style={{
            fontSize: 124,
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: "-0.045em",
            marginTop: 20,
          }}
        >
          Elegí
          <br />
          <span style={{ color: C.pink }}>tus artistas.</span>
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 30,
            fontWeight: 500,
            color: C.mute,
            letterSpacing: "-0.015em",
          }}
        >
          Personalizá tu feed. Recibí solo
          <br />
          lo que te importa.
        </div>
      </div>

      {/* mosaic 3x4 */}
      <div
        style={{
          padding: "50px 60px 0",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          flex: 1,
        }}
      >
        {wall.map((a, i) => (
          <div
            key={a.id}
            style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "1 / 1.15",
              background: C.card,
              border: `1px solid ${C.line}`,
            }}
          >
            <Pic src={a.img} style={{ position: "absolute", inset: 0 }} />
            {/* checkmark badge on a few to suggest "selected" */}
            {[0, 2, 4, 5, 8].includes(i) ? (
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  background: C.pink,
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 900,
                  fontSize: 22,
                  boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
                }}
              >
                ✓
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "40px 60px 70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ fontSize: 26, color: C.mute, fontWeight: 500 }}>
          + 1.200 artistas en la app
        </div>
        <div
          style={{
            background: C.pink,
            color: "#fff",
            padding: "22px 36px",
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 28,
          }}
        >
          Empezar →
        </div>
      </div>
    </div>
  );
};

// expose
Object.assign(window, { Ad1, Ad2, Ad3, Ad4, Ad5, Ad6, Ad7 });
