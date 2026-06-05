/* global React */

// ============================================================
// EVENTIFY — Activos de marca y canales (5 piezas)
// Brand tokens iguales a ads.jsx
// ============================================================
const M = {
  ink: "#0D1117",
  card: "#14181F",
  line: "#1F2530",
  white: "#F5F5F7",
  mute: "#8A8F99",
  pink: "#FF4D6F",
  cyan: "#67E8F9",
  wa: "#075E54",       // whatsapp dark green
  waBg: "#0B141A",     // wa dark mode bg
  waBubble: "#1F2C34",
  waAccent: "#25D366",
  waCh: "#7BD1A4",     // canal verde claro
};

// Local logo (reuses M tokens so this file stands alone)
const MLogo = ({ size = 28, color = M.white }) => (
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
        background: M.pink,
        display: "inline-block",
      }}
    />
    eventify
  </div>
);

const MPic = ({ src, style = {} }) => (
  <img
    src={src}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      ...style,
    }}
  />
);

const PhoneShell = ({ children, statusBar = true, statusColor = "#fff" }) => (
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
    {statusBar ? (
      <div
        style={{
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 56px 0",
          color: statusColor,
          fontWeight: 700,
          fontSize: 26,
          fontFamily: "'Inter', sans-serif",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span>9:41</span>
        <span style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 24 }}>
          <span>●●●●</span>
          <span>📶</span>
          <span>🔋</span>
        </span>
      </div>
    ) : null}
    {children}
  </div>
);

