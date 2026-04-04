import React, { use, useContext } from "react";
import { assetsContext, MoneyContext } from "./Family";

const SonTree = () => {
  const newAssets = useContext(assetsContext);
  const [money, setMoney] = use(MoneyContext);
  return (
    <div>
      <h1>This is son section</h1>
      <h1>The assets is:{newAssets}</h1>
      <button
        className="btn btn-accent"
        onClick={() => {
          setMoney(money + 200);
        }}
      >
        Add to Balance ${money}
      </button>
    </div>
  );
};

export default SonTree;
