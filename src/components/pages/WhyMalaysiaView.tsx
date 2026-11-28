import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import {
  WHY_MALAYSIA_CONSIDERATIONS,
  WHY_MALAYSIA_FAQS,
} from "@/data/site-data";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ClosingBand } from "@/components/ClosingBand";

export function WhyMalaysiaView() {
  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Get to know Malaysia before you plan your care.</h1>
          <p className="lead">
            Explore Malaysian hospital options and the practical questions
            Bangladeshi patients and families ask before travelling.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <figure className="destination-banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/glass-city.webp"
              alt="Illustrative Kuala Lumpur skyline in afternoon daylight"
              loading="eager"
            />
            <figcaption className="destination-banner-caption">
              <strong>Kuala Lumpur &amp; Sunway City, Malaysia</strong>
              <span>Illustrative skyline artwork</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-band">
        <div className="container split-section">
          <div>
            <h2>Questions to ask before choosing.</h2>
            <p style={{ marginTop: 14 }}>
              Start with the hospital and specialist relevant to your medical
              needs, then clarify the everyday details that make the visit
              manageable for your family.
            </p>
            <div className="actions-row" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href="/hospitals">
                Explore Hospitals
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="cost-ledger">
            {WHY_MALAYSIA_CONSIDERATIONS.map((item) => (
              <article
                key={item.title}
                className="cost-row"
                style={{ gridTemplateColumns: "1fr" }}
              >
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="section-head">
            <h2>Practical details that make a difference.</h2>
            <p>
              Facilities and arrangements vary by hospital and property. We help
              you confirm the details before you commit.
            </p>
          </div>
          <FaqAccordion items={WHY_MALAYSIA_FAQS} />
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
