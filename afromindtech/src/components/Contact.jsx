import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSending(true);
    setSubmitted(false);
    setError("");

    try {
      await emailjs.sendForm(
        "service_cu7b4r5",
        "template_xbls5u5",
        event.target,
        {
          publicKey: "UgyIqWJ8Xg3QyB4r1",
        }
      );

      setSubmitted(true);
      event.target.reset();
    } catch (err) {
      console.error("EmailJS Error:", err);

      setError(
        "Something went wrong while sending your enquiry. Please try again or contact us on WhatsApp."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact">
      <h2 className="section-title">
        Start Your Project
      </h2>

      <p className="contact-intro">
        Tell us about your project and we will get back to you.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="field">
            <label htmlFor="name">
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              required
            />
          </div>


          <div className="field">
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Your email address"
              required
            />
          </div>


          <div className="field">
            <label htmlFor="phone">
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Your phone number"
            />
          </div>


          <div className="field">
            <label htmlFor="service">
              Service
            </label>

            <select
              id="service"
              name="service"
              required
            >
              <option value="">
                Select a service
              </option>

              <option value="student-portfolio">
                🎓 Student Portfolio — R400 Special
              </option>

              <option value="website">
                Website Development
              </option>

              <option value="saas">
                SaaS Platforms
              </option>

              <option value="mobile">
                Mobile Applications
              </option>

              <option value="ml">
                Machine Learning
              </option>

              <option value="ai">
                AI Agents
              </option>

              <option value="automation">
                AI Automation
              </option>
            </select>
          </div>


          <div className="field">
            <label htmlFor="budget">
              Budget Range
            </label>

            <select
              id="budget"
              name="budget"
              required
            >
              <option value="">
                Select your budget
              </option>

              <option value="R400 - R1,000">
                R400 - R1,000
              </option>

              <option value="R1,000 - R2,500">
                R1,000 - R2,500
              </option>

              <option value="R2,500 - R5,000">
                R2,500 - R5,000
              </option>

              <option value="R5,000 - R10,000">
                R5,000 - R10,000
              </option>

              <option value="R10,000+">
                R10,000+
              </option>

              <option value="Not sure yet">
                Not sure yet
              </option>
            </select>
          </div>


          <div className="field full">
            <label htmlFor="message">
              Project Details
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your project..."
              required
            />
          </div>

        </div>


        <button
          type="submit"
          className="submit"
          disabled={sending}
        >
          {sending
            ? "Sending..."
            : "Send Quote Request"}
        </button>


        {submitted && (
          <p className="success-message">
            Thanks! Your project request has been received.
            We will get back to you shortly.
          </p>
        )}


        {error && (
          <p
            className="success-message"
            style={{ color: "#ff6b6b" }}
          >
            {error}
          </p>
        )}
      </form>


      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border: "1px solid #315d18",
          borderRadius: "12px",
          background: "rgba(124, 252, 0, 0.04)",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            marginBottom: "8px",
            color: "#7cfc00",
          }}
        >
          🎓 Student Portfolio Special
        </h3>

        <p
          style={{
            marginBottom: "6px",
            color: "#ccc",
          }}
        >
          50% OFF Professional Student Portfolio
        </p>

        <strong
          style={{
            color: "#7cfc00",
            fontSize: "24px",
          }}
        >
          R400
        </strong>

        <p
          style={{
            marginTop: "8px",
            color: "#888",
            fontSize: "13px",
          }}
        >
          Limited launch special
        </p>
      </div>


      <div
        style={{
          marginTop: "25px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            marginBottom: "12px",
            color: "#888",
          }}
        >
          Prefer WhatsApp?
        </p>

        <a
          href="https://wa.me/27677267091"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "12px 22px",
            border: "1px solid #7cfc00",
            borderRadius: "8px",
            color: "#7cfc00",
            textDecoration: "none",
            fontWeight: "700",
          }}
        >
          Chat with Afromind Tech on WhatsApp
        </a>
      </div>

    </section>
  );
}