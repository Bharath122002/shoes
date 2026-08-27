import { useRef, useState } from "react";

function Contact() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });

    formRef.current?.reset();

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <main className="contact-page">

      {/* HERO */}

      <section className="contact-hero">

        <div className="contact-hero-content">

          <span>
            GET IN TOUCH
          </span>

          <h1>
            Let's Talk
            <br />
            <em>Shoezy.</em>
          </h1>

          <p>
            Have a question about your order,
            products or anything else?
            Our team is always happy to help.
          </p>

        </div>

        <div className="contact-hero-number">
          01
        </div>

      </section>


      {/* CONTACT CONTENT */}

      <section className="contact-content">

        {/* LEFT */}

        <div className="contact-info">

          <span className="contact-label">
            CONTACT DETAILS
          </span>

          <h2>
            We're here
            <br />
            to <em>help.</em>
          </h2>

          <p>
            Whether you need help finding the
            right pair or have a question about
            an existing order, reach out to us.
          </p>


          <div className="contact-details">

            <div className="contact-detail">

              <div className="contact-icon">
                ✉
              </div>

              <div>
                <span>Email</span>
                <strong>
                  support@shoezy.com
                </strong>
              </div>

            </div>


            <div className="contact-detail">

              <div className="contact-icon">
                ☎
              </div>

              <div>
                <span>Phone</span>
                <strong>
                  +91 93914 06825
                </strong>
              </div>

            </div>


            <div className="contact-detail">

              <div className="contact-icon">
                ⌖
              </div>

              <div>
                <span>Available</span>
                <strong>
                  Mon – Sat, 9 AM – 7 PM
                </strong>
              </div>

            </div>

          </div>

        </div>


        {/* FORM */}

        <div className="contact-form-box">

          {submitted ? (

            <div className="contact-success">

              <div className="success-icon">
                ✓
              </div>

              <h3>
                Message Sent!
              </h3>

              <p>
                Thanks for reaching out.
                Our team will get back to
                you shortly.
              </p>

              <button
                onClick={() =>
                  setSubmitted(false)
                }
              >
                Send Another Message
              </button>

            </div>

          ) : (

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
            >

              <div className="form-heading">

                <span>
                  SEND A MESSAGE
                </span>

                <h3>
                  How can we help?
                </h3>

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  {errors.name && (
                    <small>
                      {errors.name}
                    </small>
                  )}

                </div>


                <div className="form-group">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  {errors.email && (
                    <small>
                      {errors.email}
                    </small>
                  )}

                </div>

              </div>


              <div className="form-group">

                <label>
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="What can we help with?"
                  value={formData.subject}
                  onChange={handleChange}
                />

                {errors.subject && (
                  <small>
                    {errors.subject}
                  </small>
                )}

              </div>


              <div className="form-group">

                <label>
                  Message
                </label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={handleChange}
                />

                {errors.message && (
                  <small>
                    {errors.message}
                  </small>
                )}

              </div>


              <button
                type="submit"
                className="contact-submit"
              >
                Send Message
                <span>→</span>
              </button>

            </form>

          )}

        </div>

      </section>


      {/* FAQ STYLE SECTION */}

      <section className="contact-bottom">

        <span>
          NEED QUICK HELP?
        </span>

        <h2>
          We've got
          <em> answers.</em>
        </h2>

        <div className="contact-help-grid">

          <div>
            <strong>
              Order Support
            </strong>

            <p>
              Need help tracking or
              understanding your order?
            </p>
          </div>

          <div>
            <strong>
              Product Questions
            </strong>

            <p>
              Not sure which pair is right
              for you? Ask our team.
            </p>
          </div>

          <div>
            <strong>
              Returns & Exchanges
            </strong>

            <p>
              We'll make your return
              experience simple.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;