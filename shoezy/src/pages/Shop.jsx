import {
  NavLink,
  Outlet
} from "react-router-dom";


function Shop() {

  return (

    <main className="shop-page">


      <section className="shop-header">

        <p>
          SHOEZY COLLECTION
        </p>

        <h1>
          Find Your Style
        </h1>

        <span>
          Explore shoes made for
          every occasion.
        </span>

      </section>


      <nav className="shop-navigation">

        <NavLink
          to="/shop"
          end
        >
          All Shoes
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

      </nav>


      <section className="shop-content">

        <Outlet />

      </section>

    </main>

  );

}


export default Shop;