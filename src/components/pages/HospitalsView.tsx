"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin } from "@phosphor-icons/react";
import { HOSPITALS } from "@/data/site-data";
import { ClosingBand } from "@/components/ClosingBand";

export function HospitalsView() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All locations");

  const filtered = HOSPITALS.filter((hospital) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      hospital.name.toLowerCase().includes(q) ||
      hospital.city.toLowerCase().includes(q) ||
      hospital.careAreas.some((area) => area.toLowerCase().includes(q));
    const matchesCity = city === "All locations" || hospital.city === city;
    return matchesQuery && matchesCity;
  });

  const resetFilters = () => {
    setQuery("");
    setCity("All locations");
  };

  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Explore hospitals in Malaysia.</h1>
          <p className="lead">
            Learn about each hospital, its care areas, international patient
            support and practical details for planning your visit.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="field-group">
              <label className="field-label" htmlFor="hospital-search">
                Search by hospital or care area
              </label>
              <input
                id="hospital-search"
                type="search"
                className="field-input"
                placeholder="e.g. Sunway, Cardiology, Oncology"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="hospital-city">
                Location
              </label>
              <select
                id="hospital-city"
                className="field-select"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="All locations">All locations</option>
                <option value="Kuala Lumpur">Kuala Lumpur</option>
                <option value="Sunway City">Sunway City</option>
              </select>
            </div>

            <div
              className="tabular"
              aria-live="polite"
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "var(--ink-secondary)",
                paddingBottom: 10,
              }}
            >
              {filtered.length} hospital{filtered.length === 1 ? "" : "s"}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="hospital-bento">
              {filtered.map((hospital) => (
                <article key={hospital.slug} className="hospital-card">
                  <Link
                    href={hospital.route}
                    className={`hospital-banner ${hospital.tone}`}
                    aria-label={`View ${hospital.name}`}
                  >
                    <span className="hospital-monogram">
                      {hospital.monogram}
                    </span>
                    <span className="hospital-loc">
                      <MapPin size={15} weight="regular" aria-hidden="true" />
                      {hospital.area}
                    </span>
                  </Link>
                  <div className="hospital-body">
                    <h3>
                      <Link href={hospital.route}>{hospital.name}</Link>
                    </h3>
                    <p>{hospital.summary}</p>
                    <div className="hospital-areas">
                      {hospital.careAreas.map((area) => (
                        <span key={area} className="area-tag">
                          {area}
                        </span>
                      ))}
                    </div>
                    <div className="hospital-footer">
                      <Link className="inline-link" href={hospital.route}>
                        View Hospital
                        <ArrowRight
                          size={15}
                          weight="regular"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        className="inline-link"
                        href={`/plan?hospital=${hospital.slug}&help=appointment`}
                      >
                        Ask About an Appointment
                        <ArrowUpRight
                          size={15}
                          weight="regular"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No hospitals match your search</h3>
              <p>
                Try clearing the search term or switching back to all locations.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetFilters}
              >
                Reset filters
              </button>
            </div>
          )}

          <p className="caption">
            Profiles are based on official hospital websites checked on 16
            November 2026. Listings do not imply a confirmed partnership.
            Coloured monogram panels are conceptual artwork, not hospital
            photographs.
          </p>
        </div>
      </section>

      <section className="section section-band">
        <div className="container split-section">
          <div>
            <h2>Not sure which hospital fits your needs?</h2>
          </div>
          <div>
            <p>
              Tell us the care area or consultation you are considering. We can
              help you compare hospital enquiry routes before you decide.
            </p>
            <div className="actions-row" style={{ marginTop: 22 }}>
              <Link className="btn btn-primary" href="/plan?help=not-sure">
                Plan My Visit
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