// ============================================================
// 01 — INSTAGRAM FEED · @eventify profile
// ============================================================
const IGFeed = () => {
  const grid = [
    { src: "uploads/coldplay-tour.png", overlay: "PREVENTA" },
    { src: "uploads/duki.jpg", overlay: "" },
    { src: "uploads/bresh.jpeg", overlay: "VIERNES" },
    { src: "uploads/tini-stoessel-2.webp", overlay: "" },
    { src: "uploads/jazz.webp", overlay: "GRATIS", overlayColor: M.cyan },
    { src: "uploads/lali.avif", overlay: "" },
    { src: "uploads/feriavino.jpeg", overlay: "GRATIS", overlayColor: M.cyan },
    { src: "uploads/lollapalooza.jpeg", overlay: "" },
    { src: "uploads/wos.jpg", overlay: "" },
  ];

  const story = (label, src) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, flexShrink: 0 }}>
      <div
        style={{
          width: 130,
          height: 130,
          borderRadius: "50%",
          padding: 4,
          background: `linear-gradient(45deg, ${M.pink}, #ffb020, ${M.pink})`,
        }}
      >
        <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: M.ink, padding: 4 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "#333" }}>
            <MPic src={src} />
          </div>
        </div>
      </div>
      <div style={{ color: M.white, fontSize: 20, fontWeight: 500 }}>{label}</div>
    </div>
  );

  return (
    <PhoneShell>
      {/* IG top bar */}
      <div
        style={{
          padding: "20px 36px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: M.white,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 32, fontWeight: 700 }}>
          🔒 eventify <span style={{ fontSize: 28 }}>▾</span>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 30 }}>
          <span>＋</span>
          <span>≡</span>
        </div>
      </div>

      {/* Profile header */}
      <div style={{ padding: "0 36px", display: "flex", alignItems: "center", gap: 36, color: M.white }}>
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            padding: 5,
            background: `linear-gradient(45deg, ${M.pink}, #ffb020, ${M.pink})`,
            flexShrink: 0,
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", padding: 4, background: M.ink }}>
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: M.pink,
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontWeight: 900,
                fontSize: 80,
                letterSpacing: "-0.04em",
              }}
            >
              e
            </div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "space-around", textAlign: "center" }}>
          {[
            ["348", "publicaciones"],
            ["124K", "seguidores"],
            ["12", "seguidos"],
          ].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize: 36, fontWeight: 800 }}>{n}</div>
              <div style={{ fontSize: 20, color: M.mute, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bio */}
      <div style={{ padding: "20px 36px 0", color: M.white }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.01em" }}>Eventify</div>
        <div style={{ fontSize: 22, color: M.mute, fontWeight: 500, marginTop: 4 }}>
          App de música y eventos
        </div>
        <div style={{ fontSize: 24, marginTop: 14, lineHeight: 1.35 }}>
          ⚡ Enterate de recitales y fiestas antes que nadie.
          <br />
          📍 Buenos Aires · Córdoba · Rosario
          <br />
          <span style={{ color: M.cyan }}>🔗 eventify.app/descargar</span>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 12, padding: "24px 36px 0" }}>
        <div
          style={{
            flex: 1,
            background: M.pink,
            color: "#fff",
            padding: "16px 0",
            borderRadius: 12,
            textAlign: "center",
            fontWeight: 700,
            fontSize: 24,
          }}
        >
          Seguir
        </div>
        <div
          style={{
            flex: 1,
            background: M.card,
            color: M.white,
            padding: "16px 0",
            borderRadius: 12,
            textAlign: "center",
            fontWeight: 700,
            fontSize: 24,
            border: `1px solid ${M.line}`,
          }}
        >
          Mensaje
        </div>
        <div
          style={{
            background: M.card,
            color: M.white,
            padding: "16px 18px",
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 24,
            border: `1px solid ${M.line}`,
          }}
        >
          ▾
        </div>
      </div>

      {/* Stories highlights */}
      <div style={{ display: "flex", gap: 26, padding: "30px 36px 0", overflow: "hidden" }}>
        {story("Recitales", "uploads/coldplay-tour.png")}
        {story("Fiestas", "uploads/bresh.jpeg")}
        {story("Gratis", "uploads/feriavino.jpeg")}
        {story("Esta semana", "uploads/lollapalooza.jpeg")}
        {story("Sorteos", "uploads/lali.avif")}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderTop: `1px solid ${M.line}`, marginTop: 36 }}>
        <div style={{ flex: 1, textAlign: "center", padding: "16px 0", borderBottom: `2px solid ${M.white}`, color: M.white, fontSize: 28 }}>▦</div>
        <div style={{ flex: 1, textAlign: "center", padding: "16px 0", color: M.mute, fontSize: 28 }}>▶</div>
        <div style={{ flex: 1, textAlign: "center", padding: "16px 0", color: M.mute, fontSize: 28 }}>◉</div>
      </div>

      {/* Grid 3x3 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, padding: 0 }}>
        {grid.map((g, i) => (
          <div key={i} style={{ position: "relative", aspectRatio: "1 / 1", background: "#222", overflow: "hidden" }}>
            <MPic src={g.src} />
            {g.overlay ? (
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  background: g.overlayColor || M.pink,
                  color: g.overlayColor === M.cyan ? M.ink : "#fff",
                  fontSize: 16,
                  fontWeight: 800,
                  padding: "5px 10px",
                  borderRadius: 6,
                  letterSpacing: "0.06em",
                }}
              >
                {g.overlay}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </PhoneShell>
  );
};

// ============================================================
// 02 — TIKTOK PROFILE · @eventify
// ============================================================
const TikTokProfile = () => {
  const videos = [
    { src: "uploads/coldplay-tour.png", views: "2.4M", pinned: true },
    { src: "uploads/duki.jpg", views: "812K" },
    { src: "uploads/bresh.jpeg", views: "1.1M" },
    { src: "uploads/tini-stoessel-2.webp", views: "640K" },
    { src: "uploads/lali.avif", views: "423K" },
    { src: "uploads/wos.jpg", views: "298K" },
    { src: "uploads/bizarrap.jpeg", views: "967K" },
    { src: "uploads/trueno.jpg", views: "315K" },
    { src: "uploads/Nicki_nicole.webp", views: "529K" },
  ];

  return (
    <PhoneShell>
      {/* top */}
      <div
        style={{
          padding: "20px 36px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: M.white,
        }}
      >
        <div style={{ fontSize: 28 }}>←</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 30, fontWeight: 700 }}>
          @eventify <span style={{ fontSize: 22, color: M.cyan }}>✓</span>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 30 }}>
          <span>↗</span>
          <span>≡</span>
        </div>
      </div>

      {/* avatar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 36px 0", color: M.white }}>
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: M.pink,
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontSize: 110,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            border: `4px solid #fff`,
          }}
        >
          e
        </div>
        <div style={{ fontSize: 36, fontWeight: 800, marginTop: 18 }}>@eventify</div>
        <div style={{ fontSize: 22, color: M.mute, marginTop: 6 }}>Eventify · App de eventos</div>

        {/* stats */}
        <div style={{ display: "flex", gap: 48, marginTop: 28, alignItems: "center" }}>
          {[
            ["18", "Siguiendo"],
            ["89.4K", "Seguidores"],
            ["2.7M", "Me gusta"],
          ].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{n}</div>
              <div style={{ fontSize: 18, color: M.mute, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 12, marginTop: 28, width: "100%", padding: "0 24px" }}>
          <div
            style={{
              flex: 1,
              background: M.pink,
              color: "#fff",
              padding: "18px 0",
              borderRadius: 8,
              textAlign: "center",
              fontWeight: 700,
              fontSize: 26,
            }}
          >
            Seguir
          </div>
          <div
            style={{
              background: M.card,
              color: M.white,
              padding: "18px 26px",
              borderRadius: 8,
              fontSize: 26,
              border: `1px solid ${M.line}`,
            }}
          >
            ✉
          </div>
          <div
            style={{
              background: M.card,
              color: M.white,
              padding: "18px 26px",
              borderRadius: 8,
              fontSize: 26,
              border: `1px solid ${M.line}`,
            }}
          >
            ▾
          </div>
        </div>

        {/* bio */}
        <div style={{ marginTop: 24, textAlign: "center", fontSize: 22, lineHeight: 1.4, color: M.white }}>
          ⚡ Recitales y fiestas antes que nadie
          <br />
          📍 BA · CBA · ROS
          <br />
          <span style={{ color: M.cyan }}>eventify.app</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", marginTop: 32, borderBottom: `1px solid ${M.line}` }}>
        <div style={{ flex: 1, textAlign: "center", padding: "16px 0", color: M.white, fontWeight: 700, fontSize: 24, borderBottom: `3px solid ${M.white}` }}>
          Videos
        </div>
        <div style={{ flex: 1, textAlign: "center", padding: "16px 0", color: M.mute, fontSize: 24 }}>
          Repostear
        </div>
        <div style={{ flex: 1, textAlign: "center", padding: "16px 0", color: M.mute, fontSize: 24 }}>
          Likes
        </div>
      </div>

      {/* Video grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }}>
        {videos.map((v, i) => (
          <div key={i} style={{ position: "relative", aspectRatio: "9 / 14", background: "#222", overflow: "hidden" }}>
            <MPic src={v.src} />
            {/* dark gradient */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,.85) 100%)",
              }}
            />
            {v.pinned ? (
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  background: M.pink,
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 800,
                  padding: "4px 8px",
                  borderRadius: 4,
                  letterSpacing: "0.06em",
                }}
              >
                📌 FIJADO
              </div>
            ) : null}
            <div
              style={{
                position: "absolute",
                bottom: 10,
                left: 10,
                color: "#fff",
                fontSize: 18,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 6,
                textShadow: "0 2px 8px rgba(0,0,0,.7)",
              }}
            >
              ▶ {v.views}
            </div>
          </div>
        ))}
      </div>
    </PhoneShell>
  );
};

