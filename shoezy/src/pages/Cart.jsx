import { Link } from "react-router-dom";

import {
  useCart
} from "../context/CartContext";


function Cart() {

  const {
    cart,
    dispatch
  } = useCart();


  const totalItems = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );


  const totalPrice = cart.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );


  const increaseQuantity = (id) => {

    dispatch({
      type: "INCREASE",
      payload: id
    });

  };


  const decreaseQuantity = (id) => {

    dispatch({
      type: "DECREASE",
      payload: id
    });

  };


  const removeItem = (id) => {

    dispatch({
      type: "REMOVE",
      payload: id
    });

  };


  const clearCart = () => {

    dispatch({
      type: "CLEAR"
    });

  };


  /* EMPTY CART */

  if (cart.length === 0) {

    return (

      <main className="cart-page">

        <div className="empty-cart">

          <div className="empty-cart-icon">
            🛒
          </div>

          <h1>
            Your Cart is Empty
          </h1>

          <p>
            Looks like you haven't
            added anything yet.
          </p>

          <Link
            to="/shop"
            className="continue-shopping"
          >
            Continue Shopping →
          </Link>

        </div>

      </main>

    );

  }


  return (

    <main className="cart-page">


      {/* HEADER */}

      <section className="cart-header">

        <p>
          YOUR SHOPPING BAG
        </p>

        <h1>
          My Cart
        </h1>

        <span>
          {totalItems} items in your cart
        </span>

      </section>


      {/* CART CONTENT */}

      <section className="cart-content">


        {/* ITEMS */}

        <div className="cart-items">


          <div className="cart-items-header">

            <h2>
              Cart Items
            </h2>

            <button
              className="clear-cart"
              onClick={clearCart}
            >
              Clear Cart
            </button>

          </div>


          {cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >


              {/* IMAGE */}

              <img
                src={item.thumbnail}
                alt={item.title}
              />


              {/* INFO */}

              <div className="cart-item-info">

                <p>
                  SHOE
                </p>

                <h3>
                  {item.title}
                </h3>

                <strong>
                  ₹
                  {Math.round(
                    item.price * 85
                  )}
                </strong>

              </div>


              {/* QUANTITY */}

              <div className="quantity-box">

                <button
                  onClick={() =>
                    decreaseQuantity(
                      item.id
                    )
                  }
                >
                  −
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQuantity(
                      item.id
                    )
                  }
                >
                  +
                </button>

              </div>


              {/* ITEM TOTAL */}

              <div className="item-total">

                <strong>

                  ₹
                  {Math.round(
                    item.price *
                    item.quantity *
                    85
                  )}

                </strong>

                <button
                  onClick={() =>
                    removeItem(
                      item.id
                    )
                  }
                >
                  Remove
                </button>

              </div>


            </div>

          ))}


          <Link
            to="/shop"
            className="back-shopping"
          >
            ← Continue Shopping
          </Link>


        </div>


        {/* SUMMARY */}

        <aside className="cart-summary">


          <h2>
            Order Summary
          </h2>


          <div className="summary-row">

            <span>
              Items
            </span>

            <span>
              {totalItems}
            </span>

          </div>


          <div className="summary-row">

            <span>
              Subtotal
            </span>

            <span>
              ₹
              {Math.round(
                totalPrice * 85
              )}
            </span>

          </div>


          <div className="summary-row">

            <span>
              Delivery
            </span>

            <span className="free">
              FREE
            </span>

          </div>


          <div className="summary-line"></div>


          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ₹
              {Math.round(
                totalPrice * 85
              )}
            </strong>

          </div>


          <button
            className="checkout-button"
            onClick={() =>
              alert(
                "Checkout feature coming soon!"
              )
            }
          >
            Proceed to Checkout
          </button>


          <p className="secure-text">
            🔒 Secure & Safe Checkout
          </p>


        </aside>


      </section>

    </main>

  );

}


export default Cart;