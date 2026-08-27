import { Link } from "react-router-dom";

function About() {
  const benefits = [
    {
      number: "01",
      icon: "✦",
      title: "Quality First",
      text: "We focus on comfortable, reliable and stylish footwear."
    },
    {
      number: "02",
      icon: "✦",
      title: "Modern Style",
      text: "Discover styles that keep your everyday look fresh."
    },
    {
      number: "03",
      icon: "✦",
      title: "Easy Shopping",
      text: "Simple browsing, secure checkout and easy returns."
    }
  ];

  return (
    <main className="about-page">

      {/* HERO */}

      <section className="about-hero">

        <div className="about-hero-content">

          <span className="about-label">
            OUR STORY
          </span>

          <h1>
            More Than
            <br />
            Just <em>Shoes.</em>
          </h1>

          <p>
            Shoezy was created with a simple idea:
            finding great shoes should be easy,
            enjoyable and affordable.
          </p>

          <Link
            to="/shop"
            className="about-button"
          >
            Explore Collection →
          </Link>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
            alt="Shoe collection"
          />

          <div className="about-image-tag">
            SHOEZY
            <span>EST. 2026</span>
          </div>

        </div>

      </section>


      {/* STORY */}

      <section className="about-story">

        <div className="about-story-heading">

          <span>
            WHY SHOEZY
          </span>

          <h2>
            Made For
            <br />
            Every <em>Step.</em>
          </h2>

        </div>


        <div className="about-story-text">

          <p>
            From everyday sneakers to sports shoes,
            we carefully bring together different
            styles so you can find something that
            matches your personality.
          </p>

          <p>
            Whether you're heading to work,
            hitting the gym or simply going out
            with friends, Shoezy is here to help
            you step out with confidence.
          </p>

        </div>

      </section>


      {/* STATS */}

      <section className="about-stats">

        <div>
          <strong>500+</strong>
          <span>Styles</span>
        </div>

        <div>
          <strong>10K+</strong>
          <span>Happy Customers</span>
        </div>

        <div>
          <strong>4.8</strong>
          <span>Average Rating</span>
        </div>

        <div>
          <strong>24/7</strong>
          <span>Customer Support</span>
        </div>

      </section>


      {/* BENEFITS */}

      <section className="about-benefits">

        <div className="about-benefits-heading">

          <span>
            THE SHOEZY PROMISE
          </span>

          <h2>
            Why People
            <br />
            Choose <em>Us.</em>
          </h2>

        </div>


        <div className="about-benefit-grid">

          {benefits.map((benefit) => (

            <div
              className="about-benefit-card"
              key={benefit.number}
            >

              <div className="benefit-top">

                <span>
                  {benefit.number}
                </span>

                <b>
                  {benefit.icon}
                </b>

              </div>

              <h3>
                {benefit.title}
              </h3>

              <p>
                {benefit.text}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* CTA */}

      <section className="about-cta">

        <span>
          FIND YOUR NEXT PAIR
        </span>

        <h2>
          Your Style.
          <br />
          Your <em>Step.</em>
        </h2>

        <Link
          to="/shop"
          className="about-cta-button"
        >
          Shop Shoezy →
        </Link>

      </section>

    </main>
  );
}

export default About;