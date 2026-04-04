import React from "react";

const ProductTable = ({ product }) => {
  const { name, price, quantity } = product;
  return (
    <div className="bg-green-100 border-2 border-green-300 p-5 rounded-2xl">
      <p>Product Name:{name}</p>
      <p>Product Price:{price}</p>
      <p>Quantity:{quantity}</p>
    </div>
  );
};

export default ProductTable;
