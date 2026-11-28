import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  MapPin,
} from "@phosphor-icons/react/dist/ssr";
import {
  HOSPITAL_PROFILE_FAQS,
  type HospitalRecord,
} from "@/data/site-data";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBand } from "@/components/ClosingBand";

export function HospitalProfileView({ hospital }: { hospital: HospitalRecord }) {
  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <Link className="back-link" href="/hospitals">
            <ArrowLeft size={15} weight="regular" aria-hidden="true" />
            All hospitals
          </Link>

          <div className="profile-hero-grid">
            <div>
              <h1>{hospital.name}</h1>
              <p className="lead">{hospital.summary}</p>
              <div className="actions-row" style={{ marginTop: 24 }}>
                <Link
                  className="btn btn-primary"
                  href={`/plan?hospital=${hospital.slug}&help=appointment`}
                >
                  Ask About an Appointment
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </Link>
                <a
                  className="btn btn-secondary"
                  href={hospital.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official hospital website
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              className={`hospital-banner ${hospital.tone}`}
              style={{
                borderRadius: "var(--radius-card)",
                minHeight: 220,
                border: "1px solid var(--border)",
              }}
            >
              <span
                className="hospital-monogram"
                style={{ fontSize: "4.2rem" }}
              >
                {hospital.monogram}
              </span>
              <span className="hospital-loc">
                <MapPin size={16} weight="regular" aria-hidden="true" />
                {hospital.area}
              </span>
            </div>
          </div>

          <nav className="profile-subnav" aria-label="Hospital profile sections">
            <a href="#overview">Overview</a>
            <a href="#care">Care enquiries</a>
            <a href="#visit">Plan your visit</a>
            <a href="#questions">Questions</a>
          </nav>
        </div>
      </section>

      <section id="overview" className="section">
        <div className="container split-section">
          <div>
            <h2>Start with the right questions.</h2>
          </div>
          <div>
            <p className="lead">{hospital.overview}</p>
            <div style={{ marginTop: 18 }}>
              <a
                className="inline-link"
                href={hospital.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit the official hospital website
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
            <p className="caption">
              Information reference checked {hospital.checkedDate}. Confirm
              current services, specialists and arrangements directly with the
              hospital.
            </p>
          </div>
        </div>
      </section>

      <section id="care" className="section section-band">
        <div className="container">
          <div className="section-head">
            <h2>Explore your care enquiry.</h2>
            <p>
              The hospital assesses your medical needs and confirms the
              appropriate specialist and appointment.
            </p>
          </div>

          <div className="offices-grid">
            {hospital.careAreas.map((area) => (
              <Link
                key={area}
                href={`/plan?hospital=${hospital.slug}&help=appointment`}
                className="office-card"
                style={{ justifyContent: "space-between" }}
              >
                <div>
                  <h3>{area}</h3>
                  <p style={{ marginTop: 8 }}>
                    Coordinate an enquiry with {hospital.shortName} and confirm
                    what reports may be requested.
                  </p>
                </div>
                <span className="inline-link" style={{ marginTop: 16 }}>
                  Ask About an Appointment
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="section">
        <div className="container split-section">
          <figure className="media-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/stay.webp"
              alt="Illustrative accommodation near Malaysian hospitals"
              loading="lazy"
              style={{ height: 340 }}
            />
            <figcaption>
              <small>
                Illustrative accommodation scene, not a bookable property.
              </small>
            </figcaption>
          </figure>

          <div>
            <h2>Plan around your appointment and family.</h2>
            <ul className="check-list">
              <li>
                <Check size={16} weight="bold" aria-hidden="true" />
                <span>Ask what medical reports are needed before travel.</span>
              </li>
              <li>
                <Check size={16} weight="bold" aria-hidden="true" />
                <span>Request a hospital estimate with inclusions and exclusions.</span>
              </li>
              <li>
                <Check size={16} weight="bold" aria-hidden="true" />
                <span>Discuss room preferences and accompanying family members.</span>
              </li>
              <li>
                <Check size={16} weight="bold" aria-hidden="true" />
                <span>Check airport transfer and local transport arrangements.</span>
              </li>
              <li>
                <Check size={16} weight="bold" aria-hidden="true" />
                <span>Confirm halal food, language and accessibility needs.</span>
              </li>
            </ul>
            <div className="actions-row" style={{ marginTop: 26 }}>
              <Link
                className="btn btn-primary"
                href={`/plan?hospital=${hospital.slug}`}
              >
                Plan My Visit
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="questions" className="section section-band">
        <div className="container-narrow">
          <div className="section-head">
            <h2>Before you decide.</h2>
          </div>
          <FaqAccordion items={HOSPITAL_PROFILE_FAQS} />
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
