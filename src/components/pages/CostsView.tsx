import Link from "next/link";
import { ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { COST_BUCKETS } from "@/data/site-data";
import { ClosingBand } from "@/components/ClosingBand";

export function CostsView() {
  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Understand your costs before you confirm.</h1>
          <p className="lead">
            We help you separate hospital costs, travel arrangements and
            coordination fees so you can plan with clearer information.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-table">
            {COST_BUCKETS.map((bucket) => (
              <article key={bucket.id} className="service-row">
                <div>
                  <div className="service-cat">{bucket.whoIssues}</div>
                  <h2>{bucket.title}</h2>
                  <p style={{ marginTop: 12 }}>{bucket.summary}</p>
                </div>
                <div>
                  <ul className="check-list" style={{ marginTop: 0 }}>
                    {bucket.points.map((point) => (
                      <li key={point}>
                        <Check size={16} weight="bold" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="container split-section">
          <div>
            <h2>Start with an enquiry-based estimate.</h2>
          </div>
          <div>
            <p>
              Tell us the hospital or care area you are considering. We help
              coordinate a hospital-issued estimate request and clarify the
              practical travel and stay costs alongside it.
            </p>
            <div className="actions-row" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href="/plan?help=treatment">
                Request a Cost Estimate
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
