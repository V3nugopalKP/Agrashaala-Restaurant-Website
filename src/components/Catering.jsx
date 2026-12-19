
import {
  CalendarDays,
  Utensils,
  Users,
  Leaf,
  ArrowRight,
} from "lucide-react";

import "./Catering.css";

function Catering() {
  const features = [
    {
      icon: <CalendarDays />,
      title: "Special Occasions",
      description: "Food for memorable events",
    },
    {
      icon: <Utensils />,
      title: "Pure Vegetarian",
      description: "Delicious vegetarian food",
    },
    {
      icon: <Users />,
      title: "Events & Gatherings",
      description: "Catering for group occasions",
    },
  ];

  // Replace this with your actual common catering WhatsApp number.
  const cateringWhatsApp = "91XXXXXXXXXX";

  const message = encodeURIComponent(
    "Hello Agrashaala, I would like to enquire about your catering services."
  );

  return (
    <section
      className="catering-section reveal-section"
      id="catering"
    >
      <div className="catering-container">

        {/* Catering Image */}
        <div className="catering-image">
          <img
            src="/images/catering.png"
            alt="Agrashaala pure vegetarian catering services"
          />

          <div className="catering-image-badge">
            <Leaf size={20} />
            <span>Pure Vegetarian Catering</span>
          </div>
        </div>

        {/* Catering Content */}
        <div className="catering-content">

          <div className="catering-label">
            <span className="catering-label-line"></span>
            CATERING SERVICES
          </div>

          <h2>
            <span className="catering-orange">
              Make Every Occasion
            </span>
            <br />
            <span className="catering-green">
              Deliciously Special.
            </span>
          </h2>

          <p className="catering-description">
            Bring the taste of Agrashaala to your special occasions.
            We offer pure vegetarian catering services for your
            celebrations and gatherings.
          </p>

          {/* Feature Cards */}
          <div className="catering-features">
            {features.map((feature, index) => (
              <div className="catering-feature" key={index}>
                <div className="catering-feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Enquiry Button */}
          <a
            href={`https://wa.me/${cateringWhatsApp}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="catering-button"
          >
            Enquire for Catering
            <ArrowRight size={19} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default Catering;
