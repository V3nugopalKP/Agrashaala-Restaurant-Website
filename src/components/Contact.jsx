
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  ShoppingBag,
  ArrowUpRight
} from "lucide-react";

import "./Contact.css";

const branches = [
  {
    id: 1,
    name: "Agrashaala – Payyanur",
    address:
      "3rd Floor, Magnum Mall, Main Road, Payyanur, Kannur, Kerala - 670307",
    phone: "9037341330",
    whatsapp: "919037341330",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Magnum+Mall+Payyanur+Kerala",
    zomatoLink:
      "https://www.zomato.com/search?q=Agrashaala%20Payyanur"
  },
  {
    id: 2,
    name: "Agrashaala – Taliparamba",
    address:
      "34-594/A, Chalathur, Kuppam, Taliparamba, Kannur, Kerala - 670502",
    phone: "6282325593",
    whatsapp: "916282325593",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Agrashaala+Taliparamba+Kerala",
    zomatoLink:
      "https://www.zomato.com/search?q=Agrashaala%20Taliparamba"
  }
];

function Contact() {
  return (
    <section className="contact-section reveal-section" id="contact">

      <div className="contact-heading">
        <span className="contact-label">
          <MessageCircle size={17} />
          GET IN TOUCH
        </span>

        <h2>
          Let's Stay <span className="orange-text">Connected.</span>
          <br />
          We'd Love to <span className="green-text">Hear From You.</span>
        </h2>

        <p>
          Visit us, book a table or order your favourite
          vegetarian food online.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-grid">

          {branches.map((branch, index) => (
            <div className="contact-card" key={branch.id}>

              <div className="branch-top">
                <div className="branch-icon">
                  <MapPin size={23} />
                </div>

                <span className="branch-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{branch.name}</h3>

              <div className="contact-info">
                <MapPin size={19} />
                <p>{branch.address}</p>
              </div>

              <div className="contact-info">
                <Phone size={19} />
                <a href={`tel:+91${branch.phone}`}>
                  +91 {branch.phone}
                </a>
              </div>

              <div className="contact-actions">

                <a
                  href={`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(
                    `Hello Agrashaala, I would like to enquire about table booking at ${branch.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-button whatsapp-button"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>

                <a
                  href={branch.zomatoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-button zomato-button"
                >
                  <ShoppingBag size={18} />
                  Order Online
                </a>

              </div>

              <a
                href={branch.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="location-link"
              >
                View Location
                <ArrowUpRight size={17} />
              </a>

            </div>
          ))}

        </div>

        <div className="social-section">

          <div className="social-content">
            <span className="social-label">
              FOLLOW OUR JOURNEY
            </span>

            <h3>
              Follow <span>Agrashaala</span>
            </h3>

            <p>
              Discover our food, latest updates and special moments.
              Stay connected with us!
            </p>
          </div>

          <div className="social-buttons">

            {/* Facebook */}
            <a
              href="https://www.facebook.com/people/Agrashaala-Pure-Veg-Restaurant/100071826609122/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-button facebook-button"
            >
              <span className="facebook-icon">f</span>
              Facebook
              <ArrowUpRight size={16} />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/agrashala_pure_veg_hotel/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-button instagram-button"
            >
              <span className="instagram-icon">◎</span>
              Instagram
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
