import React from "react";

const Form = () => {
  const handleForm = (e) => {
    e.preventDefault();
    console.log(e.target.name.value);
    console.log(e.target.email.value);
  };
  return (
    <div className="m-10">
      <form
        className=" flex flex-col justify-start items-start"
        onSubmit={handleForm}
      >
        <input type="text" name="name" placeholder="Enter Your Name" />
        <br />
        <input type="text" name="email" placeholder="Enter Your Email" />
        <br />
        <input
          className="border  px-4 bg-green-600 "
          type="submit"
          value="submit"
        />
      </form>
    </div>
  );
};

export default Form;
