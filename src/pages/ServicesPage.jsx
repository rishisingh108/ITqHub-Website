import { useEffect, useRef, useState } from "react";
import { servicesData, serviceFilters } from "../servicesData";

const REQUEST_EMAIL = "info@itqhub.com";

const DURATION_OPTIONS = [
  "Less than 1 month",
  "1–3 months",
  "3–6 months",
  "6+ months",
];

// Icon components, keyed to match servicesData.iconKey.
const icons = {
  aiMl: (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="4" cy="6" r="1.6" />
      <circle cx="20" cy="6" r="1.6" />
      <circle cx="4" cy="18" r="1.6" />
      <circle cx="20" cy="18" r="1.6" />
      <path d="M9.8 10.3 5.3 7.2M14.2 10.3l4.5-3.1M9.8 13.7l-4.5 3.1M14.2 13.7l4.5 3.1" />
    </svg>
  ),
  android: (
    <svg viewBox="0 0 24 24">
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2M9 4l-1-1.5M15 4l1-1.5" />
      <circle cx="9" cy="14" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  chrome: (
    <svg viewBox="0 0 24 24">
      <path d="M10 4h5a2 2 0 0 1 2 2v3h-2a2 2 0 1 0 0 4h2v3a2 2 0 0 1-2 2h-3v-2a2 2 0 1 0-4 0v2H5a2 2 0 0 1-2-2v-5h2a2 2 0 1 0 0-4H3V6a2 2 0 0 1 2-2h3v2a2 2 0 1 0 4 0z" />
    </svg>
  ),
  marketing: (
    <svg viewBox="0 0 24 24">
      <path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1z" />
      <path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11" />
    </svg>
  ),
  flutter: (
    <svg viewBox="0 0 24 24">
      <path d="M8 3h8L9 12l7 9H8L3 12z" />
    </svg>
  ),
  gps: (
    <svg viewBox="0 0 24 24">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" />
      <path d="M8.5 9.5h2l1 3 1.5-5 1 2h1.5" />
    </svg>
  ),
  ios: (
    <svg viewBox="0 0 24 24">
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 19h3" />
    </svg>
  ),
  staffing: (
    <svg viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M15 13.5c2.5 0 4.5 2 4.5 4.6" />
    </svg>
  ),
  uiux: (
    <svg viewBox="0 0 24 24">
      <path d="M4 20l1-4.5L15.5 5 19 8.5 8.5 19z" />
      <path d="M13 7l4 4" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24">
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </svg>
  ),
};

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7" /></svg>
);

// Real ITQHub numbers, from the site's own stats.
const trustStats = [
  { value: "5,000+", label: "Students placed" },
  { value: "98%", label: "Placement rate" },
  { value: "200+", label: "Hiring partners" },
];

const emptyForm = { name: "", phNum: "", service: "", duration: "" };

