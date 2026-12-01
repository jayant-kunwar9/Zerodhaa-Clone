import React, { useState } from "react";

function Brokerage() {
  const [price, setPrice] = useState(100);
  const [qty, setQty] = useState(1);
  const turnover = Number(price) * Number(qty);
  const valid = Number.isFinite(turnover) && turnover > 0;

  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-lg-8 p-4">
          <h3 className="fs-5" id="calculator">
            Brokerage calculator
          </h3>
          <p className="text-muted">
            In this simulation, delivery brokerage is ₹0. The figure below is
            the order value, not a live exchange charge.
          </p>
          <form
            className="row g-2 text-start mb-4"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="col-sm-6">
              <label className="form-label" htmlFor="calc-price">
                Price
              </label>
              <input
                id="calc-price"
                className="form-control"
                type="number"
                min="0"
                step="0.05"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              />
            </div>
            <div className="col-sm-6">
              <label className="form-label" htmlFor="calc-qty">
                Quantity
              </label>
              <input
                id="calc-qty"
                className="form-control"
                type="number"
                min="1"
                step="1"
                value={qty}
                onChange={(event) => setQty(event.target.value)}
              />
            </div>
          </form>
          <p className="text-start">
            {valid
              ? `Order value ₹${turnover.toFixed(2)}. Simulated brokerage ₹0.00.`
              : "Enter a price and quantity greater than zero."}
          </p>
          <ul
            style={{ textAlign: "left", lineHeight: "2.5", fontSize: "12px" }}
            className="text-mut"
          >
            <li>
              Call & Trade and RMS auto-squareoff:Additional charges of ₹50 +
              GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>
        <div className="col-lg-4 p-4">
          <h3 className="fs-5">List of charges</h3>
          <p className="text-muted text-start">
            The notes beside this calculator describe typical broker charges.
            This project does not collect them. Simulated delivery orders use
            the sample price and ₹0 brokerage.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
