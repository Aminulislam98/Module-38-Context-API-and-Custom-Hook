import React, { useState } from "react";

const SimpleForm = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const changeHandler = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);
    if (password.length < 7) {
      setError("Password must be more than 7 character ");
    } else {
      setError("");
    }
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
      <p className="text-red-700">{error}</p>
    </div>
  );
};

export default SimpleForm;
