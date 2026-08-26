import {
  Link
} from "react-router-dom";

import {
  useCart
} from "../context/CartContext";


function ProductCard({
  product
}) {

  const {
    dispatch
  } = useCart();


  const addToCart = () => {

    dispatch({

      type: "ADD_TO_CART",

      payload: {

        id: product.id,

        title: product.title,

        price: product.price,

        thumbnail:
          product.thumbnail

      }

    });

  };


  return (

    <div className="product-card">


      <div className="product-image-wrapper">

        <img
          src={product.thumbnail}
          alt={product.title}
        />


        <span className="discount-badge">

          -
          {Math.round(
            product.discountPercentage
          )}
          %

        </span>

      </div>


      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>


        <h3>
          {product.title}
        </h3>


        <div className="product-rating">

          <span>
            ★ {product.rating}
          </span>

          <span className="stock">

            {product.stock > 0
              ? "In Stock"
              : "Out of Stock"}

          </span>

        </div>


        <div className="product-price">

          <strong>
            ₹
            {Math.round(
              product.price * 85
            )}
          </strong>

          <span>
            ₹
            {Math.round(
              product.price * 100
            )}
          </span>

        </div>


        <div className="product-actions">


          <Link
            to={`/product/${product.id}`}
            className="details-btn"
          >
            View
          </Link>


          <button
            className="buy-btn"
            onClick={addToCart}
            disabled={
              product.stock === 0
            }
          >

            {product.stock === 0
              ? "Out of Stock"
              : "Add to Cart"}

          </button>


        </div>

      </div>

    </div>

  );

}


export default ProductCard;