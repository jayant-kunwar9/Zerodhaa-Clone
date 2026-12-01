import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";
import StockDetailModal from "./StockDetailModal";

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  openStockDetail: () => {},
  closeStockDetail: () => {},
});

export const GeneralContextProvider = (props) => {
  const [orderWindow, setOrderWindow] = useState({
    open: false,
    uid: "",
    mode: "BUY",
  });
  const [detailSymbol, setDetailSymbol] = useState("");

  const handleOpenBuyWindow = (uid, mode = "BUY") => {
    setDetailSymbol("");
    setOrderWindow({ open: true, uid, mode: mode.toUpperCase() });
  };

  const handleCloseBuyWindow = () => {
    setOrderWindow({ open: false, uid: "", mode: "BUY" });
  };

  const handleOpenStockDetail = (uid) => {
    setOrderWindow({ open: false, uid: "", mode: "BUY" });
    setDetailSymbol(uid);
  };

  const handleCloseStockDetail = () => {
    setDetailSymbol("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openStockDetail: handleOpenStockDetail,
        closeStockDetail: handleCloseStockDetail,
      }}
    >
      {props.children}
      {orderWindow.open && (
        <BuyActionWindow uid={orderWindow.uid} initialMode={orderWindow.mode} />
      )}
      {detailSymbol && <StockDetailModal symbol={detailSymbol} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
