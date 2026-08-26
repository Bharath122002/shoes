import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  Link
} from "react-router-dom";

import {
  useCart
} from "../context/CartContext";


function ProductDetails() {

  const { id } = useParams();


  const {
    dispatch
  } = useCart();


  const [
    product,
    setProduct
  ] = useState(null);


  const [
    loading,
    setLoading
  ] = useState(true);


  const [
    error,
    setError
  ] = useState("");


  useEffect(() => {

    const fetchProduct =
      async () => {

        try {

          setLoading(true);

          setError("");


          const response =
            await fetch(
              `https://dummyjson.com/products/${id}`
            );


          if (!response.ok) {

            throw new Error(
              "Product not found"
            );

          }


          const data =
            await response.json();


          setProduct(data);

        }

        catch (err) {

          setError(
            err.message
          );

        }

        finally {

          setLoading(false);

        }

      };


    fetchProduct();

  }, [id]);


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


  if (loading) {

    return (

      <div className="details-status">

        <div className="loader"></div>

        <h3>
          Loading product...
        </h3>

      </div>

    );

  }


  if (error) {

    return (

      <div className="details-status">

        <h2>
          Product not found
        </h2>

        <p>
          {error}
        </p>

        <Link
          to="/shop"
          className="back-button"
        >
          Back to Shop
        </Link>

      </div>

    );

  }


  return (

    <main className="product-details-page">


      <div className="breadcrumb">

        <Link to="/">
          Home
        </Link>

        <span>/</span>

        <Link to="/shop">
          Shop
        </Link>

        <span>/</span>

        <span>
          {product.title}
        </span>

      </div>


      <section className="product-details">


        <div className="details-image">

          <img
            src={product.thumbnail}
            alt={product.title}
          />

          <span className="details-discount">

            -
            {Math.round(
              product.discountPercentage
            )}
            %

          </span>

        </div>


        <div className="details-info">

          <p className="details-category">

            {product.category}

          </p>


          <h1>
            {product.title}
          </h1>


          <div className="details-rating">

            <span>
              ★ {product.rating}
            </span>

          </div>


          <div className="details-price">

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


          <p className="details-description">

            {product.description}

          </p>


          <div className="details-stock">

            <span>
              ✓ In Stock
            </span>

            <span>
              {product.stock}
              {" "}items available
            </span>

          </div>


          <div className="details-actions">

            <button
              className="add-cart-large"
              onClick={addToCart}
            >
              🛒 Add to Cart
            </button>


            <Link
              to="/cart"
              className="buy-now-button"
            >
              Go to Cart
            </Link>

          </div>


          <div className="product-benefits">

            <div>

              <strong>
                🚚 Free Delivery
              </strong>

              <span>
                On orders above ₹999
              </span>

            </div>


            <div>

              <strong>
                ↩ Easy Returns
              </strong>

              <span>
                7 day return policy
              </span>

            </div>


            <div>

              <strong>
                🔒 Secure Payment
              </strong>

              <span>
                100% secure checkout
              </span>

            </div>

          </div>

        </div>

      </section>


      <section className="description-section">

        <h2>
          Product Description
        </h2>

        <p>
          {product.description}
        </p>

      </section>

    </main>

  );

}


export default ProductDetails;