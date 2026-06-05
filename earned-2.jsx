/* global React */

// ============================================================
// EVENTIFY — MEDIOS GANADOS · infografía + influencer + whatsapp (4-6)
// Tokens idénticos al resto del sistema (self-contained)
// ============================================================
const G = {
  ink: "#0D1117",
  card: "#14181F",
  line: "#1F2530",
  white: "#F5F5F7",
  mute: "#8A8F99",
  pink: "#FF4D6F",
  cyan: "#67E8F9",
  wa: "#0B141A",
  waBubbleIn: "#202C33",
  waBubbleOut: "#005C4B",
  waAccent: "#25D366",
};

const GLogo = ({ size = 28, color = G.white }) => (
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
    <span style={{ width: size * 0.28, height: size * 0.28, borderRadius: "50%", background: G.pink, display: "inline-block" }} />
    eventify
  </span>
);

const GPic = ({ src, style = {} }) => (
  <img src={src} crossOrigin="anonymous" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", ...style }} />
);

const GMeta = ({ children, color = G.mute, size = 20 }) => (
  <div style={{ fontFamily: "'JetBrains Mono', monospace", color, fontSize: size, letterSpacing: "0.1em", textTransform: "uppercase" }}>
    {children}
  </div>
);

const GAvatar = ({ initial, size = 64, bg = G.pink, color = "#fff", ring = false }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", flexShrink: 0, padding: ring ? 3 : 0, background: ring ? `linear-gradient(45deg, ${G.pink}, #ffb020, ${G.pink})` : "transparent" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: bg, color, display: "grid", placeItems: "center", fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: size * 0.42, letterSpacing: "-0.02em", boxSizing: "border-box" }}>
      {initial}
    </div>
  </div>
);

