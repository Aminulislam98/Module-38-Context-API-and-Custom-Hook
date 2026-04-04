import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";

const FormMenegement = () => {
  const [products, setProducts] = useState([]);
  const productsUpdate = (newProduct) => {
    setProducts([...products, newProduct]);
  };
  console.log(products);

  return (
    <div>
      <ProductForm productsUpdate={productsUpdate}></ProductForm>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mx-5">
        {products.map((product) => (
          <ProductTable product={product}></ProductTable>
        ))}
      </div>
    </div>
  );
};

export default FormMenegement;
