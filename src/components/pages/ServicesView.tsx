import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CARE_GALLERY, SERVICES } from "@/data/site-data";
import { ClosingBand } from "@/components/ClosingBand";

export function ServicesView() {
  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <h1>Practical help at every stage.</h1>
          <p className="lead">
            From the first hospital enquiry to the everyday details of your
            stay, we help connect the arrangements while hospitals confirm your
            care.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-table">
            {SERVICES.map((service) => (
              <article key={service.id} className="service-row">
                <div>
                  <div className="service-cat">{service.category}</div>
                  <h2>{service.title}</h2>
                </div>
                <div>
                  <p>{service.description}</p>
                  <p className="service-note">{service.confirmationNote}</p>
                  <div style={{ marginTop: 16 }}>
                    <Link className="inline-link" href="/plan">
                      Plan My Visit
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
        </div>
      </section>

      <section className="section section-band">
        <div className="container">
          <div className="section-head">
            <h2>People at the heart of the journey.</h2>
          </div>

          <div className="care-mosaic">
            <figure className="media-card featured">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CARE_GALLERY[0].image}
                alt={CARE_GALLERY[0].alt}
                loading="lazy"
              />
              <figcaption>
                <h3>{CARE_GALLERY[0].title}</h3>
                <p>{CARE_GALLERY[0].detail}</p>
                <small>{CARE_GALLERY[0].caption}</small>
              </figcaption>
            </figure>

            <div className="care-mosaic-side">
              {CARE_GALLERY.slice(1).map((item) => (
                <figure key={item.id} className="media-card compact">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <figcaption>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <small>{item.caption}</small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <p className="caption">
            AI-created care scenes. Not photographs of a named hospital, actual
            patients or treatment outcomes.
          </p>
        </div>
      </section>

      <ClosingBand />
    </main>
  );
}