export default function ServicesPage() {
  const [activeId, setActiveId] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const gridRef = useRef(null);

  // Project request form state.
  const [formOpen, setFormOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [formStatus, setFormStatus] = useState("idle"); // idle | submitting | success | error
  const formCloseBtnRef = useRef(null);
  const formLastFocusedRef = useRef(null);
  const nameInputRef = useRef(null);

  const activeService = servicesData.find((s) => s.id === activeId) || null;
  const visibleServices = servicesData.filter(
    (s) => activeFilter === "all" || s.category === activeFilter
  );

  // Scroll-reveal: fade cards in as they enter the viewport.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = gridRef.current
      ? Array.from(gridRef.current.querySelectorAll(".svc-card"))
      : [];
    if (reduced) {
      cards.forEach((c) => c.classList.add("revealed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("revealed"), i * 55);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [activeFilter]);

  const openModal = (id) => {
    lastFocusedRef.current = document.activeElement;
    setActiveId(id);
  };

  const closeModal = () => {
    setActiveId(null);
    if (lastFocusedRef.current) lastFocusedRef.current.focus();
  };

  useEffect(() => {
    if (!activeId) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  // Opens the request form. Pass a service title to lock it in (from a
  // service card), or omit it to let the person pick from the dropdown
  // (from the bottom "Have a project in mind?" banner).
  const openForm = (serviceTitle) => {
    formLastFocusedRef.current = document.activeElement;
    setFormData({ ...emptyForm, service: serviceTitle || "" });
    setFormStatus("idle");
    setActiveId(null); // close the service detail modal underneath, if open
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setFormStatus("idle");
    if (formLastFocusedRef.current) formLastFocusedRef.current.focus();
  };

  useEffect(() => {
    if (!formOpen) return;
    // Focus the name field if it's empty (service preset), otherwise the close button.
    if (formData.service) {
      nameInputRef.current?.focus();
    } else {
      formCloseBtnRef.current?.focus();
    }
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeForm();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formOpen]);

  const handleFormChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phNum.trim() || !formData.service || !formData.duration) {
      setFormStatus("error");
      return;
    }
    const name = formData.name.trim();
    const phNum = formData.phNum.trim();
    const subject = `Project request: ${formData.service}`;
    const body =
      `Name: ${name}\n` +
      `Phone Number: ${phNum}\n` +
      `Service: ${formData.service}\n` +
      `Duration: ${formData.duration}`;
    const mailtoUrl = `mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setFormStatus("success");
  };

  return (
    <div className="svc-page">
      {/* Scoped styles — kept inline with the component, no separate .css file,
          to match the rest of this codebase's CSS-in-JS approach. Anything
          needing :hover, ::before, @keyframes, or @media lives here since
          plain inline style objects can't express those. */}
      <style>{`
        .svc-page{
          --navy:#1a3c6e;
          --navy-dark:#122c52;
          --navy-light:#e8eefa;
          --gold:#f2a93b;
          --bg:#f6f8fc;
          --surface:#ffffff;
          --border:#e3e8f2;
          --text:#1a2233;
          --text-dim:#5c6579;
          --text-faint:#8b93a6;
          --error:#c0342c;
          --success:#0d9467;
          --radius:16px;
          background:var(--bg);
          color:var(--text);
          font-family:'Inter', -apple-system, sans-serif;
          line-height:1.6;
        }
        .svc-page *{box-sizing:border-box;}
        .svc-wrap{max-width:1180px; margin:0 auto; padding:0 32px;}

        .svc-hero{
          display:grid; grid-template-columns:1.1fr 0.9fr; gap:48px;
          align-items:center; padding:56px 0 72px;
        }
        .svc-eyebrow{
          font-size:13px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase;
          color:var(--navy); margin-bottom:16px; display:flex; align-items:center; gap:8px;
        }
        .svc-eyebrow::before{content:''; width:22px; height:2px; background:var(--gold); border-radius:2px;}
        .svc-hero h1{
          font-size:42px; font-weight:800; line-height:1.15; letter-spacing:-0.02em;
          color:var(--navy-dark); margin-bottom:18px;
        }
        .svc-hero h1 span{color:var(--gold);}
        .svc-hero p{color:var(--text-dim); font-size:16px; max-width:460px; margin-bottom:0;}

        .svc-stats-card{
          background:var(--surface); border:1px solid var(--border); border-radius:20px;
          padding:32px; box-shadow:0 20px 45px -20px rgba(26,60,110,0.25);
        }
        .svc-stats-card-title{font-size:13px; font-weight:600; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:20px;}
        .svc-stat-row{display:flex; align-items:center; justify-content:space-between; padding:14px 0; border-top:1px solid var(--border);}
        .svc-stat-row:first-of-type{border-top:none;}
        .svc-stat-row b{font-size:24px; font-weight:800; color:var(--navy);}
        .svc-stat-row span{font-size:13.5px; color:var(--text-dim);}

        .svc-section-head{padding:8px 0 26px; max-width:600px;}
        .svc-section-head h2{font-size:28px; font-weight:800; color:var(--navy-dark); letter-spacing:-0.015em; margin-bottom:10px;}
        .svc-section-head p{color:var(--text-dim); font-size:15px;}

        .svc-filters{display:flex; flex-wrap:wrap; gap:9px; margin-bottom:30px;}
        .svc-filter-pill{
          font-size:13px; font-weight:500; color:var(--text-dim);
          background:var(--surface); border:1px solid var(--border); border-radius:20px;
          padding:8px 16px; cursor:pointer; transition:all .18s; user-select:none;
        }
        .svc-filter-pill:hover{border-color:var(--navy); color:var(--navy);}
        .svc-filter-pill.active{background:var(--navy); border-color:var(--navy); color:#fff;}

        .svc-grid{display:grid; grid-template-columns:repeat(3, 1fr); gap:18px; padding-bottom:90px;}
        .svc-card{
          background:var(--surface); border:1px solid var(--border); border-radius:var(--radius);
          padding:26px 24px 22px; cursor:pointer; position:relative;
          box-shadow:0 2px 10px -4px rgba(26,60,110,0.08);
          transition:transform .22s ease, box-shadow .22s ease, border-color .22s ease, opacity .5s ease;
          opacity:0; transform:translateY(16px);
        }
        .svc-card.revealed{opacity:1; transform:translateY(0);}
        .svc-card:hover{transform:translateY(-4px); border-color:var(--navy); box-shadow:0 20px 40px -18px rgba(26,60,110,0.3);}
        .svc-card:focus-visible{outline:2px solid var(--navy); outline-offset:3px;}

        .svc-icon{
          width:44px; height:44px; border-radius:12px; background:var(--navy-light);
          display:flex; align-items:center; justify-content:center; margin-bottom:16px; color:var(--navy);
        }
        .svc-icon svg{width:22px; height:22px; stroke:currentColor; fill:none; stroke-width:1.6;}
        .svc-card[data-category="mobile"] .svc-icon{background:#f3ecfd; color:#7c3aed;}
        .svc-card[data-category="design"] .svc-icon{background:#fdecf3; color:#db2777;}
        .svc-card[data-category="marketing"] .svc-icon{background:#e9fbf3; color:#0d9467;}
        .svc-card[data-category="talent"] .svc-icon{background:#fef3e2; color:#c8791a;}

        .svc-card h3{font-size:16.5px; font-weight:700; color:var(--navy-dark); margin-bottom:8px; letter-spacing:-0.005em;}
        .svc-card p{color:var(--text-dim); font-size:13.5px; line-height:1.6; margin-bottom:16px;}
        .svc-tags{display:flex; flex-wrap:wrap; gap:6px;}
        .svc-tag{font-size:11px; font-weight:600; color:var(--navy); background:var(--navy-light); padding:4px 9px; border-radius:6px;}
        .svc-more{font-size:12px; font-weight:600; color:var(--navy); display:flex; align-items:center; gap:6px; margin-top:16px;}
        .svc-more svg{width:12px; height:12px; stroke:currentColor; fill:none; stroke-width:2.2; transition:transform .2s;}
        .svc-card:hover .svc-more svg{transform:translateX(3px);}

        .svc-overlay{
          position:fixed; inset:0; background:rgba(15,25,45,0.55); backdrop-filter:blur(3px);
          display:flex; align-items:center; justify-content:center; padding:24px; z-index:50;
          opacity:0; pointer-events:none; transition:opacity .2s ease;
        }
        .svc-overlay.open{opacity:1; pointer-events:auto;}
        .svc-modal{
          background:var(--surface); border-radius:22px; max-width:560px; width:100%;
          max-height:85vh; overflow-y:auto; padding:38px 38px 34px; position:relative;
          transform:translateY(14px) scale(0.97); opacity:0; transition:transform .25s ease, opacity .25s ease;
          box-shadow:0 40px 90px -20px rgba(15,25,45,0.4);
        }
        .svc-overlay.open .svc-modal{transform:translateY(0) scale(1); opacity:1;}
        .svc-modal-close{
          position:absolute; top:22px; right:22px; width:32px; height:32px; border-radius:9px;
          background:var(--bg); border:1px solid var(--border); color:var(--text-dim);
          display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all .18s;
        }
        .svc-modal-close:hover{background:var(--navy-light); color:var(--navy);}
        .svc-modal-close svg{width:15px; height:15px; stroke:currentColor; fill:none; stroke-width:1.8;}
        .svc-modal-icon{width:50px; height:50px; border-radius:13px; background:var(--navy-light); color:var(--navy); display:flex; align-items:center; justify-content:center; margin-bottom:20px;}
        .svc-modal-icon svg{width:25px; height:25px; stroke:currentColor; fill:none; stroke-width:1.5;}
        .svc-modal h3{font-size:23px; font-weight:800; color:var(--navy-dark); margin-bottom:12px;}
        .svc-modal-desc{color:var(--text-dim); font-size:14.5px; line-height:1.7; margin-bottom:24px;}
        .svc-modal-label{font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--navy); margin-bottom:12px;}
        .svc-modal-list{list-style:none; margin:0 0 26px; padding:0;}
        .svc-modal-list li{display:flex; align-items:flex-start; gap:10px; font-size:14px; color:var(--text); padding:9px 0; border-top:1px solid var(--border);}
        .svc-modal-list li:first-child{border-top:none;}
        .svc-modal-list li svg{width:14px; height:14px; stroke:#0d9467; fill:none; stroke-width:2.2; flex-shrink:0; margin-top:3px;}
        .svc-modal-footer{display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;}

        .svc-btn{
          font-weight:600; font-size:14px; padding:12px 22px; border-radius:10px; text-decoration:none;
          display:inline-flex; align-items:center; gap:8px; cursor:pointer; border:none;
          background:var(--navy); color:#fff; transition:all .18s;
        }
        .svc-btn:hover{background:var(--navy-dark); box-shadow:0 10px 24px -8px rgba(26,60,110,0.5);}
        .svc-btn:disabled{opacity:0.6; cursor:not-allowed; box-shadow:none;}

        .svc-cta{
          background:linear-gradient(120deg, var(--navy), var(--navy-dark));
          border-radius:22px; padding:48px 44px; display:flex; align-items:center; justify-content:space-between;
          margin-bottom:80px; gap:28px; flex-wrap:wrap; color:#fff;
        }
        .svc-cta h2{font-size:25px; font-weight:800; margin-bottom:8px;}
        .svc-cta p{color:rgba(255,255,255,0.75); font-size:14.5px; max-width:420px;}
        .svc-cta .svc-btn{background:var(--gold); color:#1a1200;}
        .svc-cta .svc-btn:hover{background:#e0982e; box-shadow:0 10px 24px -8px rgba(0,0,0,0.35);}
        .svc-cta-email{color:rgba(255,255,255,0.75); font-size:13px; text-decoration:none; transition:color .18s;}
        .svc-cta-email:hover{color:#fff; text-decoration:underline;}

        /* Project request form */
        .svc-form-modal{max-width:480px;}
        .svc-form-eyebrow{font-size:11px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--navy); margin-bottom:8px;}
        .svc-form-title{font-size:22px; font-weight:800; color:var(--navy-dark); margin-bottom:22px;}
        .svc-form-group{margin-bottom:18px;}
        .svc-form-label{display:block; font-size:13px; font-weight:600; color:var(--text); margin-bottom:7px;}
        .svc-form-label sup{color:var(--error); margin-left:2px;}
        .svc-form-input, .svc-form-select{
          width:100%; font-family:inherit; font-size:14.5px; color:var(--text);
          background:var(--bg); border:1px solid var(--border); border-radius:10px;
          padding:11px 13px; transition:border-color .18s, background .18s;
        }
        .svc-form-input:focus, .svc-form-select:focus{
          outline:none; border-color:var(--navy); background:var(--surface);
        }
        .svc-form-select{appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235c6579' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; background-size:16px;}
        .svc-form-row{display:grid; grid-template-columns:1fr 1fr; gap:14px;}
        .svc-form-error-text{font-size:12.5px; color:var(--error); margin-top:20px; margin-bottom:4px;}
        .svc-form-success{text-align:center; padding:12px 0 4px;}
        .svc-form-success-icon{
          width:52px; height:52px; border-radius:50%; background:#e9fbf3; color:var(--success);
          display:flex; align-items:center; justify-content:center; margin:0 auto 18px;
        }
        .svc-form-success-icon svg{width:24px; height:24px; stroke:currentColor; fill:none; stroke-width:2.4;}
        .svc-form-success h3{font-size:19px; font-weight:800; color:var(--navy-dark); margin-bottom:8px;}
        .svc-form-success p{font-size:14px; color:var(--text-dim); margin-bottom:22px;}

        @media (max-width:980px){ .svc-grid{grid-template-columns:repeat(2, 1fr);} }
        @media (max-width:860px){
          .svc-hero{grid-template-columns:1fr; padding-top:36px;}
          .svc-hero h1{font-size:32px;}
          .svc-grid{grid-template-columns:1fr;}
          .svc-cta{flex-direction:column; align-items:flex-start;}
          .svc-form-row{grid-template-columns:1fr;}
        }
        @media (prefers-reduced-motion: reduce){
          .svc-card{opacity:1 !important; transform:none !important;}
        }
      `}</style>

      <div className="svc-wrap">
        <section className="svc-hero">
          <div>
            <div className="svc-eyebrow">What we build</div>
            <h1>
              Ten disciplines, one <span>engineering team</span>.
            </h1>
            <p>
              ITQHub runs on the same skills we train. Every service below is
              built and delivered by developers who came up through our own
              program, reviewed by senior engineers before it ships.
            </p>
          </div>

          <div className="svc-stats-card">
            <div className="svc-stats-card-title">Why teams work with us</div>
            {trustStats.map((s) => (
              <div className="svc-stat-row" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="services">
          <div className="svc-section-head">
            <h2>Services</h2>
            <p>
              Pick a discipline, or bring a project that spans several. Every
              engagement gets a scoped plan before a line of code is written.
            </p>
          </div>

          <div className="svc-filters">
            {serviceFilters.map((f) => (
              <div
                key={f.id}
                className={`svc-filter-pill${activeFilter === f.id ? " active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </div>
            ))}
          </div>

          <div className="svc-grid" ref={gridRef}>
            {visibleServices.map((s) => (
              <div
                key={s.id}
                className="svc-card"
                data-category={s.category}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${s.title}`}
                onClick={() => openModal(s.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(s.id);
                  }
                }}
              >
                <div className="svc-icon">{icons[s.iconKey]}</div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <div className="svc-tags">
                  {s.tags.slice(0, 3).map((t) => (
                    <span className="svc-tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="svc-more">
                  View details <ArrowIcon />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="svc-cta" id="contact">
          <div>
            <h2>Have a project in mind?</h2>
            <p>
              Tell us what you're building and which service fits. We'll come
              back with a scope and a timeline, not a sales call.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
            <button type="button" className="svc-btn" onClick={() => openForm()}>
              Start a project
            </button>
            <a href={`mailto:${REQUEST_EMAIL}`} className="svc-cta-email">
              {REQUEST_EMAIL}
            </a>
          </div>
        </section>
      </div>

      {/* Service detail modal */}
      <div
        className={`svc-overlay${activeId ? " open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        {activeService && (
          <div className="svc-modal" role="dialog" aria-modal="true" aria-labelledby="svc-modal-title">
            <div
              className="svc-modal-close"
              role="button"
              aria-label="Close"
              tabIndex={0}
              ref={closeBtnRef}
              onClick={closeModal}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") closeModal();
              }}
            >
              <CloseIcon />
            </div>
            <div className="svc-modal-icon">{icons[activeService.iconKey]}</div>
            <h3 id="svc-modal-title">{activeService.title}</h3>
            <p className="svc-modal-desc">{activeService.desc}</p>
            <div className="svc-modal-label">What's included</div>
            <ul className="svc-modal-list">
              {activeService.items.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="svc-modal-footer">
              <div className="svc-tags">
                {activeService.tags.map((t) => (
                  <span className="svc-tag" key={t}>{t}</span>
                ))}
              </div>
              <button
                type="button"
                className="svc-btn"
                onClick={() => openForm(activeService.title)}
              >
                Start a project
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Project request form modal */}
      <div
        className={`svc-overlay${formOpen ? " open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeForm();
        }}
      >
        {formOpen && (
          <div
            className="svc-modal svc-form-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="svc-form-title"
          >
            <div
              className="svc-modal-close"
              role="button"
              aria-label="Close"
              tabIndex={0}
              ref={formCloseBtnRef}
              onClick={closeForm}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") closeForm();
              }}
            >
              <CloseIcon />
            </div>

            {formStatus === "success" ? (
              <div className="svc-form-success">
                <div className="svc-form-success-icon">
                  <CheckIcon />
                </div>
                <h3>Almost there</h3>
                <p>Your email app should now be open with the request filled in — hit send there to reach us at {REQUEST_EMAIL}.</p>
                <button type="button" className="svc-btn" onClick={closeForm}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="svc-form-eyebrow">Project request</div>
                <h3 id="svc-form-title" className="svc-form-title">
                  Tell us about your project
                </h3>
                <form onSubmit={handleFormSubmit} noValidate>
                  <div className="svc-form-group">
                    <label className="svc-form-label" htmlFor="svc-form-name">
                      Name<sup>*</sup>
                    </label>
                    <input
                      id="svc-form-name"
                      ref={nameInputRef}
                      className="svc-form-input"
                      type="text"
                      value={formData.name}
                      onChange={handleFormChange("name")}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="svc-form-group">
                    <label className="svc-form-label" htmlFor="svc-form-phone">
                      Phone Number<sup>*</sup>
                    </label>
                    <input
                      id="svc-form-phone"
                      className="svc-form-input"
                      type="tel"
                      value={formData.phNum}
                      onChange={handleFormChange("phNum")}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>

                  <div className="svc-form-row">
                    <div className="svc-form-group">
                      <label className="svc-form-label" htmlFor="svc-form-service">
                        Service<sup>*</sup>
                      </label>
                      <select
                        id="svc-form-service"
                        className="svc-form-select"
                        value={formData.service}
                        onChange={handleFormChange("service")}
                        required
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {servicesData.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="svc-form-group">
                      <label className="svc-form-label" htmlFor="svc-form-duration">
                        Duration<sup>*</sup>
                      </label>
                      <select
                        id="svc-form-duration"
                        className="svc-form-select"
                        value={formData.duration}
                        onChange={handleFormChange("duration")}
                        required
                      >
                        <option value="" disabled>
                          Select duration
                        </option>
                        {DURATION_OPTIONS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {formStatus === "error" && (
                    <div className="svc-form-error-text">
                      Please fill in all fields before submitting.
                    </div>
                  )}

                  <div className="svc-modal-footer" style={{ marginTop: 22, justifyContent: "flex-end" }}>
                    <button type="submit" className="svc-btn">
                      Submit Request
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}