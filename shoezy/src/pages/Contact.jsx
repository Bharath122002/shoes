import {
  useRef,
  useState
} from "react";


function Contact() {

  const nameInput = useRef(null);


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });


  const [errors, setErrors] = useState({});


  const [submitted, setSubmitted] =
    useState(false);


  const handleChange = (event) => {

    const {
      name,
      value
    } = event.target;


    setFormData({
      ...formData,
      [name]: value
    });


    setErrors({
      ...errors,
      [name]: ""
    });


    setSubmitted(false);

  };


  const validateForm = () => {

    const newErrors = {};


    if (!formData.name.trim()) {

      newErrors.name =
        "Please enter your name.";

    }


    if (!formData.email.trim()) {

      newErrors.email =
        "Please enter your email.";

    } else if (
      !/\S+@\S+\.\S+/.test(
        formData.email
      )
    ) {

      newErrors.email =
        "Please enter a valid email.";

    }


    if (!formData.subject.trim()) {

      newErrors.subject =
        "Please enter a subject.";

    }


    if (!formData.message.trim()) {

      newErrors.message =
        "Please enter your message.";

    } else if (
      formData.message.trim().length < 10
    ) {

      newErrors.message =
        "Message should contain at least 10 characters.";

    }


    return newErrors;

  };


  const handleSubmit = (event) => {

    event.preventDefault();


    const validationErrors =
      validateForm();


    if (
      Object.keys(
        validationErrors
      ).length > 0
    ) {

      setErrors(
        validationErrors
      );

      return;

    }


    setSubmitted(true);


    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });


    nameInput.current.focus();

  };


  return (

    <main className="contact-page">


      {/* HEADER */}

      <section className="contact-hero">

        <p>
          GET IN TOUCH
        </p>

        <h1>
          We'd Love To
          <span>Hear From You.</span>
        </h1>

        <p>
          Have a question about your order,
          products or anything else?
          Send us a message.
        </p>

      </section>


      {/* CONTACT CONTENT */}

      <section className="contact-content">


        {/* INFO */}

        <div className="contact-info">

          <p className="small-title">
            CONTACT US
          </p>

          <h2>
            Let's Talk
          </h2>

          <p>
            Our team is here to help you
            with any questions or concerns.
          </p>


          <div className="contact-details">


            <div className="contact-detail">

              <div>
                📞
              </div>

              <div>

                <strong>
                  Phone
                </strong>

                <span>
                  +91 93914 06825
                </span>

              </div>

            </div>


            <div className="contact-detail">

              <div>
                ✉️
              </div>

              <div>

                <strong>
                  Email
                </strong>

                <span>
                  support@shoezy.com
                </span>

              </div>

            </div>


            <div className="contact-detail">

              <div>
                📍
              </div>

              <div>

                <strong>
                  Location
                </strong>

                <span>
                  Hyderabad, India
                </span>

              </div>

            </div>


          </div>

        </div>


        {/* FORM */}

        <div className="contact-form-box">

          {submitted && (

            <div className="success-message">

              ✓

              <div>

                <strong>
                  Message Sent!
                </strong>

                <p>
                  Thank you for contacting
                  Shoezy. We'll get back to you soon.
                </p>

              </div>

            </div>

          )}


          <form
            onSubmit={handleSubmit}
          >


            {/* NAME */}

            <div className="form-group">

              <label>
                Name
              </label>

              <input
                ref={nameInput}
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


            {/* EMAIL */}

            <div className="form-group">

              <label>
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

              {errors.email && (

                <small>
                  {errors.email}
                </small>

              )}

            </div>


            {/* SUBJECT */}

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


            {/* MESSAGE */}

            <div className="form-group">

              <label>
                Message
              </label>

              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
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
              Send Message →
            </button>


          </form>

        </div>

      </section>


    </main>

  );

}


export default Contact;