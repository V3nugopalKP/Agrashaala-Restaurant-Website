
import { ArrowRight, Leaf } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="hero-label">
          <Leaf size={16} />
          <span>100% PURE VEGETARIAN</span>
        </div>

        <h1>
          <span className="hero-orange">Fresh Flavours,</span>
          <br />
          <span className="hero-green">Happy Moments.</span>
        </h1>

        <p className="hero-description">
          Welcome to Agrashaala, where delicious vegetarian
          food brings people together. Enjoy fresh flavours,
          delightful dishes and memorable dining experiences.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="hero-primary-btn">
            Explore Our Menu
            <ArrowRight size={18} />
          </a>

          <a href="#booking" className="hero-secondary-btn">
            Book a Table
          </a>
        </div>

        <div className="hero-note">
          <span></span>
          Good Food. Great Memories.
        </div>

      </div>

      <div className="hero-image">
        <img
          src="/images/hero_food.png"
          alt="Delicious vegetarian food at Agrashaala"
        />

        <div className="hero-image-label">
          <Leaf size={18} />
          <span>Made with Freshness</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
