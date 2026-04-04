import React, { useRef } from "react";

const UseRef = () => {
  const nameRef = useRef("");
  const passRef = useRef("");
  const emailRef = useRef("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    const password = passRef.current.value;
    const email = emailRef.current.value;
    console.log(name, email, password);
  };
  return (
    <div>
      <form
        onSubmit={() => {
          handleSubmit(event);
        }}
        className="flex justify-center items-center flex-col"
      >
        <input
          ref={nameRef}
          type="name"
          name="name"
          placeholder="Enter Your Name"
        />
        <input
          ref={emailRef}
          type="email"
          name="email"
          placeholder="Enter Your Email"
          id=""
        />
        <input
          ref={passRef}
          type="password"
          name="password"
          placeholder="Enter Passwordd"
          id=""
        />
        <input type="submit" placeholder="Submit" />
      </form>
    </div>
  );
};

export default UseRef;
