"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ChatCircleText,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { HELP_OPTIONS, OFFICES } from "@/data/site-data";
import { usePreviewControls } from "@/components/SiteShell";
import { ClosingBand } from "@/components/ClosingBand";

export function ContactView() {
  const { openChat, openContactDialog } = usePreviewControls();

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [help, setHelp] = useState("");
  const [time, setTime] = useState("Morning");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !help) {
      setError("Please fill in your name, city and the help you need.");
      return;
    }
    if (!/^[+0-9() .-]{7,24}$/.test(phone.trim())) {
      setError("Please enter a valid phone number including country code.");
      return;
    }
    if (!consent) {
      setError("Please confirm the contact agreement to preview a callback.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Close to home. Ready for your questions.</h1>
          <p className="lead">
            Use the callback form for a quick conversation, or explore our
            planned contact channels and offices in Bangladesh.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container planner-grid">
          <aside>
            <h2>Choose what works for you.</h2>
            <div className="actions-row" style={{ marginTop: 20 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => openContactDialog("Call us")}
              >
                <Phone size={16} weight="regular" aria-hidden="true" />
                Call us
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => openContactDialog("WhatsApp")}
              >
                <WhatsappLogo size={16} weight="regular" aria-hidden="true" />
                WhatsApp
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={openChat}
              >
                <ChatCircleText size={16} weight="regular" aria-hidden="true" />
                Live chat
              </button>
            </div>
            <p className="caption">
              Contact channels are shown for preview. Official numbers and
              staffed chat will be connected before launch.
            </p>

            <div
              style={{
                marginTop: 28,
                paddingTop: 24,
                borderTop: "1px solid var(--border)",
              }}
            >
              <h3>Our locations</h3>
              <ul className="check-list" style={{ marginTop: 12 }}>
                {OFFICES.map((office) => (
                  <li key={office.city}>
                    <strong>{office.city}</strong>
                  </li>
                ))}
              </ul>
              <p className="caption">
                Visits by prior arrangement. Exact street addresses and map
                links will be added before launch.
              </p>
            </div>
          </aside>

          <form className="form-card" noValidate onSubmit={handleSubmit}>
            <h2>Request a Callback</h2>
            <p>
              Try the callback form using sample details. Nothing is sent or
              stored.
            </p>

            <div className="form-stack">
              <div className="field-group">
                <label className="field-label" htmlFor="cb-name">
                  Your name
                </label>
                <input
                  id="cb-name"
                  type="text"
                  autoComplete="name"
                  className="field-input"
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-two-col">
                <div className="field-group">
                  <label className="field-label" htmlFor="cb-city">
                    City
                  </label>
                  <input
                    id="cb-city"
                    type="text"
                    className="field-input"
                    placeholder="e.g. Dhaka"
                    maxLength={80}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="cb-phone">
                    Phone number
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    autoComplete="tel"
                    className="field-input"
                    placeholder="+880 17..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="cb-help">
                  Help needed
                </label>
                <select
                  id="cb-help"
                  className="field-select"
                  value={help}
                  onChange={(e) => setHelp(e.target.value)}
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

              <div className="field-group">
                <label className="field-label" htmlFor="cb-time">
                  Convenient time
                </label>
                <select
                  id="cb-time"
                  className="field-select"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                >
                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>

              <label className="consent-row">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  I agree to be contacted about my enquiry when this service is
                  live.
                </span>
              </label>
            </div>

            {error ? (
              <p className="field-error" role="alert">
                {error}
              </p>
            ) : null}

            {submitted ? (
              <p className="field-success" role="status">
                Preview callback recorded locally for {name.trim()} ({time}). No
                data was transmitted or stored.
              </p>
            ) : null}

            <div className="form-nav">
              <button className="btn btn-primary" type="submit">
                Request a Callback
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
