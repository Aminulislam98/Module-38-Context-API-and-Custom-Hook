import React, { useState } from "react";

const SimpleForm = () => {
  const [password, setPassword] = useState("");
  const changeHandler = (e) => {
    console.log(e.target.value);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(e);
  };
  return (
    <div className="mx-20">
      <form
        onSubmit={submitHandler}
        className="flex flex-col justify-center items-start"
      >
        <input type="text" name="name" id="" placeholder="Name" />
        <input type="email" name="email" placeholder="Your Email" id="" />
        <input
          onChange={changeHandler}
          type="password"
          name="password"
          defaultValue={password}
          placeholder="Password"
          id=""
        />
      </form>
    </div>
  );
};

export default SimpleForm;
