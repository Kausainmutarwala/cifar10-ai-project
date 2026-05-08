import { useState, useEffect, useRef } from "react";
import "./App.css";

const RANKS = ["1st", "2nd", "3rd", "4th", "5th"];

const TECHS = [
  { icon: "🐍", name: "Python", sub: "Backend logic", bg: "rgba(59,130,246,0.12)" },
  { icon: "🔶", name: "TensorFlow", sub: "AI engine", bg: "rgba(255,111,0,0.12)" },
  { icon: "⚛️", name: "React", sub: "Frontend UI", bg: "rgba(124,111,255,0.12)" },
  { icon: "🌐", name: "Flask", sub: "REST API", bg: "rgba(31,212,160,0.12)" },
  { icon: "🧠", name: "MobileNetV2", sub: "CNN model", bg: "rgba(245,158,11,0.12)" },
  { icon: "📊", name: "CIFAR-10", sub: "Dataset", bg: "rgba(176,164,255,0.12)" },
];

const GH_SVG = (
  <svg viewBox="0 0 24 24" width="14" height="14" style={{ fill: "currentColor" }}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
);

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hist, setHist] = useState([]);

  // ── NEW STATE ──────────────────────────────────
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const uploadZoneRef = useRef(null);

  // ── ACTIVE SECTION via IntersectionObserver ────
  useEffect(() => {
    const ids = ["home", "predict", "how", "about"];
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.45 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // ── CLOSE DRAWER on outside click ─────────────
  useEffect(() => {
    const handler = (e) => {
      if (menuOpen && !e.target.closest(".navbar")) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  // ── TRY NOW → scroll + glow ───────────────────
  const scrollToUpload = () => {
    setMenuOpen(false);
    document.getElementById("predict")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const zone = uploadZoneRef.current;
      if (!zone) return;
      zone.classList.add("upload-glow");
      setTimeout(() => zone.classList.remove("upload-glow"), 2200);
    }, 650);
  };

  // ── FILE HELPERS (unchanged) ───────────────────
  const loadFile = (f) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResults([]);
  };
  const handleFile = (e) => { if (e.target.files[0]) loadFile(e.target.files[0]); };
  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f?.type.startsWith("image/")) loadFile(f);
  };
  const changeImage = () => { setFile(null); setPreview(null); setResults([]); };

  // ── PREDICT (unchanged) ───────────────────────
  const predict = async () => {
    if (!file) return;
    setLoading(true);
    setResults([]);
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await fetch("http://127.0.0.1:5000/predict", { method: "POST", body: fd });
      const data = await res.json();
      const arr = Array.isArray(data) ? data : (data.top_results || [data]);
      setResults(arr);
      const top = arr[0];
      const label = (top.label || top.prediction || "Unknown").replace(/_/g, " ");
      const conf = parseFloat(top.confidence) || 0;
      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setHist((h) => [{ label, conf, thumb: preview, time }, ...h].slice(0, 10));
    } catch {
      alert("Backend offline! Run: python app.py");
    } finally {
      setLoading(false);
    }
  };

  const topConf = results[0] ? parseFloat(results[0].confidence) || 0 : 0;
  const topLabel = results[0]
    ? (results[0].label || results[0].prediction || "").replace(/_/g, " ")
    : "";
  const circ = 289;
  const ringOff = results.length ? circ - (topConf / 100) * circ : circ;

  const NAV_LINKS = [
    { id: "home", label: "Home" },
    { id: "predict", label: "Predict" },
    { id: "how", label: "How It Works" },
    { id: "about", label: "About" },
  ];

  return (
    <div className={isDark ? "dark" : "light"}>

      {/* ══════════════════════════════════════════
          NAVBAR  — enhanced
      ══════════════════════════════════════════ */}
      <nav className="navbar">

        {/* Animated logo */}
        <div className="logo-wrap">
          <div className="logo-anim-icon">🧠</div>
          <span className="logo">AI Vision</span>
        </div>

        {/* Desktop nav links */}
        <div className="nav-links">
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? "active" : ""}`}
              onClick={() => setActiveSection(id)}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Right side controls */}
        <div className="nav-r">

          {/* Search bar */}
          <div className="srch">
            <span style={{ fontSize: 13, color: "var(--mut)" }}>🔍</span>
            <input type="text" placeholder="Search..." />
          </div>

          {/* 🧠 Prediction counter badge */}
          <div className="pred-badge" title="Predictions this session">
            🧠&nbsp;<span className="pred-num">{hist.length}</span>
          </div>

          {/* Try Now button */}
          <button className="try-now-btn" onClick={scrollToUpload}>
            Try Now <span className="try-arrow">→</span>
          </button>

          {/* Theme toggle */}
          <button
            className="theme-btn"
            onClick={() => setIsDark(!isDark)}
            title="Toggle theme"
          >
            {isDark ? "🌙" : "☀️"}
          </button>

          {/* Hamburger (mobile only) */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="mobile-drawer">
            {NAV_LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`mobile-link ${activeSection === id ? "active" : ""}`}
                onClick={() => { setActiveSection(id); setMenuOpen(false); }}
              >
                {label}
              </a>
            ))}
            <button className="mobile-try-btn" onClick={scrollToUpload}>
              Try Now →
            </button>
          </div>
        )}
      </nav>

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <div className="hero" id="home">
        <div className="badge"><span className="pulse" /> Powered by MobileNetV2 + TensorFlow</div>
        <h1>Recognize Any <em>Image Instantly</em></h1>
        <p>Deep learning model identifies objects with high accuracy. Upload any image and see top-5 predictions.</p>
        <div className="hero-stats">
          {[["1000+", "Object classes"], ["~90%", "Top-5 accuracy"], ["<1s", "Prediction time"], ["Top-5", "Results shown"]].map(([v, l]) => (
            <div key={l} className="hstat"><strong>{v}</strong><span>{l}</span></div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          MAIN LAYOUT
      ══════════════════════════════════════════ */}
      <div className="layout" id="predict">
        <div className="left">

          {/* UPLOAD */}
          <div className="upload-card">
            <label
              ref={uploadZoneRef}
              className={`upload-zone ${dragging ? "drag" : ""} ${preview ? "filled" : ""}`}
              onDragOver={onDragOver}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
            >
              <input type="file" accept="image/*" onChange={handleFile} />
              {preview ? (
                <img src={preview} alt="Preview" />
              ) : (
                <div className="up-ui">
                  <div className="up-ic">☁️</div>
                  <span className="up-t">Drag & drop or click to upload</span>
                  <span className="up-s">PNG · JPG · WEBP · any image</span>
                </div>
              )}
            </label>
            {preview && (
              <div className="upload-acts">
                <button className="chg-btn" onClick={changeImage}>🔄 Change Image</button>
                <button className="pred-btn" onClick={predict} disabled={loading}>
                  🧠 {loading ? "Predicting..." : "Predict (Top-5)"}
                </button>
              </div>
            )}
          </div>

          {/* RESULTS */}
          <div className="result-card">
            <div className="rc-top">
              <h3>Prediction Results</h3>
              {results.length > 0 && <span className="res-tag">224×224px · MobileNetV2</span>}
            </div>

            {!loading && !results.length && (
              <div className="empty-st">
                <span style={{ fontSize: 32 }}>🔍</span>
                <p>Upload an image to see<br />Top-5 AI predictions here</p>
              </div>
            )}

            {loading && (
              <div className="skeleton">
                <div className="sk-ring" />
                <div className="sk-bar" />
                <div className="sk-bar short" />
                <div className="sk-bar short" />
                <div className="sk-bar short" style={{ width: "80%" }} />
                <div className="sk-bar short" style={{ width: "60%" }} />
              </div>
            )}

            {results.length > 0 && (
              <>
                <div className="ring-wrap">
                  <div className="ring-c">
                    <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: "rotate(-90deg)" }}>
                      <circle cx="55" cy="55" r="46" fill="none" stroke="var(--surf2)" strokeWidth="7" />
                      <circle
                        cx="55" cy="55" r="46" fill="none" stroke="var(--acc)" strokeWidth="7"
                        strokeLinecap="round" strokeDasharray="289" strokeDashoffset={ringOff}
                        style={{ transition: "stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)" }}
                      />
                    </svg>
                    <div className="ring-lbl">
                      <span className="ring-pct">{topConf.toFixed(1)}%</span>
                      <span className="ring-nm">{topLabel}</span>
                    </div>
                  </div>
                </div>

                {topConf < 20 && (
                  <div className="warn">⚠️ Low confidence — model is unsure about this image. Try a clearer photo.</div>
                )}

                <div className="res-list">
                  {results.map((item, i) => {
                    const c = parseFloat(item.confidence) || 0;
                    const l = (item.label || item.prediction || "").replace(/_/g, " ");
                    return (
                      <div key={i} className={`res-item ${i === 0 ? "top" : ""}`}>
                        <div className="ri-row">
                          <span className="ri-lbl">{l} <span className="ri-rank">{RANKS[i]}</span></span>
                          <span className="ri-pct">{c.toFixed(1)}%</span>
                        </div>
                        <div className="ri-bar" style={{ width: `${Math.min(c, 100)}%` }} />
                      </div>
                    );
                  })}
                </div>
                <div className="proc-note"><span className="proc-dot" />Processed at 224×224px · ImageNet weights</div>
              </>
            )}
          </div>
        </div>

        {/* HISTORY */}
        <div className="hist-card">
          <div className="hist-hd">
            <h3>📜 History</h3>
            <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
              <span className="h-cnt">{hist.length}</span>
              <button className="h-clr" onClick={() => setHist([])}>Clear</button>
            </div>
          </div>
          {!hist.length ? (
            <div className="hist-empty"><span style={{ fontSize: 26 }}>🕐</span><p>No predictions yet.<br />Upload to start.</p></div>
          ) : (
            <div className="hist-list">
              {hist.map((h, i) => (
                <div key={i} className="hi">
                  {h.thumb
                    ? <img className="hi-th" src={h.thumb} alt={h.label} />
                    : <div className="hi-ph">🖼</div>
                  }
                  <div className="hi-inf">
                    <div className="hi-nm">{h.label}</div>
                    <div className="hi-cf">{h.conf.toFixed(1)}% conf</div>
                  </div>
                  <span className="hi-tm">{h.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          ABOUT
      ══════════════════════════════════════════ */}
      <div className="about-sec" id="about">
        <div className="about-card">
          <div className="about-l">
            <h2>About This Project</h2>
            <p>
              This project is an AI-powered image recognition system that identifies objects
              from uploaded images using deep learning. It uses MobileNetV2, a pre-trained
              Convolutional Neural Network model, to predict image classes quickly and
              accurately. The system allows users to upload an image, process it through the
              backend AI model, and view the top prediction results with confidence scores.
              It is designed as a full-stack AI web application with a clean interface,
              fast response time, and practical real-world use.
            </p>
          </div>
          <div className="about-r">
            <h4>Tech Stack Used</h4>
            <div className="tech-grid">
              {TECHS.map((t) => (
                <div key={t.name} className="tech-item">
                  <div className="tech-ic" style={{ background: t.bg }}>{t.icon}</div>
                  <div><span>{t.name}</span><small>{t.sub}</small></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer>
        <div className="f-logo">AI Vision</div>
        <p className="f-desc">Image Recognition · Deep Learning · Full Stack AI Project</p>
        <div className="f-tech">
          {["Python", "TensorFlow", "Flask", "React", "MobileNetV2", "CNN", "CIFAR-10"].map((t) => (
            <span key={t} className="ftb">{t}</span>
          ))}
        </div>
        <div className="f-links">
          <a href="#home">Home</a>
          <a href="#predict">Predict</a>
          <a href="#how">How It Works</a>
          <a href="#about">About</a>
        </div>
        <a className="f-gh" href="https://github.com/Kausainmutarwala" target="_blank" rel="noreferrer">
          {GH_SVG} View on GitHub — kausain
        </a>
        <div className="f-bottom">Created with ♥ by <strong>Kausain</strong> · AI Vision Project © 2026</div>
      </footer>

    </div>
  );
}