// ============================================================
// 03 — NEWSLETTER · Mail semanal
// ============================================================
const Newsletter = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: "#1a1a1a",
      fontFamily: "'Inter', sans-serif",
      padding: 60,
      boxSizing: "border-box",
      overflow: "hidden",
    }}
  >
    {/* mail client chrome */}
    <div
      style={{
        background: "#fff",
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* mail header */}
      <div style={{ padding: "28px 36px", borderBottom: "1px solid #eee", background: "#fafafa" }}>
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <div
            style={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              background: M.pink,
              color: "#fff",
              display: "grid",
              placeItems: "center",
              fontSize: 36,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            e
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111" }}>Eventify</div>
            <div style={{ fontSize: 16, color: "#888", marginTop: 2 }}>hola@eventify.app · para vos</div>
          </div>
          <div style={{ fontSize: 14, color: "#888", textAlign: "right" }}>
            jue 28 may<br />09:00
          </div>
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, color: "#111", marginTop: 22, letterSpacing: "-0.025em" }}>
          🎟 Tu agenda del fin de semana
        </div>
        <div style={{ fontSize: 18, color: "#666", marginTop: 8 }}>
          5 planes seleccionados para vos · 14 entradas con descuento
        </div>
      </div>

      {/* hero */}
      <div style={{ position: "relative", height: 360, overflow: "hidden" }}>
        <MPic src="uploads/coldplay-tour.png" />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, transparent 30%, rgba(0,0,0,.92) 100%)",
          }}
        />
        <div style={{ position: "absolute", left: 28, top: 22 }}>
          <div
            style={{
              background: M.pink,
              color: "#fff",
              padding: "6px 14px",
              borderRadius: 999,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.08em",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            ⚡ PREVENTA ACTIVA
          </div>
        </div>
        <div style={{ position: "absolute", left: 28, right: 28, bottom: 22, color: "#fff" }}>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em" }}>Coldplay — Music of the Spheres</div>
          <div style={{ fontSize: 20, opacity: 0.85, marginTop: 6, fontFamily: "'JetBrains Mono', monospace" }}>
            14 JUN · 21:00 · RIVER PLATE
          </div>
        </div>
      </div>

      {/* event rows */}
      <div style={{ flex: 1, overflow: "hidden", padding: "8px 36px 0" }}>
        {[
          { thumb: "uploads/bresh.jpeg", cat: "FIESTA", title: "Bresh — Edición Invierno", date: "Vie 5 jul · Niceto", price: "$12.000" },
          { thumb: "uploads/feriavino.jpeg", cat: "GASTRO", title: "Feria del Vino Artesanal", date: "Sáb 28 jun · Palermo", price: "Gratis", free: true },
          { thumb: "uploads/jazz.webp", cat: "MÚSICA", title: "Festival de Jazz BA", date: "Dom 3 ago · Usina del Arte", price: "Gratis", free: true },
          { thumb: "uploads/duki.jpg", cat: "MÚSICA", title: "Duki — Antes de Ameri Tour", date: "Sáb 19 jul · Movistar Arena", price: "$28.000" },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 22, padding: "22px 0", borderBottom: i === 3 ? "none" : "1px solid #efefef", alignItems: "center" }}>
            <div style={{ width: 110, height: 110, borderRadius: 14, overflow: "hidden", flexShrink: 0, background: "#ddd" }}>
              <MPic src={r.thumb} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: M.pink, letterSpacing: "0.1em" }}>{r.cat}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#111", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.title}</div>
              <div style={{ fontSize: 16, color: "#777", marginTop: 4 }}>{r.date}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: r.free ? "#0aa66e" : "#111" }}>{r.price}</div>
              <div style={{ fontSize: 14, color: M.pink, fontWeight: 700, marginTop: 4 }}>Ver entradas →</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ padding: "24px 36px 36px", background: "#fafafa", borderTop: "1px solid #eee" }}>
        <div
          style={{
            background: M.pink,
            color: "#fff",
            padding: "20px",
            borderRadius: 14,
            textAlign: "center",
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "-0.01em",
          }}
        >
          Ver los 47 eventos de la semana →
        </div>
        <div style={{ textAlign: "center", fontSize: 14, color: "#999", marginTop: 18 }}>
          Te suscribiste a Eventify · <span style={{ textDecoration: "underline" }}>Cambiar preferencias</span> · <span style={{ textDecoration: "underline" }}>Cancelar</span>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================
