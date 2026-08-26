import {
  useMemo
} from "react";

import {
  useSearchParams
} from "react-router-dom";

import ProductCard
  from "../components/ProductCard";

import useProducts
  from "../hooks/useProducts";


function ProductList({
  category
}) {


  const [
    searchParams,
    setSearchParams
  ] = useSearchParams();


  const search =
    searchParams.get(
      "search"
    ) || "";


  const urlCategory =
    searchParams.get(
      "category"
    ) || "";


  const sort =
    searchParams.get(
      "sort"
    ) || "default";


  const selectedCategory =
    category ||
    urlCategory ||
    "all";


  const {
    products,
    loading,
    error
  } = useProducts(
    selectedCategory
  );


  /* SEARCH */

  const handleSearch = (
    event
  ) => {

    const value =
      event.target.value;


    const params =
      new URLSearchParams(
        searchParams
      );


    if (value.trim()) {

      params.set(
        "search",
        value
      );

    }

    else {

      params.delete(
        "search"
      );

    }


    setSearchParams(
      params
    );

  };


  /* SORT */

  const handleSort = (
    event
  ) => {

    const value =
      event.target.value;


    const params =
      new URLSearchParams(
        searchParams
      );


    if (
      value === "default"
    ) {

      params.delete(
        "sort"
      );

    }

    else {

      params.set(
        "sort",
        value
      );

    }


    setSearchParams(
      params
    );

  };


  /* CLEAR */

  const clearFilters = () => {

    setSearchParams({});

  };


  /* FILTER */

  const filteredProducts =
    useMemo(() => {

      let result =
        [...products];


      /* SEARCH */

      if (search.trim()) {

        result =
          result.filter(
            (product) => {

              const title =
                product.title
                  .toLowerCase();


              const description =
                product.description
                  .toLowerCase();


              return (

                title.includes(
                  search.toLowerCase()
                )

                ||

                description.includes(
                  search.toLowerCase()
                )

              );

            }
          );

      }


      /* SORT */

      if (sort === "low") {

        result.sort(
          (a, b) =>
            a.price - b.price
        );

      }


      if (sort === "high") {

        result.sort(
          (a, b) =>
            b.price - a.price
        );

      }


      if (sort === "rating") {

        result.sort(
          (a, b) =>
            b.rating - a.rating
        );

      }


      return result;

    }, [

      products,

      search,

      sort

    ]);


  return (

    <div className="product-list-page">


      {/* FILTER BAR */}

      <div className="filter-bar">


        <div className="shop-search">

          <span>
            🔍
          </span>

          <input
            type="text"
            placeholder="Search shoes..."
            value={search}
            onChange={
              handleSearch
            }
          />

        </div>


        {/* CATEGORY */}

        {!category && (

          <select
            className="category-filter"
            value={urlCategory}
            onChange={(event) => {

              const params =
                new URLSearchParams(
                  searchParams
                );


              const value =
                event.target.value;


              if (value) {

                params.set(
                  "category",
                  value
                );

              }

              else {

                params.delete(
                  "category"
                );

              }


              setSearchParams(
                params
              );

            }}
          >

            <option value="">
              All Shoes
            </option>

            <option value="men">
              Men Shoes
            </option>

            <option value="women">
              Women Shoes
            </option>

            <option value="sports">
              Sports Shoes
            </option>

          </select>

        )}


        {/* SORT */}

        <select
          value={sort}
          onChange={
            handleSort
          }
        >

          <option value="default">
            Sort By
          </option>

          <option value="low">
            Price: Low to High
          </option>

          <option value="high">
            Price: High to Low
          </option>

          <option value="rating">
            Highest Rated
          </option>

        </select>


        {(search ||
          urlCategory ||
          sort !== "default") && (

          <button
            className="clear-filter"
            onClick={
              clearFilters
            }
          >
            Clear
          </button>

        )}

      </div>


      {/* HEADING */}

      <div className="product-list-heading">

        <div>

          <p>

            {selectedCategory === "men"
              ? "MEN SHOES"

              : selectedCategory === "women"
              ? "WOMEN SHOES"

              : selectedCategory === "sports"
              ? "SPORTS SHOES"

              : "SHOE COLLECTION"}

          </p>


          <h2>

            {search

              ? `Results for "${search}"`

              : selectedCategory === "men"

              ? "Men's Shoes"

              : selectedCategory === "women"

              ? "Women's Shoes"

              : selectedCategory === "sports"

              ? "Sports Shoes"

              : "Popular Shoes"

            }

          </h2>

        </div>


        <span>

          {filteredProducts.length}
          {" "}products

        </span>

      </div>


      {/* LOADING */}

      {loading && (

        <div className="status-box">

          <div className="loader"></div>

          <h3>
            Loading shoes...
          </h3>

        </div>

      )}


      {/* ERROR */}

      {error && (

        <div className="error-box">

          <h3>
            Unable to load shoes
          </h3>

          <p>
            {error}
          </p>

        </div>

      )}


      {/* PRODUCTS */}

      {!loading &&
        !error &&
        filteredProducts.length > 0 && (

          <div className="product-grid">

            {filteredProducts.map(
              (product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                />

              )
            )}

          </div>

        )}


      {/* EMPTY */}

      {!loading &&
        !error &&
        filteredProducts.length === 0 && (

          <div className="empty-products">

            <div>
              🔎
            </div>

            <h3>
              No shoes found
            </h3>

            <p>
              Try another search.
            </p>

            <button
              onClick={
                clearFilters
              }
            >
              Show All Shoes
            </button>

          </div>

        )}

    </div>

  );

}


export default ProductList;