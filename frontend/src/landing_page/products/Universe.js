import React from "react";
import { Link } from "react-router-dom";

const PARTNERS = [
  {
    logo: "media/images/zerodhaFundhouse.png",
    alt: "Zerodha Fund House",
    desc: "Our asset management venture creating simple and transparent index funds.",
  },
  {
    logo: "media/images/sensibullLogo.svg",
    alt: "Sensibull",
    desc: "Options trading platform to create strategies, analyze positions, and examine data.",
  },
  {
    logo: "media/images/goldenpiLogo.png",
    alt: "Tijori / Bonds",
    desc: "Investment research platform offering detailed insights on stocks and sectors.",
  },
  {
    logo: "media/images/streakLogo.png",
    alt: "Streak",
    desc: "Systematic trading platform to create and backtest strategies without coding.",
  },
  {
    logo: "media/images/smallcaseLogo.png",
    alt: "smallcase",
    desc: "Thematic investing platform helping you invest in diversified baskets of stocks.",
  },
  {
    logo: "media/images/dittoLogo.png",
    alt: "Ditto",
    desc: "Personalized advice on life and health insurance with no spam or mis-selling.",
  },
];

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {PARTNERS.map((partner) => (
          <div className="col-md-4 col-sm-6 p-3 mt-4" key={partner.alt}>
            <img
              src={partner.logo}
              alt={partner.alt}
              style={{ maxHeight: "48px", width: "auto" }}
              className="mb-3"
            />
            <p className="text-small text-muted">{partner.desc}</p>
          </div>
        ))}

        <div className="col-12 mt-4">
          <Link to="/signup" className="btn btn-primary fs-5 mb-5 px-4">
            Signup Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Universe;