// 04 — WHATSAPP CHANNEL · Canal de difusión
// ============================================================
const WhatsAppChannel = () => {
  const messages = [
    {
      time: "09:00",
      title: "⚡ Coldplay confirmó 2da fecha",
      body: "15 jun · River Plate. Preventa Santander arranca mañana 10hs.",
      img: "uploads/coldplay-tour.png",
      reactions: "❤️ 2.1K · 🔥 890",
      views: "12.4K vistas",
    },
    {
      time: "ayer 19:30",
      title: "🎉 Bresh Invierno — pocas entradas",
      body: "Sábado 5 jul · Niceto Club. Quedan menos de 200 a precio inicial.",
      img: "uploads/bresh.jpeg",
      reactions: "❤️ 1.4K · 🔥 622",
      views: "8.7K vistas",
    },
    {
      time: "ayer 14:00",
      title: "🍷 Feria del Vino — gratis",
      body: "Sábado 28 jun · Palermo. Cupos por orden de llegada.",
      img: "uploads/feriavino.jpeg",
      reactions: "❤️ 580 · 🔥 210",
      views: "5.2K vistas",
    },
  ];

  return (
    <PhoneShell>
      {/* wa header */}
      <div style={{ background: M.waBubble, padding: "8px 24px 16px", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 32 }}>←</span>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: M.pink,
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontSize: 36,
              fontWeight: 900,
            }}
          >
            e
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>Eventify</span>
              <span style={{ color: M.waCh, fontSize: 22 }}>✓</span>
            </div>
            <div style={{ fontSize: 18, color: "#9eb3bd", marginTop: 2 }}>
              Canal · 47.2K seguidores
            </div>
          </div>
          <span style={{ fontSize: 28 }}>🔔</span>
          <span style={{ fontSize: 28 }}>⋮</span>
        </div>
      </div>

      {/* canal description */}
      <div style={{ background: M.waBg, padding: "20px 24px", color: "#9eb3bd", fontSize: 18, textAlign: "center", borderBottom: `1px solid ${M.waBubble}` }}>
        Recitales, fiestas y planes en BA · seguinos para no perderte nada
      </div>

      {/* messages */}
      <div style={{ background: M.waBg, padding: "20px 16px", flex: 1, display: "flex", flexDirection: "column", gap: 14, height: "100%", overflow: "hidden" }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              background: M.waBubble,
              borderRadius: 16,
              borderTopLeftRadius: i === 0 ? 4 : 16,
              padding: 14,
              maxWidth: "92%",
              color: "#e9edef",
              alignSelf: "flex-start",
            }}
          >
            {/* sender row */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ color: M.waCh, fontSize: 18, fontWeight: 700 }}>Eventify</span>
              <span style={{ color: "#9eb3bd", fontSize: 14 }}>· canal</span>
            </div>

            {/* image */}
            <div style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "16 / 9", background: "#222" }}>
              <MPic src={m.img} />
            </div>

            {/* title + body */}
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 14, letterSpacing: "-0.015em", lineHeight: 1.15 }}>
              {m.title}
            </div>
            <div style={{ fontSize: 22, color: "#cfd7dc", marginTop: 6, lineHeight: 1.35 }}>{m.body}</div>

            {/* CTA */}
            <div
              style={{
                marginTop: 14,
                background: "#2A3942",
                color: M.waCh,
                padding: "12px 16px",
                borderRadius: 10,
                fontSize: 20,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              🎟  Ver entradas en Eventify
            </div>

            {/* metadata */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, fontSize: 16, color: "#9eb3bd" }}>
              <span>{m.reactions}</span>
              <span>👁 {m.views} · {m.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* bottom action */}
      <div style={{ background: M.waBubble, padding: "20px 24px", display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ flex: 1, background: "#2A3942", color: M.waCh, padding: "16px 22px", borderRadius: 999, fontSize: 22, fontWeight: 600 }}>
          🔔 Seguir canal
        </div>
        <div style={{ background: M.waAccent, color: "#fff", padding: 18, borderRadius: "50%", fontSize: 26 }}>
          ↗
        </div>
      </div>
    </PhoneShell>
  );
};

