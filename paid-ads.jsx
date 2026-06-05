/* global React */

// ============================================================
// EVENTIFY — Google Ads + Meta Ads
// ============================================================
const A = {
  ink: "#0D1117",
  card: "#14181F",
  line: "#1F2530",
  white: "#F5F5F7",
  mute: "#8A8F99",
  pink: "#FF4D6F",
  cyan: "#67E8F9",
};

// ============================================================
// 13 — GOOGLE SEARCH AD · Mobile SERP for "que hacer este finde"
// ============================================================
const GoogleSearchAd = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: "#fff",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      position: "relative",
      overflow: "hidden",
      color: "#202124",
    }}
  >
    {/* mobile status bar */}
    <div
      style={{
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 56px 0",
        fontWeight: 700,
        fontSize: 26,
        color: "#000",
        background: "#f3f4f6",
      }}
    >
      <span>9:41</span>
      <span style={{ display: "flex", gap: 14, fontSize: 24 }}>
        <span>📶</span>
        <span>🔋</span>
      </span>
    </div>

    {/* chrome address bar */}
    <div
      style={{
        background: "#f3f4f6",
        padding: "16px 32px 24px",
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div
        style={{
          flex: 1,
          background: "#fff",
          border: "1px solid #d8dadc",
          borderRadius: 999,
          padding: "16px 26px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 22,
        }}
      >
        <span style={{ color: "#5f6368", fontSize: 20 }}>🔒</span>
        <span style={{ color: "#3c4043" }}>google.com/search</span>
      </div>
      <span style={{ fontSize: 28, color: "#3c4043" }}>⋮</span>
    </div>

    {/* Google logo + search input */}
    <div style={{ padding: "32px 32px 24px" }}>
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 64,
          fontWeight: 500,
          letterSpacing: "-0.04em",
          display: "flex",
          alignItems: "baseline",
          gap: 2,
        }}
      >
        <span style={{ color: "#4285F4" }}>G</span>
        <span style={{ color: "#EA4335" }}>o</span>
        <span style={{ color: "#FBBC05" }}>o</span>
        <span style={{ color: "#4285F4" }}>g</span>
        <span style={{ color: "#34A853" }}>l</span>
        <span style={{ color: "#EA4335" }}>e</span>
      </div>

      <div
        style={{
          marginTop: 22,
          background: "#fff",
          border: "1px solid #dadce0",
          borderRadius: 28,
          padding: "20px 26px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontSize: 26,
          color: "#202124",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <span style={{ fontSize: 24, color: "#5f6368" }}>🔍</span>
        <span style={{ flex: 1 }}>que hacer este finde en buenos aires</span>
        <span style={{ fontSize: 24, color: "#5f6368" }}>🎤</span>
        <span style={{ fontSize: 22, color: "#5f6368" }}>✕</span>
      </div>
    </div>

    {/* search tools row */}
    <div
      style={{
        padding: "12px 32px",
        display: "flex",
        gap: 14,
        borderBottom: "1px solid #ebebeb",
        overflow: "hidden",
      }}
    >
      {["Todo", "Imágenes", "Maps", "Noticias", "Shopping"].map((t, i) => (
        <div
          key={t}
          style={{
            padding: "10px 18px",
            borderRadius: 999,
            background: i === 0 ? "#e8f0fe" : "transparent",
            color: i === 0 ? "#1967d2" : "#5f6368",
            fontWeight: i === 0 ? 600 : 400,
            fontSize: 22,
            border: i === 0 ? "none" : "1px solid #dadce0",
          }}
        >
          {t}
        </div>
      ))}
    </div>

    {/* About results */}
    <div style={{ padding: "16px 32px 0", fontSize: 16, color: "#70757a" }}>
      Aproximadamente 2.840.000 resultados (0,42 segundos) · Buenos Aires, ARG
    </div>

    {/* SPONSORED EVENTIFY RESULT */}
    <div
      style={{
        margin: "20px 32px",
        padding: "20px 24px",
        background: "#fff",
        borderRadius: 18,
        border: "1px solid #ebebeb",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* sponsored label */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: "#202124" }}>Anuncio</span>
        <span style={{ fontSize: 14, color: "#5f6368" }}>·</span>
        <span style={{ fontSize: 18, color: "#5f6368" }}>eventify.app/finde</span>
        <span style={{ fontSize: 16, color: "#5f6368", marginLeft: "auto" }}>⋮</span>
      </div>

      {/* favicon + brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: A.pink,
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontWeight: 900,
            fontSize: 18,
          }}
        >
          e
        </div>
        <span style={{ fontSize: 18, color: "#5f6368", fontWeight: 500 }}>Eventify</span>
      </div>

      {/* headline */}
      <div
        style={{
          fontSize: 30,
          color: "#1a0dab",
          fontWeight: 500,
          lineHeight: 1.25,
          letterSpacing: "-0.01em",
        }}
      >
        Eventify — Todo lo que pasa este fin de semana en BA
      </div>

      {/* description */}
      <div style={{ fontSize: 22, color: "#4d5156", lineHeight: 1.4, marginTop: 10 }}>
        Recitales, fiestas, gastro y planes cerca tuyo. Recibí alertas
        cuando se abre una preventa para que no te quedes afuera.{" "}
        <span style={{ color: "#202124", fontWeight: 600 }}>Descarga gratis.</span>
      </div>

      {/* sitelinks grid */}
      <div
        style={{
          marginTop: 18,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >
        {[
          ["Eventos este finde", "Recital, fiestas, teatro…"],
          ["Recitales en BA", "Coldplay, Tini, Duki, Lali"],
          ["Planes gratis", "Ferias, muestras y galerías"],
          ["Descargar app", "iOS · Android · gratis"],
        ].map(([t, d]) => (
          <div key={t}>
            <div style={{ color: "#1a0dab", fontSize: 22, fontWeight: 500 }}>{t}</div>
            <div style={{ color: "#70757a", fontSize: 17, marginTop: 2 }}>{d}</div>
          </div>
        ))}
      </div>

      {/* extension: rating + reviews */}
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 12, fontSize: 18, color: "#70757a" }}>
        <span style={{ color: "#FAAB00", fontSize: 18 }}>★★★★★</span>
        <span style={{ color: "#202124", fontWeight: 600 }}>4,8</span>
        <span>·</span>
        <span>+12.000 reseñas</span>
        <span>·</span>
        <span>App del año 2025</span>
      </div>
    </div>

    {/* Organic results below (faded so the sponsored stands out) */}
    <div style={{ padding: "8px 32px 0", opacity: 0.92 }}>
      <div style={{ padding: "18px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#0066cc", display: "grid", placeItems: "center", color: "#fff", fontSize: 16, fontWeight: 700 }}>L</div>
          <span style={{ fontSize: 16, color: "#5f6368" }}>lanacion.com.ar › espectaculos</span>
        </div>
        <div style={{ fontSize: 26, color: "#1a0dab", fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.3 }}>
          Agenda del fin de semana en Buenos Aires
        </div>
        <div style={{ fontSize: 20, color: "#4d5156", marginTop: 8, lineHeight: 1.4 }}>
          Una selección de planes para vivir el fin de semana en la ciudad: música, teatro, gastronomía...
        </div>
      </div>

      <div style={{ padding: "18px 0", borderTop: "1px solid #f0f0f0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#FA9819", display: "grid", placeItems: "center", color: "#fff", fontSize: 16, fontWeight: 700 }}>T</div>
          <span style={{ fontSize: 16, color: "#5f6368" }}>timeoutbuenosaires.com</span>
        </div>
        <div style={{ fontSize: 26, color: "#1a0dab", fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.3 }}>
          50 cosas para hacer este fin de semana en BA
        </div>
        <div style={{ fontSize: 20, color: "#4d5156", marginTop: 8, lineHeight: 1.4 }}>
          Recitales, festivales y planes imperdibles del finde…
        </div>
      </div>
    </div>

    {/* keyword bid metadata strip at the bottom (educational) */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        background: A.ink,
        color: A.white,
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: `3px solid ${A.pink}`,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <div style={{ fontSize: 18, color: A.mute, letterSpacing: "0.08em" }}>
        // KEYWORDS · CPC $42 · CTR 6.4% · Conv 2.1%
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, color: A.pink, fontSize: 16, fontWeight: 700 }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: A.pink, display: "inline-block" }} />
        CAMPAÑA ACTIVA
      </div>
    </div>
  </div>
);

