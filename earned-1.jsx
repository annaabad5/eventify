/* global React */

// ============================================================
// EVENTIFY — MEDIOS GANADOS · piezas sociales (1-3)
// Tokens idénticos a ads.jsx / marketing.jsx
// ============================================================
const E = {
  ink: "#0D1117",
  card: "#14181F",
  line: "#1F2530",
  white: "#F5F5F7",
  mute: "#8A8F99",
  pink: "#FF4D6F",
  cyan: "#67E8F9",
  wa: "#0B141A",
  waBubbleIn: "#1F2C34",
  waBubbleOut: "#005C4B",
  waAccent: "#25D366",
};

// brand dot-logo (lowercase)
const ELogo = ({ size = 28, color = E.white }) => (
  <span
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
    <span style={{ width: size * 0.28, height: size * 0.28, borderRadius: "50%", background: E.pink, display: "inline-block" }} />
    eventify
  </span>
);

const EPic = ({ src, style = {} }) => (
  <img
    src={src}
    crossOrigin="anonymous"
    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", ...style }}
  />
);

const EMeta = ({ children, color = E.mute, size = 20 }) => (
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

// circular avatar with initial (clean, Spotify/Ticketmaster style)
const Avatar = ({ initial, size = 64, bg = E.pink, color = "#fff", ring = false }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      flexShrink: 0,
      padding: ring ? 3 : 0,
      background: ring ? `linear-gradient(45deg, ${E.pink}, #ffb020, ${E.pink})` : "transparent",
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        background: bg,
        color,
        display: "grid",
        placeItems: "center",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 800,
        fontSize: size * 0.42,
        letterSpacing: "-0.02em",
        border: ring ? `3px solid ${E.ink}` : "none",
        boxSizing: "border-box",
      }}
    >
      {initial}
    </div>
  </div>
);

// status bar (iOS-ish)
const StatusBar = ({ color = "#fff" }) => (
  <div
    style={{
      height: 56,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "12px 56px 0",
      color,
      fontWeight: 700,
      fontSize: 26,
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      zIndex: 6,
    }}
  >
    <span>9:41</span>
    <span style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 24 }}>
      <span>●●●●</span>
      <span>📶</span>
      <span>🔋</span>
    </span>
  </div>
);

// "Lo encontré en Eventify" — branded IG link sticker
const EventifySticker = ({ rotate = -4, scale = 1 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14 * scale,
      background: "#fff",
      color: E.ink,
      padding: `${16 * scale}px ${24 * scale}px`,
      borderRadius: 18 * scale,
      transform: `rotate(${rotate}deg)`,
      boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
      fontFamily: "'Inter', sans-serif",
    }}
  >
    <span style={{ fontSize: 26 * scale }}>✨</span>
    <span style={{ fontSize: 26 * scale, fontWeight: 700, letterSpacing: "-0.01em" }}>Lo encontré en</span>
    <ELogo size={30 * scale} color={E.ink} />
  </div>
);

