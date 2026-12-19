import { Leaf, Heart, Award } from "lucide-react";
import "./About.css";

function About() {
  const features = [
    {
      icon: <Leaf />,
      title: "Pure Vegetarian",
      description: "Fresh vegetarian dining",
    },
    {
      icon: <Heart />,
      title: "Made with Care",
      description: "Prepared with love",
    },
    {
      icon: <Award />,
      title: "Quality Food",
      description: "Taste in every bite",
    },
  ];

  return (
    <section className="about-section reveal-section" id="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="/images/restaurant.png"
            alt="Agrashaala restaurant exterior"
          />

          <div className="about-image-badge">
            <Leaf size={20} />
            <span>100% Pure Vegetarian</span>
          </div>
        </div>

        <div className="about-content">

          <div className="about-label">
            <span className="about-label-line"></span>
            ABOUT AGRASHAALA
          </div>

          <h2>
            <span className="about-orange">Good Food,</span>
            <br />
            <span className="about-green">Great Memories.</span>
          </h2>

          <p className="about-description">
            Welcome to Agrashaala, your destination for delicious pure
            vegetarian food. We bring together traditional flavours and
            delightful dining experiences to make every visit special.
          </p>

          <p className="about-description">
            From crispy South Indian favourites to flavourful starters,
            every dish is prepared to bring happiness to your table.
          </p>

          <div className="about-features">
            {features.map((feature, index) => (
              <div className="about-feature" key={index}>
                <div className="about-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;