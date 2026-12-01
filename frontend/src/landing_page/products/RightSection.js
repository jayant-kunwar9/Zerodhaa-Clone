import React from "react";
import { Link } from "react-router-dom";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6 p-4 p-md-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            {learnMore && learnMore.startsWith("http") ? (
              <a href={learnMore}>Learn More</a>
            ) : (
              <Link to={learnMore || "/pricing"}>Learn More</Link>
            )}
          </div>
        </div>
        <div className="col-md-6 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
