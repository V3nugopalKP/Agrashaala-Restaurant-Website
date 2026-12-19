
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Star,
  Send,
  MessageSquare,
  Heart,
  Leaf
} from "lucide-react";

import "./Feedback.css";

function Feedback() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          to_email: "agrashaala.feedback@example.com",
          customer_name: name,
          rating: `${rating}/5`,
          feedback: message,
        },
        {
          publicKey: "YOUR_PUBLIC_KEY",
        }
      );

      setStatus("Thank you! Your feedback has been sent successfully.");
      setName("");
      setRating(5);
      setMessage("");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Unable to send feedback. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="feedback-section reveal-section" id="feedback">

      <div className="feedback-wrapper">

        {/* Left Introduction */}
        <div className="feedback-intro">

          <span className="feedback-label">
            <MessageSquare size={17} />
            CUSTOMER FEEDBACK
          </span>

          <h2>
            Your Experience,
            <br />
            <span>Our Motivation.</span>
          </h2>

          <p className="feedback-description">
            At Agrashaala, every meal is prepared with care
            and every customer matters. Tell us about your
            experience and help us make your next visit even better.
          </p>

          <div className="feedback-highlight">

            <div className="highlight-icon">
              <Heart size={25} />
            </div>

            <div>
              <h3>Your Voice Matters!</h3>
              <p>
                Your suggestions and appreciation inspire us
                to deliver better food and service every day.
              </p>
            </div>

          </div>

          <div className="feedback-promise">
            <Leaf size={20} />
            <span>Serving happiness, one meal at a time.</span>
          </div>

        </div>

        {/* Right Feedback Form */}
        <div className="feedback-form-card">

          <div className="form-heading">
            <span className="form-small-label">WE VALUE YOUR OPINION</span>
            <h3>Share Your Experience</h3>
            <p>It only takes a minute to share your thoughts.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="customer-name">Your Name</label>

              <input
                id="customer-name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Rate Your Experience</label>

              <div className="rating-container">

                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className={star <= rating ? "active" : ""}
                      aria-label={`Rate ${star} out of 5`}
                      aria-pressed={rating === star}
                    >
                      <Star size={29} fill="currentColor" />
                    </button>
                  ))}
                </div>

                <span className="rating-value">
                  {rating}/5
                </span>

              </div>
            </div>

            <div className="form-group">
              <label htmlFor="customer-feedback">Your Feedback</label>

              <textarea
                id="customer-feedback"
                placeholder="Tell us what you loved or what we can improve..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                required
              />
            </div>

            <button
              type="submit"
              className="feedback-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Submit Feedback"}
              {!sending && <Send size={18} />}
            </button>

            {status && (
              <p className="feedback-status" role="status">
                {status}
              </p>
            )}

          </form>

          <div className="form-footer">
            <Heart size={15} />
            Thank you for choosing Agrashaala!
          </div>

        </div>

      </div>

    </section>
  );
}

export default Feedback;