// ============================================================
// Helpers for Meta ads chrome
// ============================================================
const IGAvatar = ({ size = 56 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      padding: 3,
      background: `linear-gradient(45deg, ${A.pink}, #ffb020, ${A.pink})`,
      flexShrink: 0,
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: "50%", padding: 3, background: "#000" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: A.pink,
          color: "#fff",
          display: "grid",
          placeItems: "center",
          fontWeight: 900,
          fontSize: size * 0.5,
          letterSpacing: "-0.04em",
        }}
      >
        e
      </div>
    </div>
  </div>
);

// ============================================================
// 14 — META AD · BRANDING ("Nunca más te enteres tarde")
// IG Story format 1080x1920 with progress bars + sponsored chrome
// ============================================================
const MetaBrandingStory = () => (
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
    {/* base photo (blurred concert) — keep dark for legibility */}
    <img
      src="uploads/coldplay.webp"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "brightness(0.4) saturate(1.3) blur(2px)",
      }}
    />
    {/* dark gradient */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.15) 35%, rgba(0,0,0,.85) 100%)",
      }}
    />

    {/* IG story progress bars */}
    <div style={{ position: "absolute", top: 22, left: 22, right: 22, display: "flex", gap: 8, zIndex: 5 }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ flex: 1, height: 6, borderRadius: 4, background: "rgba(255,255,255,0.3)", overflow: "hidden" }}>
          {i === 1 ? <div style={{ width: "62%", height: "100%", background: "#fff" }} /> : null}
        </div>
      ))}
    </div>

    {/* Story header — sponsor */}
    <div
      style={{
        position: "absolute",
        top: 44,
        left: 22,
        right: 22,
        display: "flex",
        alignItems: "center",
        gap: 14,
        zIndex: 5,
        padding: "10px 0",
      }}
    >
      <IGAvatar size={64} />
      <div style={{ flex: 1, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22, fontWeight: 700 }}>eventify</span>
          <span style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.5)", padding: "2px 8px", borderRadius: 4 }}>
            Publicidad
          </span>
        </div>
        <div style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", marginTop: 2 }}>
          Sugerido para vos
        </div>
      </div>
      <div style={{ color: "#fff", fontSize: 26 }}>⋯</div>
      <div style={{ color: "#fff", fontSize: 26 }}>✕</div>
    </div>

    {/* CONTENT — campaign hook */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "30%",
        textAlign: "center",
        color: "#fff",
        padding: "0 60px",
      }}
    >
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 26,
          color: A.pink,
          letterSpacing: "0.18em",
          marginBottom: 24,
        }}
      >
        // PREVENTA YA TERMINÓ
      </div>
      <div
        style={{
          fontSize: 200,
          fontWeight: 900,
          letterSpacing: "-0.055em",
          lineHeight: 0.88,
          textTransform: "uppercase",
        }}
      >
        Llegaste
        <br />
        <span
          style={{
            color: A.pink,
            background: "transparent",
          }}
        >
          tarde
        </span>
      </div>
      <div
        style={{
          marginTop: 32,
          fontSize: 50,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          textTransform: "lowercase",
        }}
      >
        otra vez.
      </div>
    </div>

    {/* bottom CTA — story style "Saber más" arrow */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 100,
        textAlign: "center",
        color: "#fff",
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 18 }}>
        Nunca más te enteres tarde
      </div>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          background: "rgba(255,255,255,0.95)",
          color: "#000",
          padding: "18px 38px",
          borderRadius: 999,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        Instalar Eventify
        <span style={{ fontSize: 24 }}>↑</span>
      </div>
    </div>

    {/* swipe-up indicator */}
    <div style={{ position: "absolute", bottom: 36, left: 0, right: 0, textAlign: "center", color: "rgba(255,255,255,0.7)", fontSize: 18 }}>
      Deslizá hacia arriba ↑
    </div>
  </div>
);

