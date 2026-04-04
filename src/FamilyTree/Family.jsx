import React, { createContext, useState } from "react";
import Parent from "./Parent";
export const assetsContext = createContext("");
export const MoneyContext = createContext(0);

const Family = () => {
  const [money, setMoney] = useState(0);
  const asset = "Gold";

  return (
    <div>
      <h1>{money}</h1>
      <MoneyContext.Provider value={[money, setMoney]}>
        <assetsContext.Provider value={asset}>
          <Parent></Parent>
        </assetsContext.Provider>
      </MoneyContext.Provider>
    </div>
  );
};

export default Family;