// ============================================================
// 04 — INFOGRAFÍA · El ciclo de medios ganados (16:9 · PowerPoint)
// ============================================================
const EarnedCycleInfographic = () => {
  const steps = [
    { n: "01", icon: "🔍", title: "Descubre", body: "Un usuario encuentra su próximo plan en Eventify.", color: G.pink },
    { n: "02", icon: "📲", title: "Comparte", body: "Lo manda por WhatsApp e Instagram con un toque.", color: "#FFB020" },
    { n: "03", icon: "👥", title: "Refiere", body: "Sus amigos se registran con el código y suman premios.", color: G.cyan },
    { n: "04", icon: "⭐", title: "Reseña", body: "Asiste, sube fotos y deja una reseña positiva.", color: "#6C2BD9" },
    { n: "05", icon: "📣", title: "Amplifica", body: "Influencers y creadores mencionan a la marca.", color: G.pink },
  ];
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.ink,
        color: G.white,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ambient glow */}
      <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", background: G.pink, opacity: 0.1, filter: "blur(200px)", top: -360, left: "38%" }} />

      {/* header */}
      <div style={{ position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "70px 90px 0" }}>
        <div>
          <GMeta size={22} color={G.pink}>// MEDIOS GANADOS · EVENTIFY</GMeta>
          <div style={{ fontSize: 92, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 0.95, marginTop: 18 }}>
            El ciclo de <span style={{ color: G.pink }}>medios ganados.</span>
          </div>
        </div>
        <div style={{ maxWidth: 520, textAlign: "right", fontSize: 26, color: G.mute, fontWeight: 500, lineHeight: 1.4, paddingBottom: 12 }}>
          Crecimiento orgánico impulsado por la comunidad: cada usuario alimenta al siguiente.
        </div>
      </div>

      {/* flow */}
      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 0, padding: "0 80px" }}>
        {steps.map((s, i) => (
          <React.Fragment key={s.n}>
            <div
              style={{
                width: 286,
                background: G.card,
                border: `1px solid ${G.line}`,
                borderRadius: 28,
                padding: "38px 30px 34px",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                minHeight: 380,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 24,
                  background: `${s.color}22`,
                  border: `1px solid ${s.color}55`,
                  display: "grid",
                  placeItems: "center",
                  fontSize: 46,
                }}
              >
                {s.icon}
              </div>
              <GMeta size={18} color={s.color}>{`PASO ${s.n}`}</GMeta>
              <div style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.025em", marginTop: 8 }}>{s.title}</div>
              <div style={{ fontSize: 23, color: G.mute, marginTop: 14, lineHeight: 1.4 }}>{s.body}</div>
            </div>
            {i < steps.length - 1 ? (
              <div style={{ width: 64, display: "flex", alignItems: "center", justifyContent: "center", color: G.pink, fontSize: 44, fontWeight: 700, flexShrink: 0 }}>
                →
              </div>
            ) : null}
          </React.Fragment>
        ))}
      </div>

      {/* loop-back indicator */}
      <div style={{ position: "relative", textAlign: "center", marginTop: -8 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            background: `${G.pink}1A`,
            border: `1px solid ${G.pink}55`,
            color: G.pink,
            padding: "14px 30px",
            borderRadius: 999,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.06em",
          }}
        >
          ↻ Cada reseña y mención atrae nuevos usuarios — el ciclo se repite
        </span>
      </div>

      {/* footer */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "40px 90px 56px" }}>
        <GLogo size={34} />
        <div style={{ display: "flex", gap: 64 }}>
          {[["0$", "costo por impacto"], ["x3", "alcance vs. pago"], ["+9.400", "posts / mes"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "left" }}>
              <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.03em", color: G.cyan }}>{n}</div>
              <GMeta size={16}>{l}</GMeta>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 05 — MENCIÓN ORGÁNICA DE INFLUENCER · post de IG (feed)
// ============================================================
const InfluencerMention = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: "#000",
      color: "#fff",
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
    }}
  >
    {/* status */}
    <div style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 56px 0", color: "#fff", fontWeight: 700, fontSize: 26 }}>
      <span>9:41</span>
      <span style={{ display: "flex", gap: 14, fontSize: 24 }}><span>●●●●</span><span>📶</span><span>🔋</span></span>
    </div>

    {/* IG top bar */}
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px 22px" }}>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 40, fontWeight: 800, letterSpacing: "-0.02em" }}>Instagram</span>
      <span style={{ display: "flex", gap: 28, fontSize: 32 }}><span>♡</span><span>✈</span></span>
    </div>

    {/* post header */}
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "8px 28px 18px" }}>
      <GAvatar initial="M" size={84} bg="#6C2BD9" ring />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 28, fontWeight: 700 }}>
          martu.planes <span style={{ color: G.cyan, fontSize: 22 }}>✓</span>
        </div>
        <div style={{ fontSize: 20, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>Creadora · Música & salidas · Buenos Aires</div>
      </div>
      <span style={{ fontSize: 34 }}>⋯</span>
    </div>

    {/* photo */}
    <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 5", background: "#222", overflow: "hidden" }}>
      <GPic src="uploads/lollapalooza.jpeg" style={{ position: "absolute", inset: 0 }} />
      {/* tagged-account chip (the organic mention) */}
      <div style={{ position: "absolute", left: 24, bottom: 24, display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", color: "#fff", padding: "12px 18px", borderRadius: 999, fontSize: 22, fontWeight: 600 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: G.pink }} />
        @eventify
      </div>
    </div>

    {/* actions */}
    <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 28px 8px", fontSize: 40 }}>
      <div style={{ display: "flex", gap: 26 }}><span>♡</span><span>💬</span><span>✈</span></div>
      <span>⊟</span>
    </div>

    {/* likes + caption */}
    <div style={{ padding: "0 28px" }}>
      <div style={{ fontSize: 24, fontWeight: 700 }}>14.732 Me gusta</div>
      <div style={{ fontSize: 25, marginTop: 14, lineHeight: 1.45 }}>
        <span style={{ fontWeight: 700 }}>martu.planes</span> Si me siguen ya saben: <span style={{ color: G.pink, fontWeight: 600 }}>vivo arriba de</span> <span style={{ color: "#7aa6ff" }}>@eventify</span> 😂 me avisa de TODAS las preventas antes que nadie. Este finde lo armé entero desde la app 👀🎶
        <br />
        <span style={{ color: "#7aa6ff" }}>#DescubiertoConEventify #recitales #findeBA</span>
      </div>
      <div style={{ fontSize: 21, color: "rgba(255,255,255,0.6)", marginTop: 16 }}>Ver los 312 comentarios</div>
      <div style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", marginTop: 10, letterSpacing: "0.04em" }}>HACE 5 HORAS</div>
    </div>

    {/* organic-reach callout (educational, brand strip) */}
    <div
      style={{
        marginTop: "auto",
        background: G.ink,
        borderTop: `3px solid ${G.pink}`,
        padding: "26px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <span style={{ fontSize: 20, color: G.mute, letterSpacing: "0.08em" }}>// MENCIÓN ORGÁNICA · 0$ INVERTIDOS</span>
      <span style={{ display: "flex", alignItems: "center", gap: 10, color: G.pink, fontSize: 19, fontWeight: 700 }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: G.pink }} />
        ALCANCE ESTIMADO 86K
      </span>
    </div>
  </div>
);

// ============================================================
// 06 — COMPARTIR POR WHATSAPP · recomendación entre usuarios
// ============================================================
const WhatsAppShare = () => (
  <div style={{ width: 1080, height: 1920, background: G.wa, position: "relative", overflow: "hidden", fontFamily: "'Inter', sans-serif", display: "flex", flexDirection: "column" }}>
    {/* subtle wa wallpaper tint */}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 20%, rgba(37,211,102,0.05), transparent 60%)" }} />

    {/* status */}
    <div style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 56px 0", color: "#fff", fontWeight: 700, fontSize: 26, position: "relative", zIndex: 2 }}>
      <span>9:41</span>
      <span style={{ display: "flex", gap: 14, fontSize: 24 }}><span>●●●●</span><span>📶</span><span>🔋</span></span>
    </div>

    {/* chat header */}
    <div style={{ position: "relative", zIndex: 2, background: G.waBubbleIn, padding: "14px 24px 18px", display: "flex", alignItems: "center", gap: 16, color: "#fff" }}>
      <span style={{ fontSize: 32 }}>←</span>
      <GAvatar initial="L" size={72} bg="#3AB6FF" />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, fontWeight: 700 }}>Lucas 🎸</div>
        <div style={{ fontSize: 18, color: "#8696a0", marginTop: 2 }}>en línea</div>
      </div>
      <span style={{ fontSize: 28 }}>📹</span>
      <span style={{ fontSize: 28 }}>📞</span>
    </div>

    {/* messages */}
    <div style={{ position: "relative", zIndex: 2, flex: 1, padding: "30px 28px", display: "flex", flexDirection: "column", gap: 18, overflow: "hidden" }}>
      {/* day divider */}
      <div style={{ alignSelf: "center", background: G.waBubbleIn, color: "#8696a0", fontSize: 18, padding: "8px 18px", borderRadius: 10, letterSpacing: "0.04em" }}>HOY</div>

      {/* incoming */}
      <div style={{ alignSelf: "flex-start", maxWidth: "78%", background: G.waBubbleIn, color: "#e9edef", borderRadius: 16, borderTopLeftRadius: 4, padding: "16px 20px", fontSize: 26, lineHeight: 1.35 }}>
        che mirá esto, ¿vamos? 👇
        <div style={{ fontSize: 15, color: "#8696a0", textAlign: "right", marginTop: 6 }}>22:14</div>
      </div>

      {/* outgoing rich link preview (the shared event from Eventify) */}
      <div style={{ alignSelf: "flex-start", maxWidth: "82%", background: G.waBubbleIn, borderRadius: 16, borderTopLeftRadius: 4, overflow: "hidden" }}>
        <div style={{ padding: 8 }}>
          <div style={{ borderRadius: 12, overflow: "hidden", background: "#0b0b0b" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "1.91 / 1", overflow: "hidden" }}>
              <GPic src="uploads/coldplay-tour.png" style={{ position: "absolute", inset: 0 }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.8) 100%)" }} />
              <div style={{ position: "absolute", left: 16, top: 14 }}>
                <span style={{ background: G.pink, color: "#fff", fontSize: 16, fontWeight: 800, padding: "6px 12px", borderRadius: 999, letterSpacing: "0.06em" }}>⚡ PREVENTA</span>
              </div>
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 16, color: "#fff" }}>
                <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1 }}>Coldplay</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: "#dfe7ea", marginTop: 8, letterSpacing: "0.06em" }}>14 JUN · RIVER PLATE</div>
              </div>
            </div>
            <div style={{ background: "#0e171c", padding: "16px 18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: G.pink }} />
                <span style={{ fontSize: 18, color: "#8696a0", letterSpacing: "0.04em" }}>EVENTIFY.APP</span>
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#e9edef", marginTop: 8, lineHeight: 1.25 }}>
                Coldplay — Music of the Spheres · Buenos Aires
              </div>
              <div style={{ fontSize: 20, color: "#8696a0", marginTop: 6 }}>Mirá fechas, precios y sacá tu entrada</div>
            </div>
          </div>
        </div>
        <div style={{ padding: "4px 18px 14px", fontSize: 24, color: "#e9edef" }}>
          lo encontré en Eventify 🔥 hay preventa
          <div style={{ fontSize: 15, color: "#8696a0", textAlign: "right", marginTop: 6 }}>22:15</div>
        </div>
      </div>

      {/* incoming reply */}
      <div style={{ alignSelf: "flex-end", maxWidth: "78%", background: G.waBubbleOut, color: "#e9edef", borderRadius: 16, borderTopRightRadius: 4, padding: "16px 20px", fontSize: 26, lineHeight: 1.35 }}>
        SIII 🙌 bajo la app ya y sacamos
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, fontSize: 15, color: "#8aa9a0", marginTop: 6 }}>
          22:16 <span style={{ color: G.cyan }}>✓✓</span>
        </div>
      </div>

      {/* incoming reply 2 */}
      <div style={{ alignSelf: "flex-end", maxWidth: "70%", background: G.waBubbleOut, color: "#e9edef", borderRadius: 16, borderTopRightRadius: 4, padding: "16px 20px", fontSize: 26, lineHeight: 1.35 }}>
        pasame tu código de referido 😎
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, fontSize: 15, color: "#8aa9a0", marginTop: 6 }}>
          22:16 <span style={{ color: G.cyan }}>✓✓</span>
        </div>
      </div>
    </div>

    {/* input bar */}
    <div style={{ position: "relative", zIndex: 2, padding: "16px 22px 30px", display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ flex: 1, background: G.waBubbleIn, borderRadius: 999, padding: "20px 26px", color: "#8696a0", fontSize: 24, display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 26 }}>😊</span>
        Mensaje
        <span style={{ marginLeft: "auto", display: "flex", gap: 20, fontSize: 26 }}><span>📎</span><span>📷</span></span>
      </div>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: G.waAccent, color: "#fff", display: "grid", placeItems: "center", fontSize: 30 }}>🎤</div>
    </div>
  </div>
);

// expose
Object.assign(window, { EarnedCycleInfographic, InfluencerMention, WhatsAppShare });
