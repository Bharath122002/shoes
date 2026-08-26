import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";


import Navbar
  from "./components/Navbar";

import Footer
  from "./components/Footer";


import Home
  from "./pages/Home";

import Shop
  from "./pages/Shop";

import ProductList
  from "./pages/ProductList";

import Men
  from "./pages/Men";

import Women
  from "./pages/Women";

import Sports
  from "./pages/Sports";

import ProductDetails
  from "./pages/ProductDetails";

import Cart
  from "./pages/Cart";

import About
  from "./pages/About";

import Contact
  from "./pages/Contact";

import NotFound
  from "./pages/NotFound";


function App() {

  return (

    <BrowserRouter>

      <Navbar />


      <Routes>


        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* SHOP + NESTED ROUTING */}

        <Route
          path="/shop"
          element={<Shop />}
        >

          <Route
            index
            element={
              <ProductList />
            }
          />


          <Route
            path="men"
            element={<Men />}
          />


          <Route
            path="women"
            element={<Women />}
          />


          <Route
            path="sports"
            element={<Sports />}
          />

        </Route>


        {/* PRODUCT */}

        <Route
          path="/product/:id"
          element={
            <ProductDetails />
          }
        />


        {/* CART */}

        <Route
          path="/cart"
          element={<Cart />}
        />


        {/* ABOUT */}

        <Route
          path="/about"
          element={<About />}
        />


        {/* CONTACT */}

        <Route
          path="/contact"
          element={<Contact />}
        />


        {/* 404 */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>


      <Footer />

    </BrowserRouter>

  );

}


export default App;