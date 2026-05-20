import { useState, useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import Sitting from "./assets/SITTING-IN-HOUSE.jpg";
import IceCream from "./assets/ICE_CREAM.jpg";

// ── Types ─────────────────────────────────────────────────────────────────────
interface CounterProps {
  to: number;
  suffix?: string;
  duration?: number;
}

interface Service {
  icon: string;
  title: string;
  desc: string;
  price: string;
}

interface Reel {
  title: string;
  cat: string;
  url: string;
  views: string;
}

interface FormState {
  name: string;
  brand: string;
  type: string;
  budget: string;
  message: string;
}

// ── Animated counter ──────────────────────────────────────────────────────────
function Counter({ to, suffix = "", duration = 2 }: CounterProps) {
  const [val, setVal] = useState<number>(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration,
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
const SERVICES: Service[] = [
  {
    icon: "🎬",
    title: "UGC Video Creation",
    desc: "Authentic short-form videos that feel native to any platform — Reels, TikTok, YouTube Shorts.",
    price: "From ₹6,000",
  },
  {
    icon: "📸",
    title: "Product Photography",
    desc: "Lifestyle and flat-lay shoots that make your product the hero of the frame.",
    price: "From ₹5,000",
  },
  {
    icon: "✍️",
    title: "Brand Storytelling",
    desc: "Captions, hooks, and scripts that convert scrollers into buyers.",
    price: "From ₹8,000",
  },
  {
    icon: "📊",
    title: "Social Media Campaign",
    desc: "End-to-end content strategy and execution for product launches or ongoing presence.",
    price: "From ₹6,000",
  },
];

const REELS: Reel[] = [
  {
    title: "Luxury Apartment Tour",
    cat: "Real Estate",
    url: "/videos/House.mp4",
    views: "2K",
  },
  {
    title: "Artisan Ice Cream Drop",
    cat: "Bev",
    url: "/videos/Vadilal.mp4",
    views: "55K",
  },
  {
    title: "Dinning",
    cat: "Events & Lifestyle",
    url: "/videos/Restaurant.mp4",
    views: "4K",
  },
];

const BRANDS = [
  "SBCrestoria",
  "Vadilal",
  "Gezsociteyy",
  "Crunch and Vibe",
  "Jeeman Restaurant",
  "Teeza Makeovers",
];

const NICHES = [
  "Real Estate",
  "Food & Beverage",
  "Lifestyle & Travel",
  "Fashion & Beauty",
  "Events & Hospitality",
];

// ── Main Component ─────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [activeNiche, setActiveNiche] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const [form, setForm] = useState<FormState>({
    name: "",
    brand: "",
    type: "",
    budget: "",
    message: "",
  });
  const [sent, setSent] = useState<boolean>(false);

  const EMAIL = "collabwithme.008@gmail.com";
  const INSTAGRAM =
    "https://www.instagram.com/ankitamodi213?igsh=MW02MXJhMzZjaDJkMA%3D%3D&utm_source=qr";

  const css = {
    bg: dark ? "#0a0a0a" : "#fafaf8",
    surface: dark ? "#141414" : "#ffffff",
    surface2: dark ? "#1c1c1c" : "#f5f3ef",
    border: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    text: dark ? "#f0ede8" : "#1a1814",
    muted: dark ? "#888" : "#777",
    accent: "#c9a96e",
    accentBg: dark ? "rgba(201,169,110,0.12)" : "rgba(201,169,110,0.1)",
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const sub = encodeURIComponent(`Collaboration Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nBrand: ${form.brand}\nProject: ${form.type}\nBudget: ${form.budget}\n\n${form.message}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${sub}&body=${body}`;
    setSent(true);
  };

  return (
    <div
      style={{
        background: css.bg,
        color: css.text,
        fontFamily: "'Georgia', 'Times New Roman', serif",
        minHeight: "100vh",
        overflowX: "hidden",
        transition: "background 0.4s, color 0.4s",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .sans { font-family: 'DM Sans', system-ui, sans-serif; }
        a { color: inherit; text-decoration: none; }
        ::selection { background: rgba(201,169,110,0.3); }
        .nav-link { opacity: 0.6; transition: opacity 0.2s; font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; }
        .nav-link:hover { opacity: 1; }
        .reel-card:hover .reel-overlay { opacity: 1; }
        .service-card { transition: border-color 0.25s, transform 0.25s; }
        .service-card:hover { border-color: rgba(201,169,110,0.4) !important; transform: translateY(-4px); }
        .testimonial-card { transition: border-color 0.25s; }
        .niche-btn { transition: all 0.2s; cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; }
        input, textarea, select { background: transparent; border: none; border-bottom: 1px solid; outline: none; width: 100%; padding: 12px 0; font-size: 15px; font-family: 'DM Sans', sans-serif; transition: border-color 0.2s; }
        input::placeholder, textarea::placeholder { opacity: 0.4; }
        input:focus, textarea:focus, select:focus { border-color: #c9a96e; }
        select option { background: #1a1814; color: #f0ede8; }
        .submit-btn { cursor: pointer; transition: all 0.25s; }
        .submit-btn:hover { background: #b8924a !important; }
        .toggle-btn { cursor: pointer; transition: all 0.2s; }
        .toggle-btn:hover { opacity: 0.8; }
        .desktop-nav { display: flex; }
        .mobile-controls { display: none; }
        .mobile-menu { display: none; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .reels-grid { grid-template-columns: 1fr !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .desktop-nav { display: none !important; }
          .mobile-controls { display: flex !important; align-items: center; gap: 12px; }
          .nav-name { font-size: 18px !important; line-height: 1 !important; }
          .mobile-menu { display: flex; flex-direction: column; position: fixed; top: 64px; left: 0; right: 0; z-index: 99; padding: 24px 32px; gap: 24px; border-bottom: 1px solid rgba(255,255,255,0.08); }
          .mobile-menu .nav-link { font-size: 16px !important; opacity: 0.8; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          borderBottom: `1px solid ${css.border}`,
          backdropFilter: "blur(16px)",
          background: dark ? "rgba(10,10,10,0.85)" : "rgba(250,250,248,0.85)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Name */}
          <span
            className="serif nav-name"
            style={{
              fontSize: isMobile ? 16 : 22,
              fontWeight: 300,
              letterSpacing: "0.04em",
              lineHeight: 1,
            }}
          >
            Ankita Modi
          </span>

          {/* Desktop nav */}
          <div
            className="desktop-nav"
            style={{
              display: isMobile ? "none" : "flex",
              gap: 36,
              alignItems: "center",
            }}
          >
            {["about", "work", "services", "contact"].map((id) => (
              <span
                key={id}
                className="nav-link"
                onClick={() =>
                  document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {id}
              </span>
            ))}
            <button
              className="toggle-btn sans"
              onClick={() => setDark(!dark)}
              style={{
                background: css.surface2,
                border: `1px solid ${css.border}`,
                borderRadius: 20,
                padding: "6px 14px",
                fontSize: 12,
                color: css.text,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              {dark ? "☀ light" : "◐ dark"}
            </button>
          </div>

          {/* Mobile controls */}
          <div
            className="mobile-controls"
            style={{
              display: isMobile ? "flex" : "none",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              className="toggle-btn sans"
              onClick={() => setDark(!dark)}
              style={{
                background: css.surface2,
                border: `1px solid ${css.border}`,
                borderRadius: 20,
                padding: "6px 12px",
                fontSize: 13,
                color: css.text,
                whiteSpace: "nowrap",
              }}
            >
              {dark ? "☀" : "◐"}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 2,
                  background: css.text,
                  display: "block",
                  borderRadius: 2,
                  transition: "all 0.2s",
                  transform: menuOpen
                    ? "rotate(45deg) translate(5px, 5px)"
                    : "none",
                }}
              />
              <span
                style={{
                  width: 22,
                  height: 2,
                  background: css.text,
                  display: "block",
                  borderRadius: 2,
                  transition: "all 0.2s",
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  width: 22,
                  height: 2,
                  background: css.text,
                  display: "block",
                  borderRadius: 2,
                  transition: "all 0.2s",
                  transform: menuOpen
                    ? "rotate(-45deg) translate(5px, -5px)"
                    : "none",
                }}
              />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            className="mobile-menu"
            style={{
              background: dark
                ? "rgba(10,10,10,0.97)"
                : "rgba(250,250,248,0.97)",
              backdropFilter: "blur(16px)",
            }}
          >
            {["about", "work", "services", "contact"].map((id) => (
              <span
                key={id}
                className="nav-link"
                onClick={() => {
                  document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth" });
                  setMenuOpen(false);
                }}
              >
                {id}
              </span>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        id="about"
        style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px" }}
      >
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="sans"
              style={{
                color: css.accent,
                fontSize: 12,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Content Creator · UGC Specialist · Brand Partner
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="serif"
              style={{
                fontSize: "clamp(48px, 6vw, 80px)",
                fontWeight: 300,
                lineHeight: 1.08,
                marginBottom: 32,
                fontStyle: "italic",
              }}
            >
              Stories that
              <br />
              <em style={{ color: css.accent }}>move</em> people
              <br />& brands.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="sans"
              style={{
                color: css.muted,
                fontSize: 16,
                lineHeight: 1.75,
                maxWidth: 440,
                marginBottom: 48,
              }}
            >
              I create content that feels human — not polished to death. Real
              moments, authentic reactions, compelling hooks that make your
              brand impossible to scroll past.
            </motion.p>

            {/* Niches */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ marginBottom: 48 }}
            >
              <p
                className="sans"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: css.muted,
                  marginBottom: 14,
                }}
              >
                I work in
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {NICHES.map((n, i) => (
                  <button
                    key={n}
                    className="niche-btn"
                    onClick={() => setActiveNiche(i)}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 20,
                      border: `1px solid ${i === activeNiche ? css.accent : css.border}`,
                      background:
                        i === activeNiche ? css.accentBg : "transparent",
                      color: i === activeNiche ? css.accent : css.muted,
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
            >
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="submit-btn sans"
                style={{
                  background: css.accent,
                  color: "#0a0a0a",
                  border: "none",
                  borderRadius: 4,
                  padding: "14px 32px",
                  fontWeight: 500,
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Work With Me
              </button>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="sans"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 24px",
                  border: `1px solid ${css.border}`,
                  borderRadius: 4,
                  fontSize: 13,
                  letterSpacing: "0.06em",
                  color: css.muted,
                }}
              >
                Instagram ↗
              </a>
            </motion.div>
          </div>

          {/* Photo collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ position: "relative", height: 560 }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "10%",
                width: "60%",
                height: "70%",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <img
                src={IceCream}
                alt="Ankita Modi"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: "55%",
                height: "50%",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <img
                src={Sitting}
                alt="Ankita Modi"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: "20%",
                left: 0,
                background: css.surface,
                border: `1px solid ${css.border}`,
                borderRadius: 4,
                padding: "16px 20px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              }}
            >
              <p
                className="sans"
                style={{
                  fontSize: 11,
                  color: css.muted,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Latest reel
              </p>
              <p className="serif" style={{ fontSize: 20 }}>
                300K+ views
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        style={{
          borderTop: `1px solid ${css.border}`,
          borderBottom: `1px solid ${css.border}`,
        }}
      >
        <div
          className="stats-grid"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
          }}
        >
          {[
            { n: 3, sfx: "K", label: "Followers" },
            { n: 10, sfx: "+", label: "Brand Deals" },
            { n: 300, sfx: "K+", label: "Total Views" },
            { n: 99, sfx: "%", label: "Client Retention" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                padding: "48px 24px",
                textAlign: "center",
                borderRight: i < 3 ? `1px solid ${css.border}` : "none",
              }}
            >
              <p
                className="serif"
                style={{
                  fontSize: 52,
                  fontWeight: 300,
                  color: css.accent,
                  marginBottom: 8,
                }}
              >
                <Counter to={s.n} suffix={s.sfx} />
              </p>
              <p
                className="sans"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: css.muted,
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── REELS / WORK ── */}
      <section
        id="work"
        style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px" }}
      >
        <div style={{ marginBottom: 60 }}>
          <p
            className="sans"
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: css.accent,
              marginBottom: 16,
            }}
          >
            Featured Work
          </p>
          <h2
            className="serif"
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            Content that converted.
          </h2>
        </div>

        <div
          className="reels-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 2,
          }}
        >
          {REELS.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="reel-card"
              style={{
                position: "relative",
                background: css.surface2,
                overflow: "hidden",
              }}
            >
              <div style={{ aspectRatio: "9/16", position: "relative" }}>
                <video
                  src={r.url}
                  muted
                  loop
                  playsInline
                  controls
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  className="reel-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)",
                    opacity: 0,
                    transition: "opacity 0.3s",
                    pointerEvents: "none",
                  }}
                />
              </div>
              <div style={{ padding: "20px 24px" }}>
                <p
                  className="sans"
                  style={{
                    fontSize: 11,
                    color: css.accent,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  {r.cat}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <p
                    className="serif"
                    style={{ fontSize: 20, fontWeight: 300 }}
                  >
                    {r.title}
                  </p>
                  <p
                    className="sans"
                    style={{ fontSize: 12, color: css.muted }}
                  >
                    {r.views} views
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        style={{ background: css.surface2, padding: "100px 24px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              marginBottom: 60,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 24,
            }}
          >
            <div>
              <p
                className="sans"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: css.accent,
                  marginBottom: 16,
                }}
              >
                What I Offer
              </p>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(36px, 4vw, 56px)",
                  fontWeight: 300,
                  fontStyle: "italic",
                }}
              >
                Services & Pricing
              </h2>
            </div>
            <p
              className="sans"
              style={{
                fontSize: 14,
                color: css.muted,
                maxWidth: 340,
                lineHeight: 1.7,
              }}
            >
              All packages are customisable. DM or fill the form below to get a
              tailored quote.
            </p>
          </div>

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 2,
            }}
          >
            {SERVICES.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="service-card"
                style={{
                  background: css.surface,
                  border: `1px solid ${css.border}`,
                  padding: "40px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: 32 }}>{s.icon}</span>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <h3
                    className="serif"
                    style={{ fontSize: 22, fontWeight: 300 }}
                  >
                    {s.title}
                  </h3>
                  <span
                    className="sans"
                    style={{
                      fontSize: 13,
                      color: css.accent,
                      whiteSpace: "nowrap",
                      marginLeft: 16,
                    }}
                  >
                    {s.price}
                  </span>
                </div>
                <p
                  className="sans"
                  style={{ fontSize: 14, color: css.muted, lineHeight: 1.75 }}
                >
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <section
        style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px" }}
      >
        <div style={{ marginBottom: 60, textAlign: "center" }}>
          <p
            className="sans"
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: css.accent,
              marginBottom: 16,
            }}
          >
            Trusted By
          </p>
          <h2
            className="serif"
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            Brands I've worked with.
          </h2>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 16,
          }}
        >
          {BRANDS.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{
                border: `1px solid ${css.border}`,
                borderRadius: 4,
                padding: "18px 32px",
                background: css.surface,
              }}
            >
              <span
                className="serif"
                style={{
                  fontSize: 20,
                  fontWeight: 300,
                  color: css.accent,
                  letterSpacing: "0.03em",
                }}
              >
                {brand}
              </span>
            </motion.div>
          ))}
        </div>

        <p
          className="sans"
          style={{
            textAlign: "center",
            marginTop: 48,
            fontSize: 13,
            color: css.muted,
            letterSpacing: "0.06em",
          }}
        >
          & more growing every month.
        </p>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        style={{ background: css.surface2, padding: "100px 24px" }}
      >
        <div
          className="contact-grid"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
          }}
        >
          <div>
            <p
              className="sans"
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: css.accent,
                marginBottom: 24,
              }}
            >
              Get in Touch
            </p>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(36px, 4vw, 56px)",
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: 1.1,
                marginBottom: 32,
              }}
            >
              Let's build something your audience can't ignore.
            </h2>
            <p
              className="sans"
              style={{
                fontSize: 15,
                color: css.muted,
                lineHeight: 1.8,
                marginBottom: 48,
              }}
            >
              Whether you have a fully scoped brief or just a vague idea — reach
              out. I'll help you shape it into content that delivers.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <a
                href={`mailto:${EMAIL}`}
                className="sans"
                style={{
                  fontSize: 14,
                  color: css.muted,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ color: css.accent }}>✉</span> {EMAIL}
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="sans"
                style={{
                  fontSize: 14,
                  color: css.muted,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ color: css.accent }}>◎</span> @AnkitaModi on
                Instagram
              </a>
            </div>
          </div>

          <div>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  gap: 16,
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: 48 }}>✦</span>
                <h3
                  className="serif"
                  style={{ fontSize: 32, fontWeight: 300, fontStyle: "italic" }}
                >
                  Message sent.
                </h3>
                <p className="sans" style={{ color: css.muted, fontSize: 15 }}>
                  I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 32 }}
              >
                {(
                  [
                    {
                      name: "name" as keyof FormState,
                      placeholder: "Your name",
                      type: "text",
                    },
                    {
                      name: "brand" as keyof FormState,
                      placeholder: "Brand / Company",
                      type: "text",
                    },
                  ] as const
                ).map((f) => (
                  <input
                    key={f.name}
                    name={f.name}
                    placeholder={f.placeholder}
                    type={f.type}
                    value={form[f.name]}
                    onChange={(e) =>
                      setForm({ ...form, [f.name]: e.target.value })
                    }
                    required
                    style={{ borderBottomColor: css.border, color: css.text }}
                  />
                ))}

                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  required
                  style={{
                    borderBottomColor: css.border,
                    color: form.type ? css.text : css.muted,
                  }}
                >
                  <option value="">Project type</option>
                  {[
                    "Brand Partnership",
                    "UGC Creation",
                    "Product Photography",
                    "Event Coverage",
                    "Social Campaign",
                  ].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>

                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  required
                  style={{
                    borderBottomColor: css.border,
                    color: form.budget ? css.text : css.muted,
                  }}
                >
                  <option value="">Budget range</option>
                  {[
                    "Under ₹25,000",
                    "₹25,000 – ₹50,000",
                    "₹50,000 – ₹1,00,000",
                    "₹1,00,000+",
                  ].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>

                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me about your project"
                  rows={4}
                  required
                  style={{
                    borderBottomColor: css.border,
                    color: css.text,
                    resize: "none",
                  }}
                />

                <button
                  type="submit"
                  className="submit-btn sans"
                  style={{
                    background: css.accent,
                    color: "#0a0a0a",
                    border: "none",
                    padding: "16px",
                    fontSize: 13,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    borderRadius: 2,
                  }}
                >
                  Send Inquiry →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{ borderTop: `1px solid ${css.border}`, padding: "32px 24px" }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span
            className="serif"
            style={{ fontSize: 18, fontWeight: 300, color: css.muted }}
          >
            Ankita Modi © 2026
          </span>
          <div style={{ display: "flex", gap: 32 }}>
            {["Instagram", "YouTube", "TikTok"].map((p) => (
              <span
                key={p}
                className="sans"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: css.muted,
                  cursor: "pointer",
                }}
              >
                {p}
              </span>
            ))}
          </div>
          <p className="sans" style={{ fontSize: 12, color: css.muted }}>
            Based in India · Available worldwide
          </p>
        </div>
      </footer>
    </div>
  );
}
