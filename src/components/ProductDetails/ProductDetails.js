import React, { useEffect, useState } from "react";
import { getProductId } from "../../ApiService/Api";
import { Link, useParams } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [productDetails, setProductDetails] = useState({});

  useEffect(() => {
    const fetchProductsDetails = async () => {
      try {
        const data = await getProductId(id);
        setProductDetails(data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    };

    fetchProductsDetails();
  }, [id]);

  return (
    <div className="product-details-container">
      <img
        src={productDetails.image}
        alt={productDetails.title || "Product"}
        className="product-image"
      />

      <div className="product-info">
        <h2 className="product-title">{productDetails.title}</h2>

        <p className="product-description">{productDetails.description}</p>

        <p className="product-price">${productDetails.price}</p>

        <button className="buy-now-button">Buy Now</button>

        <Link to="/">
          <button className="go-back-home">Go back Home</button>
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
