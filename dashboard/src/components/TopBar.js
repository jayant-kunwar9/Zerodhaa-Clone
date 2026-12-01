import React, { useEffect, useState } from "react";
import { api } from "../api";
import Menu from "./Menu";

const FALLBACK_INDICES = [
  { name: "NIFTY 50", value: 22150.35, percent: "+0.35%", isDown: false },
  { name: "SENSEX", value: 73120.1, percent: "+0.28%", isDown: false },
];

const TopBar = () => {
  const [indices, setIndices] = useState(FALLBACK_INDICES);

  useEffect(() => {
    let active = true;
    api
      .get("/market")
      .then((res) => {
        if (active && Array.isArray(res.data?.indices)) {
          setIndices(res.data.indices);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const nifty = indices[0] || FALLBACK_INDICES[0];
  const sensex = indices[1] || FALLBACK_INDICES[1];

  return (
    <div className="topbar-container">
      <div className="indices-container" title="Simulated market indices">
        <div className="nifty">
          <p className="index">{nifty.name}</p>
          <p className={`index-points ${nifty.isDown ? "down" : "up"}`}>
            {Number(nifty.value).toLocaleString("en-IN")}
          </p>
          <p className="percent">{nifty.percent}</p>
        </div>
        <div className="sensex">
          <p className="index">{sensex.name}</p>
          <p className={`index-points ${sensex.isDown ? "down" : "up"}`}>
            {Number(sensex.value).toLocaleString("en-IN")}
          </p>
          <p className="percent">{sensex.percent}</p>
        </div>
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
