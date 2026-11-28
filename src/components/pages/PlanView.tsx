"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "@phosphor-icons/react";
import { HELP_OPTIONS, HOSPITALS } from "@/data/site-data";
import { ClosingBand } from "@/components/ClosingBand";

const STEPS = [
  "Your needs",
  "Travel context",
  "Contact details",
  "Review and finish",
] as const;

type FormState = {
  help: string;
  hospital: string;
  city: string;
  family: string;
  travel: string;
  name: string;
  phone: string;
  method: string;
  time: string;
  consent: boolean;
};

const INITIAL_STATE: FormState = {
  help: "",
  hospital: "",
  city: "",
  family: "Not decided",
  travel: "",
  name: "",
  phone: "",
  method: "Phone call",
  time: "Morning",
  consent: false,
};

export function PlanView({
  initialHelp = "",
  initialHospital = "",
}: {
  initialHelp?: string;
  initialHospital?: string;
}) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_STATE,
    help: HELP_OPTIONS.some((o) => o.value === initialHelp) ? initialHelp : "",
    hospital: HOSPITALS.some((h) => h.slug === initialHospital)
      ? initialHospital
      : "",
  }));
  const [error, setError] = useState("");
  const [finished, setFinished] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const validateCurrentStep = () => {
    if (step === 0 && !form.help) {
      setError("Please choose what you would like help with to continue.");
      return false;
    }
    if (step === 1 && !form.city.trim()) {
      setError("Please enter your departure city in Bangladesh.");
      return false;
    }
    if (step === 2) {
      if (!form.name.trim()) {
        setError("Please enter your name.");
        return false;
      }
      if (!/^[+0-9() .-]{7,24}$/.test(form.phone.trim())) {
        setError(
          "Please enter a valid phone number including country code (7 to 24 characters).",
        );
        return false;
      }
      if (!form.consent) {
        setError("Please confirm the contact agreement to preview the summary.");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setError("");
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setFinished(true);
    }
  };

  const helpLabel =
    HELP_OPTIONS.find((o) => o.value === form.help)?.label ?? "Not selected";
  const hospitalLabel =
    HOSPITALS.find((h) => h.slug === form.hospital)?.name ??
    "Need help exploring options";

  const progressPct = finished ? 100 : ((step + 1) / STEPS.length) * 100;

  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Let us help you plan your visit.</h1>
          <p className="lead">
            Follow four short steps to outline your enquiry. This design preview
            does not transmit or store your details.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container planner-grid">
          <aside>
            <h2>One step at a time.</h2>
            <p style={{ marginTop: 10 }}>
              No hospital chosen yet? Start with what you know and we will help
              narrow down options.
            </p>

            <ol className="planner-steps" aria-label="Enquiry steps">
              {STEPS.map((label, idx) => {
                const isDone = finished || idx < step;
                const isActive = !finished && idx === step;
                return (
                  <li
                    key={label}
                    className={`planner-step${isActive ? " active" : ""}${
                      isDone ? " done" : ""
                    }`}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className="planner-step-num tabular">
                      {isDone ? (
                        <Check size={14} weight="bold" aria-hidden="true" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ol>

            <p className="caption">
              Use sample details in this preview. Do not enter medical reports
              or sensitive health records in this form.
            </p>
          </aside>

          <div className="form-card">
            <div className="progress-track" aria-hidden="true">
              <motion.div
                className="progress-fill"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.25,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>

            {finished ? (
              <div aria-live="polite">
                <h2>Your preview outline is ready.</h2>
                <p style={{ marginTop: 10 }}>
                  No details have been sent or saved. When the live service
                  launches, a MediConnect coordinator will review your enquiry
                  during service hours and discuss next steps.
                </p>
                <p className="caption">
                  An enquiry starts a conversation. It is not a confirmed
                  hospital appointment.
                </p>
                <div className="actions-row" style={{ marginTop: 24 }}>
                  <Link className="btn btn-primary" href="/hospitals">
                    Explore Hospitals
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setFinished(false);
                      setStep(0);
                    }}
                  >
                    Edit preview outline
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleNext();
                }}
              >
                <p
                  className="tabular"
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--accent)",
                    marginBottom: 8,
                  }}
                >
                  Step {step + 1} of {STEPS.length}
                </p>

                {step === 0 ? (
                  <div>
                    <h2>How can we help?</h2>
                    <div className="form-stack">
                      <div className="field-group">
                        <label className="field-label" htmlFor="plan-help">
                          Help needed
                        </label>
                        <select
                          id="plan-help"
                          className="field-select"
                          value={form.help}
                          onChange={(e) => updateField("help", e.target.value)}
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
                        <label className="field-label" htmlFor="plan-hospital">
                          Hospital preference
                          <span className="field-optional">Optional</span>
                        </label>
                        <select
                          id="plan-hospital"
                          className="field-select"
                          value={form.hospital}
                          onChange={(e) =>
                            updateField("hospital", e.target.value)
                          }
                        >
                          <option value="">I need help exploring options</option>
                          {HOSPITALS.map((h) => (
                            <option key={h.slug} value={h.slug}>
                              {h.name}
                            </option>
                          ))}
                        </select>
                        <span className="field-helper">
                          An enquiry starts a conversation. It is not a
                          confirmed hospital booking.
                        </span>
                      </div>
                    </div>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div>
                    <h2>A little about your visit.</h2>
                    <div className="form-stack">
                      <div className="field-group">
                        <label className="field-label" htmlFor="plan-city">
                          Departure city
                        </label>
                        <input
                          id="plan-city"
                          type="text"
                          className="field-input"
                          placeholder="e.g. Dhaka or Chattogram"
                          maxLength={80}
                          value={form.city}
                          onChange={(e) => updateField("city", e.target.value)}
                          required
                        />
                      </div>

                      <div className="field-group">
                        <label className="field-label" htmlFor="plan-family">
                          Accompanying family
                        </label>
                        <select
                          id="plan-family"
                          className="field-select"
                          value={form.family}
                          onChange={(e) => updateField("family", e.target.value)}
                        >
                          <option value="Not decided">Not decided</option>
                          <option value="Travelling alone">
                            Travelling alone
                          </option>
                          <option value="1 person">1 person</option>
                          <option value="2 people">2 people</option>
                          <option value="3 or more people">
                            3 or more people
                          </option>
                        </select>
                      </div>

                      <div className="field-group">
                        <label className="field-label" htmlFor="plan-travel">
                          Preferred travel period
                          <span className="field-optional">Optional</span>
                        </label>
                        <input
                          id="plan-travel"
                          type="text"
                          className="field-input"
                          placeholder="e.g. January, or not decided"
                          maxLength={80}
                          value={form.travel}
                          onChange={(e) => updateField("travel", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ) : null}

                {step === 2 ? (
                  <div>
                    <h2>How should we reach you?</h2>
                    <div className="form-stack">
                      <div className="field-group">
                        <label className="field-label" htmlFor="plan-name">
                          Your name
                        </label>
                        <input
                          id="plan-name"
                          type="text"
                          autoComplete="name"
                          className="field-input"
                          maxLength={100}
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          required
                        />
                      </div>

                      <div className="field-group">
                        <label className="field-label" htmlFor="plan-phone">
                          Phone number
                        </label>
                        <input
                          id="plan-phone"
                          type="tel"
                          autoComplete="tel"
                          className="field-input"
                          placeholder="Include country code, e.g. +880 17..."
                          value={form.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-two-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="plan-method">
                            Preferred contact
                          </label>
                          <select
                            id="plan-method"
                            className="field-select"
                            value={form.method}
                            onChange={(e) =>
                              updateField("method", e.target.value)
                            }
                          >
                            <option value="Phone call">Phone call</option>
                            <option value="WhatsApp">WhatsApp</option>
                          </select>
                        </div>

                        <div className="field-group">
                          <label className="field-label" htmlFor="plan-time">
                            Convenient time
                          </label>
                          <select
                            id="plan-time"
                            className="field-select"
                            value={form.time}
                            onChange={(e) => updateField("time", e.target.value)}
                          >
                            <option value="Morning">Morning</option>
                            <option value="Afternoon">Afternoon</option>
                            <option value="Evening">Evening</option>
                          </select>
                        </div>
                      </div>

                      <label className="consent-row">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) =>
                            updateField("consent", e.target.checked)
                          }
                        />
                        <span>
                          I agree to be contacted about my enquiry when this
                          service is live.
                        </span>
                      </label>
                    </div>
                  </div>
                ) : null}

                {step === 3 ? (
                  <div>
                    <h2>Review your visit outline.</h2>
                    <p>
                      Check the details below. You can go back to correct
                      anything before finishing.
                    </p>
                    <dl className="review-dl">
                      <div>
                        <dt>Help needed</dt>
                        <dd>{helpLabel}</dd>
                      </div>
                      <div>
                        <dt>Hospital</dt>
                        <dd>{hospitalLabel}</dd>
                      </div>
                      <div>
                        <dt>Departure city</dt>
                        <dd>{form.city || "Not specified"}</dd>
                      </div>
                      <div>
                        <dt>Accompanying family</dt>
                        <dd>{form.family}</dd>
                      </div>
                      <div>
                        <dt>Preferred travel period</dt>
                        <dd>{form.travel.trim() || "Not decided"}</dd>
                      </div>
                      <div>
                        <dt>Name</dt>
                        <dd>{form.name}</dd>
                      </div>
                      <div>
                        <dt>Phone</dt>
                        <dd className="tabular">{form.phone}</dd>
                      </div>
                      <div>
                        <dt>Preferred contact</dt>
                        <dd>
                          {form.method}, {form.time}
                        </dd>
                      </div>
                    </dl>
                    <p className="caption">
                      Preview only. Finishing this form will not send an
                      enquiry, book an appointment or store your details.
                    </p>
                  </div>
                ) : null}

                {error ? (
                  <p className="field-error" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="form-nav">
                  {step > 0 ? (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setError("");
                        setStep((s) => s - 1);
                      }}
                    >
                      <ArrowLeft size={16} weight="regular" aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  <button type="submit" className="btn btn-primary">
                    {step === STEPS.length - 1 ? (
                      <>
                        Finish preview
                        <ArrowUpRight
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
