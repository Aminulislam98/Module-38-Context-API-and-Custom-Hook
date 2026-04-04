import React, { useContext } from "react";
import { assetsContext } from "./Family";

const SonTree = () => {
  const newAssets = useContext(assetsContext);
  return (
    <div>
      <h1>This is son section</h1>
      <h1>The assets is:{newAssets}</h1>
    </div>
  );
};

export default SonTree;
