import React, { createContext } from "react";
import Parent from "./Parent";
export const assetsContext = createContext("");

const Family = () => {
  const asset = "Gold";

  return (
    <div>
      <assetsContext.Provider value={asset}>
        <Parent></Parent>
      </assetsContext.Provider>
    </div>
  );
};

export default Family;
