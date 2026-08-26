import {
  useEffect,
  useState
} from "react";


function useProducts(
  category = "all"
) {

  const [
    products,
    setProducts
  ] = useState([]);


  const [
    loading,
    setLoading
  ] = useState(true);


  const [
    error,
    setError
  ] = useState("");


  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

          setLoading(true);

          setError("");


          let urls = [];


          /* MEN */

          if (category === "men") {

            urls = [

              "https://dummyjson.com/products/category/mens-shoes"

            ];

          }


          /* WOMEN */

          else if (
            category === "women"
          ) {

            urls = [

              "https://dummyjson.com/products/category/womens-shoes"

            ];

          }


          /* SPORTS */

          else if (
            category === "sports"
          ) {

            urls = [

              "https://dummyjson.com/products/category/mens-shoes",

              "https://dummyjson.com/products/category/womens-shoes"

            ];

          }


          /* ALL SHOES */

          else {

            urls = [

              "https://dummyjson.com/products/category/mens-shoes",

              "https://dummyjson.com/products/category/womens-shoes"

            ];

          }


          const responses =
            await Promise.all(

              urls.map(
                (url) =>
                  fetch(url)
              )

            );


          for (
            const response
            of responses
          ) {

            if (!response.ok) {

              throw new Error(
                "Failed to fetch products"
              );

            }

          }


          const data =
            await Promise.all(

              responses.map(
                (response) =>
                  response.json()
              )

            );


          const allProducts =
            data.flatMap(
              (item) =>
                item.products || []
            );


          setProducts(
            allProducts
          );


        }

        catch (err) {

          setError(
            err.message ||
            "Something went wrong"
          );

        }

        finally {

          setLoading(false);

        }

      };


    fetchProducts();

  }, [category]);


  return {

    products,

    loading,

    error

  };

}


export default useProducts;