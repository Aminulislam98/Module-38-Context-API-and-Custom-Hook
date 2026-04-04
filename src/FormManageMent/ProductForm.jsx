import React from "react";

const ProductForm = ({ productsUpdate }) => {
  const submitHandler = (e) => {
    e.preventDefault();
    const name = e.target.productName.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;
    const productDetails = {
      name,
      price,
      quantity,
    };
    productsUpdate(productDetails);
  };

  return (
    <div>
      <form
        onSubmit={submitHandler}
        className="flex flex-col justify-center items-center"
      >
        <input type="text" name="productName" placeholder="Product Name" />
        <input type="text" name="price" placeholder="Price" />
        <input type="text" name="quantity" placeholder="Quantity" />
        <input type="submit" name="submit" placeholder="Submit" />
      </form>
    </div>
  );
};

export default ProductForm;
