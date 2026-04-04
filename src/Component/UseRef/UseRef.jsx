import React, { useRef } from "react";

const UseRef = () => {
  const nameRef = useRef("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value);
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
          name="Name"
          placeholder="Enter Your Name"
        />
        <input type="email" name="email" placeholder="Enter Your Email" id="" />
        <input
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
