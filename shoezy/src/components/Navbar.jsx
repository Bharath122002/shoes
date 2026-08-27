import {
  Link,
  NavLink
} from "react-router-dom";

import {
  useCart
} from "../context/CartContext";


function Navbar() {

  const {
    cart
  } = useCart();


  const cartCount =
    cart.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );


  return (

    <>

      <div className="topbar">

        <div className="scroll-text">

          🔥 Flat 30% OFF |
          Free Delivery 🚚 |
          Use Code: SHOE80 |
          New Arrivals Live Now

        </div>

      </div>


      <nav className="navbar">


        <Link
          to="/"
          className="logo"
        >
          SHOEZY
        </Link>


        <div className="nav-links">

          <NavLink
            to="/"
            end
          >
            Home
          </NavLink>


          <NavLink
            to="/shop"
          >
            Shop
          </NavLink>


          <NavLink
            to="/shop/men"
          >
            Men
          </NavLink>


          <NavLink
            to="/shop/women"
          >
            Women
          </NavLink>


          <NavLink
            to="/shop/sports"
          >
            Sports
          </NavLink>


          <NavLink
            to="/about"
          >
            About
          </NavLink>


          <NavLink
            to="/contact"
          >
            Contact
          </NavLink>

        </div>


        <Link
          to="/cart"
          className="cart-link"
        >

          🛒 


          {cartCount > 0 && (

            <span className="cart-count"> 
              {cartCount}
            </span>

          )}

        </Link>

      </nav>

    </>

  );

}


export default Navbar;