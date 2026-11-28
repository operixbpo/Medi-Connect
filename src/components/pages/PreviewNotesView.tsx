import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { ClosingBand } from "@/components/ClosingBand";

export function PreviewNotesView() {
  return (
    <main id="main">
      <section className="page-intro">
        <div className="container-narrow">
          <Link className="back-link" href="/">
            <ArrowLeft size={15} weight="regular" aria-hidden="true" />
            Back to home
          </Link>
          <h1>About this preview and image credits.</h1>
          <p className="lead">
            This website demonstrates the proposed MediConnect Malaysia
            experience. It is not yet an operational appointment or enquiry
            service.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow" style={{ display: "grid", gap: 36 }}>
          <article>
            <h2>What you can try</h2>
            <p style={{ marginTop: 12 }}>
              Explore all pages, search and filter hospitals, switch through the
              four patient journey stages, test the travel preparation checklist
              and try the guided visit enquiry and callback forms. Enter sample
              details only. Forms do not transmit or store information, and chat
              is not staffed.
            </p>
          </article>

          <article>
            <h2>Images and hospital information</h2>
            <p style={{ marginTop: 12 }}>
              The skyline, care coordination, clinical, diagnostic equipment,
              accommodation and airport arrival scenes are AI-generated
              illustrations. They do not depict actual patients, staff,
              treatment outcomes, a named hospital or bookable accommodation.
              Hospital card monogram banners are conceptual artwork. The
              MediConnect logo is supplied brand artwork.
            </p>
            <p>
              Hospital descriptions draw on the official websites linked on each
              profile (checked 16 November 2026). No exclusive partnership,
              hospital representation or government endorsement is claimed.
              Clinical suitability, appointments, services and estimates must be
              confirmed directly by the hospital.
            </p>
          </article>

          <article>
            <h2>Before public launch</h2>
            <p style={{ marginTop: 12 }}>
              Confirmed company and team details, exact office addresses,
              approved hospital photography and relationship descriptions,
              applicable coordination fees, privacy notice and service terms
              will be added before launch. Official phone, WhatsApp, live
              enquiry submission and staffed chat will be connected and tested
              separately.
            </p>
          </article>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