// ============================================================
// 01 — INSTAGRAM STORY · un usuario comparte un evento
// Foto de recital en BA + datos + sticker "Lo encontré en Eventify"
// ============================================================
const UserShareStory = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: "#000",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', sans-serif",
    }}
  >
    {/* full bleed concert photo */}
    <EPic src="uploads/coldplay.webp" style={{ position: "absolute", inset: 0, height: "100%" }} />
    {/* gradients top + bottom for legibility */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 50%, rgba(0,0,0,.85) 100%)",
      }}
    />

    {/* story progress bars */}
    <div style={{ position: "absolute", top: 22, left: 22, right: 22, display: "flex", gap: 8, zIndex: 6 }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ flex: 1, height: 6, borderRadius: 4, background: "rgba(255,255,255,0.35)", overflow: "hidden" }}>
          {i === 0 ? <div style={{ width: "70%", height: "100%", background: "#fff" }} /> : null}
        </div>
      ))}
    </div>

    {/* header — the USER (earned: their own story) */}
    <div style={{ position: "absolute", top: 46, left: 22, right: 22, display: "flex", alignItems: "center", gap: 14, zIndex: 6 }}>
      <Avatar initial="S" size={66} bg="#6C2BD9" ring />
      <div style={{ flex: 1, color: "#fff" }}>
        <div style={{ fontSize: 24, fontWeight: 700 }}>sofi.gomez</div>
        <div style={{ fontSize: 17, color: "rgba(255,255,255,0.7)" }}>hace 3 min</div>
      </div>
      <div style={{ color: "#fff", fontSize: 30 }}>⋯</div>
      <div style={{ color: "#fff", fontSize: 30 }}>✕</div>
    </div>

    {/* user caption (handwritten-ish, top) */}
    <div
      style={{
        position: "absolute",
        top: 240,
        left: 0,
        right: 0,
        textAlign: "center",
        color: "#fff",
        fontSize: 60,
        fontWeight: 800,
        letterSpacing: "-0.03em",
        textShadow: "0 4px 20px rgba(0,0,0,0.6)",
        lineHeight: 1.05,
        padding: "0 80px",
      }}
    >
      No puedo con esto 🤩
    </div>

    {/* music sticker */}
    <div
      style={{
        position: "absolute",
        top: 430,
        left: "50%",
        transform: "translateX(-50%) rotate(3deg)",
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        background: "rgba(0,0,0,0.45)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.25)",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: 999,
        fontSize: 24,
        fontWeight: 600,
        zIndex: 5,
      }}
    >
      🎵 Coldplay — Yellow
    </div>

    {/* event info card (glass) */}
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 470,
        background: "rgba(20,24,31,0.72)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 28,
        padding: "30px 34px",
        color: "#fff",
        zIndex: 5,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ background: E.pink, color: "#fff", fontSize: 16, fontWeight: 800, padding: "6px 14px", borderRadius: 999, letterSpacing: "0.08em" }}>
          ⚡ PREVENTA
        </span>
        <EMeta size={18} color="rgba(255,255,255,0.7)">RECITAL</EMeta>
      </div>
      <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: "-0.04em", marginTop: 16, lineHeight: 0.96 }}>
        Coldplay
      </div>
      <div style={{ fontSize: 28, color: "rgba(255,255,255,0.85)", marginTop: 14, lineHeight: 1.35 }}>
        Music of the Spheres
      </div>
      <div style={{ display: "flex", gap: 22, marginTop: 18, flexWrap: "wrap" }}>
        <span style={{ fontSize: 24, display: "inline-flex", alignItems: "center", gap: 8 }}>📅 14 jun 2026</span>
        <span style={{ fontSize: 24, display: "inline-flex", alignItems: "center", gap: 8 }}>📍 River Plate, Buenos Aires</span>
      </div>
    </div>

    {/* eventify sticker */}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 320, textAlign: "center", zIndex: 5 }}>
      <EventifySticker rotate={-4} scale={1.15} />
    </div>

    {/* IG reply bar */}
    <div
      style={{
        position: "absolute",
        left: 28,
        right: 28,
        bottom: 60,
        display: "flex",
        alignItems: "center",
        gap: 18,
        zIndex: 6,
      }}
    >
      <div
        style={{
          flex: 1,
          border: "2px solid rgba(255,255,255,0.5)",
          borderRadius: 999,
          padding: "20px 30px",
          color: "rgba(255,255,255,0.8)",
          fontSize: 24,
        }}
      >
        Enviar mensaje
      </div>
      <span style={{ color: "#fff", fontSize: 40 }}>♡</span>
      <span style={{ color: "#fff", fontSize: 40 }}>↗</span>
    </div>
  </div>
);

