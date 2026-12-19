
import {
  ShieldCheck,
  ChartNoAxesCombined,
  Handshake,
  MapPinned,
  Lightbulb,
  TrendingUp,
} from "lucide-react";

import "./WhyChooseMGP.css";

const reasons = [
  {
    number: "01",
    title: "Quality assurance",
    description:
      "Rigorous quality control and top-tier contractors keep construction to a premium standard.",
    icon: ShieldCheck,
    category: "OUR STANDARD",
  },
  {
    number: "02",
    title: "Investment value",
    description:
      "Strategic, market-driven development that creates lasting value for owners and investors.",
    icon: ChartNoAxesCombined,
    category: "OUR APPROACH",
  },
  {
    number: "03",
    title: "Strategic partnerships",
    description:
      "A network of architects, engineers and contractors enables efficient project delivery.",
    icon: Handshake,
    category: "OUR NETWORK",
  },
  {
    number: "04",
    title: "Market expertise",
    description:
      "Deep understanding of Lesotho's property market guides every investment decision.",
    icon: MapPinned,
    category: "OUR INSIGHT",
  },
  {
    number: "05",
    title: "Innovation focus",
    description:
      "Modern construction techniques and sustainable practices make future-proof homes.",
    icon: Lightbulb,
    category: "OUR THINKING",
  },
  {
    number: "06",
    title: "Vision and growth",
    description:
      "A clear plan for sustainable growth and thriving communities across Lesotho.",
    icon: TrendingUp,
    category: "OUR DIRECTION",
  },
];

function WhyChooseMGP() {
  return (
    <section className="why-mgp" id="why-choose-mgp">
      <div className="why-mgp-container">

        {/* INTRODUCTION */}

        <div className="why-mgp-intro">
          <div className="why-mgp-heading">
            <span className="why-mgp-eyebrow">
              THE MGP DIFFERENCE
            </span>

            <h2>
              Built on more
              <span> than good intentions.</span>
            </h2>
          </div>

          <div className="why-mgp-description">
            <span className="why-mgp-accent-line" />

            <div>
              <span className="why-mgp-description-label">
                WHAT DEFINES US
              </span>

              <p>
                Our work is grounded in sound judgement, trusted
                expertise and a commitment to creating lasting
                value through property.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION DIVIDER */}

        <div className="why-mgp-divider">
          <span className="why-mgp-divider-label">
            THE PRINCIPLES BEHIND OUR WORK
          </span>

          <span className="why-mgp-divider-line" />

          <span className="why-mgp-divider-count">
           
          </span>
        </div>

        {/* REASONS GRID */}

        <div className="why-mgp-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                className="why-mgp-card"
                key={reason.number}
              >
                <span className="why-mgp-card-background-number">
                  {reason.number}
                </span>

                <div className="why-mgp-card-top">
                  <div className="why-mgp-icon-wrap">
                    <Icon
                      className="why-mgp-icon"
                      size={24}
                      strokeWidth={1.5}
                    />
                  </div>

                  <span className="why-mgp-number">
                    {reason.number}
                  </span>
                </div>

                <div className="why-mgp-card-content">
                  <span className="why-mgp-card-category">
                    {reason.category}
                  </span>

                  <h3>{reason.title}</h3>

                  <p>{reason.description}</p>
                </div>

                <div className="why-mgp-card-bottom">
                  <span className="why-mgp-card-accent" />

                  <span className="why-mgp-card-index">
                    MGP / {reason.number}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* CLOSING STATEMENT */}

        <div className="why-mgp-closing">
          <div className="why-mgp-closing-main">
            <span className="why-mgp-closing-mark" />

            <p>
              The right foundations.
              <span> The right direction.</span>
            </p>
          </div>

          <span className="why-mgp-closing-caption">
            MGP INVESTMENTS / BUILT WITH INTENTION
          </span>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseMGP;
