"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Buildings,
  CalendarPlus,
  Check,
  ClipboardText,
  Compass,
  Heartbeat,
  MapPin,
  Plus,
  ShieldCheck,
  Stethoscope,
  UsersThree,
} from "@phosphor-icons/react";
import {
  COST_BUCKETS,
  HELP_OPTIONS,
  HOME_FAQS,
  HOSPITALS,
  OFFICES,
  type HelpOptionValue,
} from "@/data/site-data";
import { JourneyExplorer } from "@/components/JourneyExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBand } from "@/components/ClosingBand";

const HOME_NEEDS = [
  ...HELP_OPTIONS.filter((o) => o.featuredOnHome),
  HELP_OPTIONS.find((o) => o.value === "stay")!,
];

function NeedIcon({ value }: { value: HelpOptionValue }) {
  switch (value) {
    case "appointment":
      return <CalendarPlus size={22} weight="regular" aria-hidden="true" />;
    case "second-opinion":
      return <Stethoscope size={22} weight="regular" aria-hidden="true" />;
    case "treatment":
      return <ClipboardText size={22} weight="regular" aria-hidden="true" />;
    case "checkup":
      return <Heartbeat size={22} weight="regular" aria-hidden="true" />;
    case "stay":
      return <Buildings size={22} weight="regular" aria-hidden="true" />;
    default:
      return <Compass size={22} weight="regular" aria-hidden="true" />;
  }
}