// ============================================================
// 02 — PROGRAMA DE REFERIDOS · pantalla in-app
// "Invitá a tus amigos" · contador · "Compartir invitación"
// ============================================================
const ReferralScreen = () => {
  const friends = [
    { initial: "M", bg: "#6C2BD9", name: "Martín", joined: true },
    { initial: "C", bg: "#3AB6FF", name: "Caro", joined: true },
    { initial: "J", bg: "#FFB020", name: "Juli", joined: true },
    { initial: "+", bg: E.card, name: "Invitar", joined: false },
  ];
  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        background: E.ink,
        color: E.white,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ambient glows */}
      <div style={{ position: "absolute", width: 760, height: 760, borderRadius: "50%", background: E.pink, opacity: 0.22, filter: "blur(170px)", top: -240, right: -180 }} />
      <div style={{ position: "absolute", width: 760, height: 760, borderRadius: "50%", background: E.cyan, opacity: 0.1, filter: "blur(180px)", bottom: -260, left: -220 }} />

      <StatusBar />

      {/* app top bar */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px 0", zIndex: 2 }}>
        <span style={{ fontSize: 40, color: E.white }}>‹</span>
        <ELogo size={30} />
        <span style={{ fontSize: 30, color: E.mute }}>⋯</span>
      </div>

      {/* hero */}
      <div style={{ position: "relative", padding: "70px 64px 0", zIndex: 2 }}>
        <EMeta size={22} color={E.pink}>// PROGRAMA DE REFERIDOS</EMeta>
        <div style={{ fontSize: 110, fontWeight: 900, letterSpacing: "-0.045em", lineHeight: 0.92, marginTop: 22 }}>
          Invitá a
          <br />
          <span style={{ color: E.pink }}>tus amigos.</span>
        </div>
        <div style={{ fontSize: 34, fontWeight: 500, color: E.white, opacity: 0.82, marginTop: 28, lineHeight: 1.35, maxWidth: 820 }}>
          Por cada amigo que se registre participás en sorteos de entradas y experiencias exclusivas.
        </div>
      </div>

      {/* counter card */}
      <div
        style={{
          position: "relative",
          margin: "56px 64px 0",
          background: E.card,
          border: `1px solid ${E.line}`,
          borderRadius: 32,
          padding: "44px 48px",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <EMeta size={18} color={E.mute}>AMIGOS INVITADOS</EMeta>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 8 }}>
              <span style={{ fontSize: 96, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 1 }}>3</span>
              <span style={{ fontSize: 40, fontWeight: 700, color: E.mute }}>/ 5</span>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <EMeta size={18} color={E.cyan}>PRÓXIMA RECOMPENSA</EMeta>
            <div style={{ fontSize: 30, fontWeight: 800, marginTop: 8, color: E.cyan }}>🎟 2 entradas</div>
            <div style={{ fontSize: 22, color: E.mute, marginTop: 4 }}>a 2 amigos más</div>
          </div>
        </div>

        {/* progress bar */}
        <div style={{ height: 18, borderRadius: 999, background: "#0c0f14", marginTop: 30, overflow: "hidden", border: `1px solid ${E.line}` }}>
          <div style={{ width: "60%", height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${E.pink}, #ffb020)` }} />
        </div>

        {/* avatars row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 34 }}>
          {friends.map((f, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div style={{ position: "relative" }}>
                <Avatar
                  initial={f.initial}
                  size={88}
                  bg={f.bg}
                  color={f.joined ? "#fff" : E.mute}
                />
                {!f.joined ? (
                  <span style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `2px dashed ${E.line}` }} />
                ) : (
                  <span style={{ position: "absolute", bottom: -2, right: -2, width: 30, height: 30, borderRadius: "50%", background: E.cyan, color: E.ink, display: "grid", placeItems: "center", fontWeight: 900, fontSize: 18, border: `3px solid ${E.card}` }}>✓</span>
                )}
              </div>
              <span style={{ fontSize: 20, color: f.joined ? E.white : E.mute, fontWeight: 500 }}>{f.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* referral code */}
      <div
        style={{
          position: "relative",
          margin: "26px 64px 0",
          border: `1.5px dashed ${E.line}`,
          borderRadius: 20,
          padding: "26px 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 2,
        }}
      >
        <div>
          <EMeta size={16} color={E.mute}>TU CÓDIGO</EMeta>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 40, fontWeight: 700, letterSpacing: "0.12em", marginTop: 6 }}>SOFI-2026</div>
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, color: E.pink, display: "inline-flex", alignItems: "center", gap: 10 }}>⧉ Copiar</div>
      </div>

      {/* footer CTA + share row */}
      <div style={{ position: "relative", marginTop: "auto", padding: "30px 64px 64px", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 28 }}>
          {[["WhatsApp", "🟢"], ["Instagram", "📸"], ["Mensajes", "💬"], ["Copiar link", "🔗"]].map(([l, ic]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ width: 76, height: 76, borderRadius: "50%", background: E.card, border: `1px solid ${E.line}`, display: "grid", placeItems: "center", fontSize: 34 }}>{ic}</div>
              <span style={{ fontSize: 18, color: E.mute }}>{l}</span>
            </div>
          ))}
        </div>
        <div
          style={{
            background: E.pink,
            color: "#fff",
            textAlign: "center",
            padding: "30px",
            borderRadius: 999,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            boxShadow: `0 20px 50px ${E.pink}55`,
          }}
        >
          Compartir invitación →
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 03 — COLLAGE UGC · "Descubierto con Eventify"
// Posts de la comunidad con reseña + tag
// ============================================================
const UGCPost = ({ img, initial, bg, name, handle, stars = 5, review, tall = false }) => (
  <div
    style={{
      breakInside: "avoid",
      background: E.card,
      border: `1px solid ${E.line}`,
      borderRadius: 24,
      overflow: "hidden",
      marginBottom: 22,
    }}
  >
    <div style={{ position: "relative", width: "100%", aspectRatio: tall ? "3 / 4" : "1 / 1", background: "#222", overflow: "hidden" }}>
      <EPic src={img} style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      {/* tag */}
      <div
        style={{
          position: "absolute",
          left: 14,
          bottom: 14,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(255,255,255,0.95)",
          color: E.ink,
          padding: "8px 14px",
          borderRadius: 999,
          fontSize: 17,
          fontWeight: 700,
        }}
      >
        <span style={{ width: 12, height: 12, borderRadius: "50%", background: E.pink }} />
        Descubierto con Eventify
      </div>
    </div>
    <div style={{ padding: "20px 22px 22px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar initial={initial} size={52} bg={bg} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: E.white }}>{name}</div>
          <div style={{ fontSize: 17, color: E.mute }}>{handle}</div>
        </div>
        <div style={{ color: "#FFB020", fontSize: 20, letterSpacing: "2px" }}>{"★".repeat(stars)}</div>
      </div>
      <div style={{ fontSize: 23, color: E.white, opacity: 0.9, marginTop: 16, lineHeight: 1.4 }}>{review}</div>
    </div>
  </div>
);

const UGCCollage = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: E.ink,
      color: E.white,
      fontFamily: "'Inter', sans-serif",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }}
  >
    {/* header */}
    <div style={{ padding: "70px 60px 0" }}>
      <EMeta size={22} color={E.pink}>// CONTENIDO DE LA COMUNIDAD</EMeta>
      <div style={{ fontSize: 104, fontWeight: 900, letterSpacing: "-0.045em", lineHeight: 0.92, marginTop: 20 }}>
        Lo viven.
        <br />
        <span style={{ color: E.pink }}>Lo comparten.</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 500, color: E.mute, marginTop: 20, letterSpacing: "-0.01em" }}>
        Cada plan descubierto en la app vuelve a las redes.
      </div>
    </div>

    {/* masonry */}
    <div style={{ padding: "48px 60px 60px", columnCount: 2, columnGap: 22, flex: 1 }}>
      <UGCPost
        img="uploads/lollapalooza.jpeg"
        initial="V" bg="#6C2BD9" name="Valen R." handle="@valenrios"
        review="Encontré el line-up completo y saqué entradas en 2 minutos. Mejor finde del año 🔥"
        tall
      />
      <UGCPost
        img="uploads/feriavino.jpeg"
        initial="N" bg="#9C4221" name="Nacho" handle="@nachofdz"
        review="Ni sabía que existía esta feria. La app me la sugirió y fue un planazo 🍷"
      />
      <UGCPost
        img="uploads/bresh.jpeg"
        initial="F" bg="#FF1F6D" name="Flor" handle="@florbenitez"
        review="Me avisó de la preventa justo a tiempo. Nunca más me quedo afuera."
      />
      <UGCPost
        img="uploads/jazz.webp"
        initial="T" bg="#3AB6FF" name="Tomás" handle="@tomasluna"
        review="Festival gratis un domingo a la tarde. Gracias Eventify ✨"
        tall
      />
      <UGCPost
        img="uploads/coldplay.webp"
        initial="C" bg="#E11D48" name="Cami" handle="@camiok"
        review="La mejor noche. Todo arrancó con una notificación 💚"
      />
    </div>

    {/* footer strip */}
    <div style={{ padding: "0 60px 64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <ELogo size={30} />
        <span style={{ fontSize: 24, color: E.mute }}>#DescubiertoConEventify</span>
      </div>
      <div style={{ fontSize: 24, color: E.mute }}>+ 9.400 posts este mes</div>
    </div>
  </div>
);

// expose
Object.assign(window, {
  E, ELogo, EPic, EMeta, Avatar, StatusBar, EventifySticker,
  UserShareStory, ReferralScreen, UGCCollage,
});
