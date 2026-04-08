import React, { useState, useEffect } from "react";
import { getProducts } from "../services/productService";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts()
      .then(response => {
        setProducts(response.data.data);
      })
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h2>Daftar Produk Yang Hakim Beli</h2>
      <ul>
        {products.length > 0 ? (
          products.map(product => (
            <li key={product.id}>
              {product.nama} - Rp {product.harga}
            </li>
          ))
        ) : (
          <p>Data produk tidak tersedia</p>
        )}
      </ul>
    </div>
  );
};

export default ProductList;