// ============================================================
// 05 — PUSH NOTIFICATION · Lockscreen personalizado
// ============================================================
const PushNotif = () => (
  <div
    style={{
      width: 1080,
      height: 1920,
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', sans-serif",
      background: "#000",
    }}
  >
    {/* wallpaper */}
    <img
      src="uploads/coldplay.webp"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "blur(28px) brightness(0.55) saturate(1.2)",
        transform: "scale(1.1)",
      }}
    />
    {/* dark gradient overlay */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.15) 40%, rgba(0,0,0,.6) 100%)",
      }}
    />

    {/* status bar */}
    <div
      style={{
        position: "relative",
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 56px 0",
        color: "#fff",
        fontWeight: 700,
        fontSize: 26,
      }}
    >
      <span>9:41</span>
      <span style={{ display: "flex", gap: 14 }}>
        <span>📶</span>
        <span>🔋</span>
      </span>
    </div>

    {/* lock + time */}
    <div style={{ position: "relative", color: "#fff", textAlign: "center", marginTop: 36 }}>
      <div style={{ fontSize: 28, opacity: 0.85 }}>🔒</div>
      <div style={{ fontSize: 36, opacity: 0.85, marginTop: 22, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        viernes 4 jun
      </div>
      <div style={{ fontSize: 240, fontWeight: 200, letterSpacing: "-0.05em", lineHeight: 1, marginTop: 8 }}>
        9:41
      </div>
    </div>

    {/* notification stack */}
    <div style={{ position: "absolute", left: 36, right: 36, bottom: 80, display: "flex", flexDirection: "column", gap: 14 }}>
      {/* main pinned eventify notification */}
      <div
        style={{
          background: "rgba(28,28,32,0.72)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 32,
          padding: "24px 28px",
          color: "#fff",
          display: "flex",
          gap: 20,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 18,
            background: M.pink,
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontWeight: 900,
            fontSize: 44,
            flexShrink: 0,
          }}
        >
          e
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.04em", color: "#fff", textTransform: "uppercase" }}>
              EVENTIFY
            </span>
            <span style={{ fontSize: 18, opacity: 0.7 }}>ahora</span>
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, marginTop: 6, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            ⚡ Preventa Coldplay activa
          </div>
          <div style={{ fontSize: 22, opacity: 0.85, marginTop: 8, lineHeight: 1.3 }}>
            Música of the Spheres · River Plate · 14 jun. Te avisamos porque seguís a Coldplay.
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <div style={{ background: M.pink, color: "#fff", padding: "12px 20px", borderRadius: 999, fontSize: 20, fontWeight: 700 }}>
              Ver entradas
            </div>
            <div style={{ background: "rgba(255,255,255,0.12)", color: "#fff", padding: "12px 20px", borderRadius: 999, fontSize: 20, fontWeight: 600 }}>
              Más tarde
            </div>
          </div>
        </div>
      </div>

      {/* secondary notifications grouped */}
      <div
        style={{
          background: "rgba(28,28,32,0.55)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 28,
          padding: "20px 24px",
          color: "#fff",
          display: "flex",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 14,
            background: "#FFB020",
            display: "grid",
            placeItems: "center",
            color: M.ink,
            fontWeight: 900,
            fontSize: 28,
            flexShrink: 0,
          }}
        >
          🎉
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>EVENTIFY</span>
            <span style={{ fontSize: 16, opacity: 0.7 }}>hace 12 min</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>
            Bresh Invierno — quedan 180 entradas
          </div>
          <div style={{ fontSize: 18, opacity: 0.75, marginTop: 2 }}>5 jul · Niceto · precio inicial</div>
        </div>
      </div>

      <div
        style={{
          background: "rgba(28,28,32,0.45)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 24,
          padding: "16px 22px",
          color: "#fff",
          display: "flex",
          gap: 14,
          alignItems: "center",
          opacity: 0.85,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: M.cyan,
            display: "grid",
            placeItems: "center",
            color: M.ink,
            fontWeight: 900,
            fontSize: 22,
            flexShrink: 0,
          }}
        >
          🍷
        </div>
        <div style={{ flex: 1, fontSize: 18 }}>
          <span style={{ fontWeight: 700 }}>Feria del Vino</span> · gratis · 28 jun · Palermo
        </div>
        <div style={{ fontSize: 14, opacity: 0.7 }}>hace 1 h</div>
      </div>
    </div>
  </div>
);

// expose
Object.assign(window, { IGFeed, TikTokProfile, Newsletter, WhatsAppChannel, PushNotif });
