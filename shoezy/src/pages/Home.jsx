import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";

function Home() {
  const [showAll, setShowAll] = useState(false);

  const {
    products,
    loading,
    error
  } = useProducts();

  const featuredProducts = useMemo(() => {
    const sorted = [...products].sort(
      (a, b) => b.rating - a.rating
    );

    return showAll
      ? sorted.slice(0, 8)
      : sorted.slice(0, 4);
  }, [products, showAll]);

  const categories = [
    {
      title: "Men Shoes",
      description: "Everyday styles for modern men",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
      link: "/shop/men"
    },
    {
      title: "Women Shoes",
      description: "Elegant styles made for you",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900",
      link: "/shop/women"
    },
    {
      title: "Sports Shoes",
      description: "Performance for every move",
      image:
        "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900",
      link: "/shop/sports"
    }
  ];

  return (
    <main className="premium-home">

      {/* HERO */}

      <section className="premium-hero">

        <div className="premium-noise"></div>

        <div className="premium-glow premium-glow-one"></div>
        <div className="premium-glow premium-glow-two"></div>

        <div className="premium-hero-content">

          <span className="premium-eyebrow">
            SHOEZY / NEW COLLECTION 2026
          </span>

          <h1>
            Walk
            <br />
            <em>Different.</em>
          </h1>

          <p>
            Shoes that don't just complete
            your outfit. They become part
            of your story.
          </p>

          <div className="premium-actions">

            <Link
              to="/shop"
              className="premium-primary"
            >
              Explore Collection
              <span>→</span>
            </Link>

            <Link
              to="/shop/sports"
              className="premium-secondary"
            >
              Sports Collection
            </Link>

          </div>

          <div className="premium-mini-stats">

            <div>
              <strong>500+</strong>
              <span>Styles</span>
            </div>

            <div>
              <strong>10K+</strong>
              <span>Customers</span>
            </div>

            <div>
              <strong>4.8</strong>
              <span>Rating</span>
            </div>

          </div>

        </div>

        <div className="premium-hero-product">

          <div className="premium-orbit orbit-one"></div>
          <div className="premium-orbit orbit-two"></div>

          <div className="premium-shoe-shadow"></div>

          <img
            src="https://d2f594itnhlick.cloudfront.net/media/mageplaza/blog/post/w/h/whatsapp_image_2023-06-23_at_12.20.11.jpeg"
            alt="SHOEZY featured sneaker"
          />

          <div className="premium-price-tag">

            <span>STARTING FROM</span>

            <strong>₹3,999</strong>

          </div>

          <div className="premium-sale-tag">
            30% OFF
          </div>

        </div>

        <div className="premium-scroll">
          SCROLL
          <span></span>
        </div>

      </section>


      {/* TRENDING */}

      <section className="trending-section">

        <div className="premium-section-heading">

          <div>
            <span>CURATED FOR YOU</span>

            <h2>
              Trending Now
            </h2>

            <p>
              The pairs everyone is talking about.
            </p>
          </div>

          <Link to="/shop">
            View Collection →
          </Link>

        </div>


        {loading && (

          <div className="premium-loading">

            <div className="premium-spinner"></div>

            <p>
              Finding your next favourite pair...
            </p>

          </div>

        )}


        {error && (

          <div className="premium-error">

            <h3>
              Something went wrong
            </h3>

            <p>
              Please try again later.
            </p>

          </div>

        )}


        {!loading &&
          !error &&
          featuredProducts.length > 0 && (

            <div className="premium-products">

              {featuredProducts.map(
                (product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                )
              )}

            </div>

          )}


        {!loading &&
          !error &&
          products.length > 4 && (

            <div className="show-more-wrapper">

              <button
                className="show-more-button"
                onClick={() =>
                  setShowAll(!showAll)
                }
              >
                {showAll
                  ? "Show Less"
                  : "Show More Shoes"}
              </button>

            </div>

          )}

      </section>


      {/* CATEGORIES */}

      <section className="premium-categories">

        <div className="premium-section-heading centered">

          <span>SHOP YOUR WAY</span>

          <h2>
            Find Your Pair
          </h2>

          <p>
            From everyday essentials to
            performance kicks.
          </p>

        </div>


        <div className="premium-category-grid">

          {categories.map(
            (category) => (

              <CategoryCard
                key={category.title}
                title={category.title}
                description={category.description}
                image={category.image}
                link={category.link}
              />

            )
          )}

        </div>

      </section>


      {/* OFFER */}

      <section className="premium-offer">

        <div className="offer-content">

          <span>
            LIMITED TIME
          </span>

          <h2>
            Step Into
            <br />
            Something New.
          </h2>

          <p>
            Get flat 30% off on selected
            styles. Your next favourite pair
            might be one click away.
          </p>

          <Link
            to="/shop"
            className="offer-button"
          >
            Shop The Sale →
          </Link>

        </div>


        <div className="offer-number">
          30%
        </div>

      </section>


      {/* WHY SHOEZY */}

      <section className="premium-benefits">

        <div className="premium-section-heading centered">

          <span>THE SHOEZY PROMISE</span>

          <h2>
            More Than Just Shoes.
          </h2>

        </div>


        <div className="premium-benefit-grid">

          <div className="premium-benefit">

            <div>01</div>

            <h3>
              Premium Style
            </h3>

            <p>
              Carefully selected designs
              for people who like to stand out.
            </p>

          </div>


          <div className="premium-benefit">

            <div>02</div>

            <h3>
              Everyday Comfort
            </h3>

            <p>
              Because looking good means
              nothing if your feet aren't happy.
            </p>

          </div>


          <div className="premium-benefit">

            <div>03</div>

            <h3>
              Easy Returns
            </h3>

            <p>
              Changed your mind?
              We've made returns simple.
            </p>

          </div>


          <div className="premium-benefit">

            <div>04</div>

            <h3>
              Secure Shopping
            </h3>

            <p>
              Your information and payments
              are handled with care.
            </p>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="premium-final">

        <span>
          YOUR NEXT PAIR IS WAITING
        </span>

        <h2>
          Ready to
          <em> Step Up?</em>
        </h2>

        <Link
          to="/shop"
          className="premium-final-button"
        >
          Start Shopping →
        </Link>

      </section>

    </main>
  );
}

export default Home;