// ============================================================
// 15 — META AD · RECONOCIMIENTO (Carousel feed)
// "Todo lo que te gusta, en un solo lugar" — 4:5 Feed format
// ============================================================
const MetaCarouselReconocimiento = () => (
  <div
    style={{
      width: 1080,
      height: 1350,
      background: "#000",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', sans-serif",
      color: "#fff",
    }}
  >
    {/* IG feed header */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "20px 24px",
        gap: 14,
      }}
    >
      <IGAvatar size={64} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 24, fontWeight: 700 }}>
          eventify <span style={{ fontSize: 18, color: A.cyan }}>✓</span>
        </div>
        <div style={{ fontSize: 18, color: "rgba(255,255,255,0.65)", marginTop: 2 }}>
          Publicidad
        </div>
      </div>
      <div style={{ fontSize: 28 }}>⋯</div>
    </div>

    {/* CAROUSEL IMAGE AREA (showing slide 2/5) */}
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "1 / 1",
        background: "linear-gradient(135deg, #6C2BD9 0%, #1a0935 100%)",
        overflow: "hidden",
        padding: 60,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* glow */}
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: A.pink,
          filter: "blur(120px)",
          opacity: 0.4,
          top: -200,
          right: -200,
        }}
      />

      {/* slide indicator */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 24,
          background: "rgba(0,0,0,0.5)",
          color: "#fff",
          padding: "6px 14px",
          borderRadius: 999,
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        2/5
      </div>

      {/* Step label */}
      <div style={{ position: "relative", color: "#fff" }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            color: A.cyan,
            letterSpacing: "0.15em",
            marginBottom: 14,
          }}
        >
          // PASO 2 DE 5
        </div>
        <div
          style={{
            fontSize: 90,
            fontWeight: 900,
            letterSpacing: "-0.045em",
            lineHeight: 0.9,
          }}
        >
          Elegí tus
          <br />
          <span style={{ color: A.pink }}>artistas.</span>
        </div>
      </div>

      {/* mini grid of 6 artist tiles (preview of the personalization) */}
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { src: "uploads/duki.jpg", on: true },
          { src: "uploads/tini-stoessel-2.webp", on: true },
          { src: "uploads/bizarrap.jpeg", on: false },
          { src: "uploads/lali.avif", on: true },
          { src: "uploads/Nicki_nicole.webp", on: false },
          { src: "uploads/wos.jpg", on: true },
        ].map((a, i) => (
          <div key={i} style={{ position: "relative", aspectRatio: "1 / 1.1", borderRadius: 14, overflow: "hidden", border: a.on ? `3px solid ${A.pink}` : "3px solid transparent" }}>
            <img src={a.src} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {a.on ? (
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: A.pink,
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: 20,
                }}
              >
                ✓
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>

    {/* carousel dots indicator (below image) */}
    <div style={{ display: "flex", justifyContent: "center", gap: 8, padding: "16px 0" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: i === 1 ? "#0095F6" : "rgba(255,255,255,0.3)" }} />
      ))}
    </div>

    {/* Feed actions */}
    <div style={{ padding: "0 24px", display: "flex", justifyContent: "space-between", color: "#fff" }}>
      <div style={{ display: "flex", gap: 24, fontSize: 36 }}>
        <span>♡</span>
        <span>💬</span>
        <span>↗</span>
      </div>
      <div style={{ fontSize: 36 }}>⌧</div>
    </div>

    {/* CTA bar (sponsored ad style — full width below) */}
    <div
      style={{
        margin: "16px 24px 0",
        background: "rgba(255,255,255,0.06)",
        border: `1px solid rgba(255,255,255,0.12)`,
        borderRadius: 14,
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700 }}>
          eventify.app
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginTop: 2 }}>
          Todo lo que te gusta, en un solo lugar
        </div>
      </div>
      <div
        style={{
          background: A.pink,
          color: "#fff",
          padding: "12px 20px",
          borderRadius: 8,
          fontWeight: 700,
          fontSize: 20,
        }}
      >
        Instalar
      </div>
    </div>

    {/* caption */}
    <div style={{ padding: "14px 24px 0", fontSize: 22, color: "#fff", lineHeight: 1.4 }}>
      <span style={{ fontWeight: 700 }}>eventify</span> Personalizá tu feed en 30 segundos. ⚡ Recibí alertas de los artistas que te importan… <span style={{ color: "rgba(255,255,255,0.6)" }}>más</span>
    </div>
  </div>
);

