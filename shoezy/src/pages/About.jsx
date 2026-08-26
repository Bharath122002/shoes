function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p>ABOUT SHOEZY</p>

        <h1>
          We Believe Every Step
          <span>Should Feel Good.</span>
        </h1>

        <p>
          Shoezy brings together comfort,
          quality and modern style to help
          you find shoes that fit your lifestyle.
        </p>
      </section>


      <section className="about-content">

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1554130117-8e2c5f4a1a1f?auto=format&fit=crop&w=900&q=80"
            alt="Shoe collection"
          />

        </div>


        <div className="about-text">

          <p className="small-title">
            OUR STORY
          </p>

          <h2>
            More Than Just Shoes
          </h2>

          <p>
            Shoezy was created with a simple idea:
            finding great shoes should be easy,
            enjoyable and affordable.
          </p>

          <p>
            From everyday sneakers to sports shoes,
            we carefully bring together different
            styles so you can find something that
            matches your personality.
          </p>

          <div className="about-features">

            <div>
              <strong>500+</strong>
              <span>Styles</span>
            </div>

            <div>
              <strong>10K+</strong>
              <span>Happy Customers</span>
            </div>

            <div>
              <strong>4.8★</strong>
              <span>Average Rating</span>
            </div>

          </div>

        </div>

      </section>


      <section className="about-values">

        <div className="section-heading">

          <p>
            WHY SHOEZY
          </p>

          <h2>
            Made For Every Step
          </h2>

        </div>


        <div className="value-grid">

          <div className="value-card">

            <div>👟</div>

            <h3>
              Quality First
            </h3>

            <p>
              We focus on comfortable and
              reliable footwear.
            </p>

          </div>


          <div className="value-card">

            <div>✨</div>

            <h3>
              Modern Style
            </h3>

            <p>
              Discover styles that keep
              your everyday look fresh.
            </p>

          </div>


          <div className="value-card">

            <div>🚚</div>

            <h3>
              Easy Shopping
            </h3>

            <p>
              Simple browsing, secure
              checkout and easy returns.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;