export function HomeView() {
  const [activeHospitalIdx, setActiveHospitalIdx] = useState(0);
  const [cbName, setCbName] = useState("");
  const [cbCity, setCbCity] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbHelp, setCbHelp] = useState("");
  const [cbTime, setCbTime] = useState("Morning");
  const [cbConsent, setCbConsent] = useState(false);
  const [cbError, setCbError] = useState("");
  const [cbSuccess, setCbSuccess] = useState(false);

  const activeHospital = HOSPITALS[activeHospitalIdx];

  const handleQuickCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cbName.trim() || !cbCity.trim() || !cbHelp) {
      setCbError("Please enter your name, city and the help you need.");
      return;
    }
    if (!/^[+0-9() .-]{7,24}$/.test(cbPhone.trim())) {
      setCbError("Please enter a valid phone number including country code.");
      return;
    }
    if (!cbConsent) {
      setCbError("Please confirm the contact agreement to preview a callback.");
      return;
    }
    setCbError("");
    setCbSuccess(true);
  };

  return (
    <main id="main">
      {/* 1. Full-Bleed Photographic Hero Banner (Ref 1 CarePlus) */}
      <section className="hero-wrap">
        <div className="container">
          <div className="hero-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/care.webp"
              alt="Illustrative care coordination conversation for patients and families travelling from Bangladesh to Malaysia"
              className="hero-bg-photo"
              loading="eager"
            />
            <div className="hero-scrim" aria-hidden="true" />

            <div className="hero-top">
              <h1>
                <span className="hero-line">Medical care in Malaysia.</span>
                <span className="hero-line hero-soft">
                  Support from Bangladesh.
                </span>
              </h1>
            </div>

            <div className="hero-bottom-row">
              <a href="#journey-overview" className="hero-route-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/glass-city.webp"
                  alt="Illustrative Kuala Lumpur skyline"
                  className="hero-route-thumb"
                  loading="eager"
                />
                <div className="hero-route-meta">
                  <strong>Dhaka &amp; Chattogram to Kuala Lumpur</strong>
                  <span>4 coordinated stages from enquiry to return</span>
                </div>
              </a>

              <div className="hero-cta-block">
                <p>
                  We coordinate hospital appointments, treatment estimates, visa
                  preparation, airport pickup and nearby family stays.
                </p>
                <div className="actions-row">
                  <Link className="btn btn-primary" href="/plan">
                    <span>Plan My Visit</span>
                    <span className="btn-badge" aria-hidden="true">
                      <ArrowUpRight size={15} weight="bold" />
                    </span>
                  </Link>
                  <Link className="btn btn-glass-light" href="/hospitals">
                    <span>Explore Hospitals</span>
                    <span className="btn-badge" aria-hidden="true">
                      <ArrowUpRight size={15} weight="bold" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-footnote">
            <span>
              Clinical decisions and confirmations always remain with the
              treating hospital in Malaysia.
            </span>
            <span>Illustrative care scene</span>
          </div>
        </div>
      </section>

      {/* 2. Editorial Statement + 3-Photo Staggered Collage (Ref 1 + Ref 4) */}
      <section className="section">
        <div className="container editorial-split">
          <div>
            <h2>Clear roles from the first conversation.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Choosing care abroad brings practical questions. MediConnect
              coordinates hospital enquiries, estimates, travel documents and
              family stays while the hospital confirms your medical care.
            </p>

            <div className="editorial-facts">
              <div className="fact-item">
                <strong className="tabular">4</strong>
                <span>Malaysian hospitals profiled</span>
              </div>
              <div className="fact-item">
                <strong className="tabular">4</strong>
                <span>Coordinated travel stages</span>
              </div>
              <div className="fact-item">
                <strong className="tabular">3</strong>
                <span>Bangladesh office cities</span>
              </div>
            </div>

            <div className="actions-row" style={{ marginTop: 28 }}>
              <Link className="btn btn-primary" href="/services">
                <span>Our Services</span>
                <span className="btn-badge" aria-hidden="true">
                  <ArrowUpRight size={15} weight="bold" />
                </span>
              </Link>
              <Link className="inline-link" href="/about">
                Meet MediConnect
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div>
            <div className="stagger-collage">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/clinical.webp"
                  alt="Illustrative consultation and nursing attention"
                  loading="lazy"
                />
              </figure>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/technology.webp"
                  alt="Illustrative modern hospital diagnostic equipment"
                  loading="lazy"
                />
              </figure>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/recovery.webp"
                  alt="Illustrative patient resting comfortably with family"
                  loading="lazy"
                />
              </figure>
            </div>
            <p className="caption">
              AI-created illustrative scenes. They do not depict a named
              hospital, actual patients or clinical outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Support for Every Need (Ref 2 Doctify Highlight Card Grid) */}
      <section className="section section-band">
        <div className="container">
          <div className="section-head centered">
            <h2>What would you like help with?</h2>
            <p>
              Choose the starting point closest to your situation. We carry your
              selection directly into the visit planner.
            </p>
          </div>

          <div className="needs-grid">
            {HOME_NEEDS.map((need, idx) => {
              const isFeatured = idx === 0;
              return (
                <Link
                  key={need.value}
                  href={`/plan?help=${need.value}`}
                  className={`need-card${isFeatured ? " featured" : ""}`}
                >
                  <span className="need-icon-badge">
                    <NeedIcon value={need.value} />
                  </span>
                  <h3>{need.label}</h3>
                  <p>{need.shortDesc}</p>
                  <span className="need-link">
                    Start this enquiry
                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Deep Navy Interactive Hospital Showcase (Ref 3 Contrast Section) */}
      <section className="navy-showcase">
        <div className="container navy-grid">
          <div>
            <h2>Explore hospitals in Malaysia.</h2>
            <p style={{ marginTop: 12 }}>
              Review four Malaysian hospitals, their care areas and official
              international patient routes before requesting an appointment.
            </p>

            <div className="hospital-accordion">
              {HOSPITALS.map((hospital, idx) => {
                const isOpen = idx === activeHospitalIdx;
                return (
                  <div key={hospital.slug} className="hospital-acc-item">
                    <button
                      type="button"
                      className="hospital-acc-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setActiveHospitalIdx(idx)}
                    >
                      <span>{hospital.name}</span>
                      <Plus
                        size={18}
                        weight="regular"
                        style={{
                          transform: isOpen ? "rotate(45deg)" : "none",
                          transition: "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)",
                          flexShrink: 0,
                        }}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen ? (
                      <div className="hospital-acc-body">
                        <p>{hospital.summary}</p>
                        <div className="navy-tags">
                          {hospital.careAreas.map((area) => (
                            <span key={area} className="navy-tag">
                              {area}
                            </span>
                          ))}
                        </div>
                        <div className="actions-row">
                          <Link
                            className="btn btn-on-dark"
                            href={hospital.route}
                          >
                            <span>View Hospital</span>
                            <span className="btn-badge" aria-hidden="true">
                              <ArrowUpRight size={15} weight="bold" />
                            </span>
                          </Link>
                          <Link
                            className="btn btn-glass-light btn-plain"
                            href={`/plan?hospital=${hospital.slug}&help=appointment`}
                          >
                            Ask About an Appointment
                          </Link>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="navy-media-col">
            <figure className="navy-photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/glass-city.webp"
                alt="Illustrative Kuala Lumpur architectural view"
                loading="lazy"
              />
              <figcaption className="navy-photo-caption">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <MapPin size={15} weight="regular" aria-hidden="true" />
                  {activeHospital.name}, {activeHospital.area}
                </span>
                <Link
                  href="/hospitals"
                  style={{ color: "#8ee0f2", fontWeight: 600 }}
                >
                  All hospitals
                </Link>
              </figcaption>
            </figure>

            <div className="navy-mini-grid">
              <div className="navy-mini-card">
                <ShieldCheck size={20} color="#8ee0f2" aria-hidden="true" />
                <strong>Hospital-confirmed</strong>
                <span>Specialists and appointments confirmed directly.</span>
              </div>
              <div className="navy-mini-card">
                <UsersThree size={20} color="#8ee0f2" aria-hidden="true" />
                <strong>International desk</strong>
                <span>Enquiry and report-review routes clearly explained.</span>
              </div>
              <div className="navy-mini-card">
                <ClipboardText size={20} color="#8ee0f2" aria-hidden="true" />
                <strong>No implied tie-up</strong>
                <span>Profiles are for exploration, not claimed partnerships.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive 4-Stage Patient Journey (Ref 3 Steps) */}
      <section id="journey-overview" className="section">
        <div className="container">
          <div className="section-head-row">
            <div className="section-head">
              <h2>Support before you travel and after you arrive.</h2>
              <p>
                Follow the four stages of a coordinated visit from Bangladesh to
                Malaysia and back home.
              </p>
            </div>
            <Link className="inline-link" href="/journey">
              See Your Journey
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <JourneyExplorer idPrefix="home-journey" />
        </div>
      </section>

      {/* 6. Soft Sky-Blue Family & Stay Feature Band (Ref 4) */}
      <section className="section-tight">
        <div className="container">
          <div className="sky-band">
            <div className="sky-grid">
              <div className="sky-photo-stack">
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/stay.webp"
                    alt="Illustrative family accommodation near a hospital in Kuala Lumpur"
                    loading="lazy"
                  />
                  <figcaption>Illustrative nearby stay</figcaption>
                </figure>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/arrival.webp"
                    alt="Illustrative airport pickup welcome at Kuala Lumpur"
                    loading="lazy"
                  />
                  <figcaption>Illustrative airport arrival</figcaption>
                </figure>
              </div>

              <div>
                <h2>Make room for the people beside you.</h2>
                <p className="lead" style={{ marginTop: 14 }}>
                  Accompanying family members manage everyday logistics while
                  you focus on care. We help plan stays, transfers and practical
                  comforts together.
                </p>
                <ul className="check-list">
                  <li>
                    <Check size={17} weight="bold" aria-hidden="true" />
                    <span>
                      Nearby accommodation options matched to hospital location
                      and family size
                    </span>
                  </li>
                  <li>
                    <Check size={17} weight="bold" aria-hidden="true" />
                    <span>
                      Pre-agreed KLIA airport pickup and local hospital
                      transfers
                    </span>
                  </li>
                  <li>
                    <Check size={17} weight="bold" aria-hidden="true" />
                    <span>
                      Guidance on halal food, prayer spaces and language help
                    </span>
                  </li>
                </ul>
                <div className="actions-row" style={{ marginTop: 28 }}>
                  <Link className="btn btn-primary" href="/why-malaysia">
                    <span>Why Malaysia</span>
                    <span className="btn-badge" aria-hidden="true">
                      <ArrowUpRight size={15} weight="bold" />
                    </span>
                  </Link>
                  <Link className="btn btn-secondary btn-plain" href="/services">
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Costs & Inline Callback Split (Ref 1 + Ref 4) */}
      <section className="section">
        <div className="container callback-split">
          <div className="teal-info-card">
            <div>
              <h2>Understand costs before you confirm.</h2>
              <p style={{ marginTop: 12 }}>
                We separate hospital estimates, travel and stay, and
                coordination fees so you always know who issues each quote.
              </p>

              <div className="cost-mini-list">
                {COST_BUCKETS.map((bucket) => (
                  <div key={bucket.id} className="cost-mini-item">
                    <strong>{bucket.title}</strong>
                    <span>{bucket.whoIssues}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontSize: "0.86rem", marginBottom: 10 }}>
                Start in Bangladesh (office visits by prior arrangement):
              </p>
              <div className="office-strip-inline">
                {OFFICES.map((office) => (
                  <span key={office.city} className="office-pill">
                    {office.city}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 18 }}>
                <Link
                  className="inline-link"
                  href="/costs"
                  style={{ color: "#ffffff" }}
                >
                  Read full Costs and Planning guide
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <form
            className="form-card"
            noValidate
            onSubmit={handleQuickCallback}
          >
            <h2>Request a Callback</h2>
            <p>
              Prefer a short phone call before using the full planner? Try the
              preview form below with sample details.
            </p>

            <div className="form-stack">
              <div className="form-two-col">
                <div className="field-group">
                  <label className="field-label" htmlFor="home-cb-name">
                    Your name
                  </label>
                  <input
                    id="home-cb-name"
                    type="text"
                    className="field-input"
                    placeholder="Sample name"
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    required
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="home-cb-city">
                    City in Bangladesh
                  </label>
                  <input
                    id="home-cb-city"
                    type="text"
                    className="field-input"
                    placeholder="e.g. Dhaka or Chattogram"
                    value={cbCity}
                    onChange={(e) => setCbCity(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-two-col">
                <div className="field-group">
                  <label className="field-label" htmlFor="home-cb-phone">
                    Phone number
                  </label>
                  <input
                    id="home-cb-phone"
                    type="tel"
                    className="field-input"
                    placeholder="+880 17..."
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="field-group">
                  <label className="field-label" htmlFor="home-cb-time">
                    Convenient time
                  </label>
                  <select
                    id="home-cb-time"
                    className="field-select"
                    value={cbTime}
                    onChange={(e) => setCbTime(e.target.value)}
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="home-cb-help">
                  How can we help?
                </label>
                <select
                  id="home-cb-help"
                  className="field-select"
                  value={cbHelp}
                  onChange={(e) => setCbHelp(e.target.value)}
                  required
                >
                  <option value="">Choose a starting point</option>
                  {HELP_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="consent-row">
                <input
                  type="checkbox"
                  checked={cbConsent}
                  onChange={(e) => setCbConsent(e.target.checked)}
                />
                <span>
                  I agree to be contacted about my enquiry when this service is
                  live. (Preview only; nothing is sent.)
                </span>
              </label>
            </div>

            {cbError ? (
              <p className="field-error" role="alert">
                {cbError}
              </p>
            ) : null}

            {cbSuccess ? (
              <p className="field-success" role="status">
                Preview callback recorded locally for {cbName.trim()} ({cbTime}
                ). No data was transmitted.
              </p>
            ) : null}

            <div className="form-nav">
              <button className="btn btn-primary" type="submit">
                <span>Request a Callback</span>
                <span className="btn-badge" aria-hidden="true">
                  <ArrowUpRight size={15} weight="bold" />
                </span>
              </button>
              <Link className="inline-link" href="/plan">
                Use 4-step planner
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </form>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section section-band">
        <div className="container-narrow">
          <div className="section-head">
            <h2>Common questions before you begin.</h2>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
