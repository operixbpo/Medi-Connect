import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { OFFICES } from "@/data/site-data";
import { ClosingBand } from "@/components/ClosingBand";

const PRINCIPLES = [
  "Start by understanding your practical needs and family context.",
  "Keep hospital clinical advice and coordination roles separate and clear.",
  "Include accompanying family members when planning stay and transport.",
  "Explain service scope, arrangements and any fees before asking you to confirm.",
] as const;

export function AboutView() {
  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Meet the people helping you plan your care.</h1>
          <p className="lead">
            MediConnect is a Bangladesh-based venture helping patients and
            families coordinate medical travel to Malaysia with clearer roles
            and practical support.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-section">
          <div>
            <h2>Clear roles. Personal attention.</h2>
            <p style={{ marginTop: 14 }}>
              We coordinate hospital enquiries, appointment requests and
              practical travel support. The treating hospital in Malaysia
              assesses your medical needs and confirms your care.
            </p>
            <p>
              Our goal is to make service scope, travel arrangements and
              applicable fees transparent before your family commits to travel.
            </p>
          </div>

          <div className="clarity-panel">
            <h3>What guides our approach</h3>
            <ul className="check-list">
              {PRINCIPLES.map((item) => (
                <li key={item}>
                  <Check size={16} weight="bold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="section-head">
            <h2>Start close to home.</h2>
            <p>
              Meet by prior arrangement in Dhaka or Chattogram. Exact office
              addresses and contact details will be published before launch.
            </p>
          </div>

          <div className="office-ledger">
            {OFFICES.map((office) => (
              <article key={office.city} className="office-row">
                <div className="office-row-city">
                  <h3>{office.city}</h3>
                  <span className="office-row-region">{office.region}</span>
                </div>
                <p>{office.note}</p>
                <Link className="inline-link" href="/contact">
                  Arrange a conversation
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <p className="caption">
            Team portraits, verified street addresses and confirmed partner
            details will be added before launch. No hospital partnership or
            official endorsement is claimed in this preview.
          </p>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
