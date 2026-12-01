import React from "react";
import { Link } from "react-router-dom";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  const renderNavLink = (target, label, extraStyle = {}) => {
    if (!target) return null;
    if (target.startsWith("http")) {
      return (
        <a href={target} style={extraStyle}>
          {label}
        </a>
      );
    }
    return (
      <Link to={target} style={extraStyle}>
        {label}
      </Link>
    );
  };

  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-md-6 p-4 p-md-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div className="d-flex gap-4 flex-wrap">
            {renderNavLink(tryDemo, "Try Demo")}
            {renderNavLink(learnMore, "Learn More")}
          </div>
          <div className="mt-3 d-flex gap-4 flex-wrap">
            <Link to={googlePlay || "/signup"} aria-label="Get it on Google Play">
              <img src="media/images/googlePlayBadge.svg" alt="Google Play" />
            </Link>
            <Link to={appStore || "/signup"} aria-label="Download on the App Store">
              <img src="media/images/appstoreBadge.svg" alt="App Store" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
