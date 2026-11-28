import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function ClosingBand() {
  return (
    <section className="closing-section" aria-label="Start your visit enquiry">
      <div className="container closing-cards">
        <div className="closing-card-light">
          <div>
            <h2>Start with a clear conversation.</h2>
            <p style={{ marginTop: 12, maxWidth: "46ch" }}>
              Tell us the hospital, care area or practical question you have in
              mind. We help you understand your options and costs before you
              book travel.
            </p>
          </div>
          <div>
            <Link className="inline-link" href="/costs">
              Review how costs are separated
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="closing-card-dark">
          <div>
            <h3>Not sure which hospital or step comes first?</h3>
            <p style={{ marginTop: 10 }}>
              Use the 4-step visit planner or request a callback from our team
              in Dhaka or Chattogram.
            </p>
          </div>
          <div className="actions-row">
            <Link className="btn btn-on-dark" href="/plan">
              <span>Plan My Visit</span>
              <span className="btn-badge" aria-hidden="true">
                <ArrowUpRight size={15} weight="bold" />
              </span>
            </Link>
            <Link className="btn btn-glass-light btn-plain" href="/contact">
              Request a Callback
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
