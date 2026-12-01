import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="#ticket">Create a ticket</a>
      </div>
      <div className="row p-5 m-3">
        <div className="col-lg-6 p-3">
          <h1 className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <p>
            This portal saves a ticket in the project database. It does not
            contact Zerodha support.
          </p>
          <Link to="/signup">Track account opening</Link>
          <Link to="/pricing" className="ms-3">
            Charges
          </Link>
          <Link to="/login" className="ms-3">
            Open the dashboard
          </Link>
        </div>
        <div className="col-lg-6 p-3">
          <h2 className="fs-3">Featured</h2>
          <ol>
            <li>
              <a href="#ticket">How simulated buy and sell orders work</a>
            </li>
            <li>
              <Link to="/pricing">Sample brokerage calculator</Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