// ============================================================
// 16 — META AD · PROMOCIÓN (App install Reel)
// "Registrate gratis y descubrí tu próximo plan"
// ============================================================
const MetaPromoReel = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: A.ink,
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', sans-serif",
      color: "#fff",
    }}
  >
    {/* pink/purple gradient bg */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(160deg, ${A.pink} 0%, #2a0d4d 60%, #000 100%)`,
      }}
    />
    {/* hot glow */}
    <div
      style={{
        position: "absolute",
        width: 800,
        height: 800,
        borderRadius: "50%",
        background: A.pink,
        filter: "blur(140px)",
        opacity: 0.5,
        top: "35%",
        right: -200,
      }}
    />

    {/* IG Reels top bar */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        padding: "50px 32px 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "#fff",
        zIndex: 5,
      }}
    >
      <div style={{ fontSize: 36, fontWeight: 800 }}>Reels</div>
      <div style={{ display: "flex", gap: 24, fontSize: 30 }}>
        <span>📷</span>
      </div>
    </div>

    {/* hero ticket / phone visual (centered) */}
    <div
      style={{
        position: "absolute",
        top: 200,
        left: 60,
        right: 60,
        textAlign: "center",
      }}
    >
      {/* "ticket" mock */}
      <div
        style={{
          background: "#fff",
          color: A.ink,
          borderRadius: 28,
          padding: 0,
          position: "relative",
          overflow: "hidden",
          transform: "rotate(-3deg)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* top with logo */}
        <div style={{ padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", background: A.pink, color: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: 22, letterSpacing: "-0.03em" }}>
            <span style={{ width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
            eventify
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, letterSpacing: "0.12em" }}>
            E-TICKET
          </div>
        </div>
        {/* notch line */}
        <div style={{ height: 6, background: `repeating-linear-gradient(90deg, transparent 0 6px, ${A.pink} 6px 12px)` }} />

        {/* main */}
        <div style={{ padding: "30px 30px 26px" }}>
          <div style={{ fontSize: 18, color: "#888", letterSpacing: "0.1em", fontFamily: "'JetBrains Mono', monospace" }}>
            ACCESO ANTICIPADO
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-0.04em", marginTop: 8, lineHeight: 1 }}>
            Coldplay
          </div>
          <div style={{ fontSize: 24, color: "#666", marginTop: 6 }}>
            14 jun · River Plate
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, paddingTop: 22, borderTop: "1px dashed #ddd" }}>
            <div>
              <div style={{ fontSize: 16, color: "#888" }}>SECTOR</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 2 }}>CAMPO</div>
            </div>
            <div>
              <div style={{ fontSize: 16, color: "#888" }}>PRECIO</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 2, color: A.pink }}>$45.000</div>
            </div>
          </div>
        </div>
      </div>

      {/* offer chip */}
      <div
        style={{
          marginTop: 30,
          display: "inline-block",
          background: "#FFE600",
          color: A.ink,
          padding: "12px 22px",
          borderRadius: 999,
          fontWeight: 800,
          fontSize: 24,
          transform: "rotate(-2deg)",
          boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
        }}
      >
        🎁 Registrate y entrá al sorteo
      </div>
    </div>

    {/* CTA stack right side (IG Reels style action column) */}
    <div
      style={{
        position: "absolute",
        right: 28,
        bottom: 280,
        display: "flex",
        flexDirection: "column",
        gap: 32,
        alignItems: "center",
        color: "#fff",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>♡</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>12.4K</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>💬</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>892</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>↗</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>2.1K</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 60 }}>⋯</div>
      </div>
    </div>

    {/* Bottom — author + caption + CTA */}
    <div
      style={{
        position: "absolute",
        left: 32,
        right: 180,
        bottom: 100,
        color: "#fff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <IGAvatar size={56} />
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 700 }}>eventify</span>
            <span style={{ fontSize: 14, color: "#fff", border: "1px solid rgba(255,255,255,0.4)", padding: "1px 8px", borderRadius: 4 }}>Publicidad</span>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
        Registrate gratis y descubrí tu próximo plan 🎟
      </div>
      <div style={{ fontSize: 22, opacity: 0.85, marginTop: 8, lineHeight: 1.3 }}>
        Sorteos · descuentos · acceso anticipado a preventas
      </div>
    </div>

    {/* CTA pill at very bottom */}
    <div
      style={{
        position: "absolute",
        left: 28,
        right: 28,
        bottom: 30,
        background: "rgba(0,0,0,0.55)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: 14,
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 12,
          background: A.pink,
          display: "grid",
          placeItems: "center",
          color: "#fff",
          fontWeight: 900,
          fontSize: 30,
        }}
      >
        e
      </div>
      <div style={{ flex: 1, color: "#fff" }}>
        <div style={{ fontSize: 14, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>
          eventify.app
        </div>
        <div style={{ fontSize: 22, fontWeight: 700 }}>Descargar gratis</div>
      </div>
      <div style={{ background: A.pink, color: "#fff", padding: "14px 22px", borderRadius: 10, fontWeight: 700, fontSize: 22 }}>
        Instalar
      </div>
    </div>
  </div>
);

// expose
Object.assign(window, { GoogleSearchAd, MetaBrandingStory, MetaCarouselReconocimiento, MetaPromoReel });
