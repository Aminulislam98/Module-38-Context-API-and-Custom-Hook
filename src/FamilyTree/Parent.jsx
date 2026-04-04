import React from "react";
import SonTree from "./SonTree";

const Parent = () => {
  return (
    <div>
      <h1>This is parent</h1>
      {<SonTree></SonTree>}
    </div>
  );
};

export default Parent;
