
import { MapPin, MessageCircle, Navigation } from "lucide-react";
import "./Locations.css";

const branches = [
  {
    id: 1,
    label: "PAYYANUR BRANCH",
    name: "Agrashaala – Payyanur",
    location:
      "3rd Floor, Magnum Mall, Main Road, Payyanur, Kannur, Kerala - 670307",
    description:
      "Visit our Payyanur branch and enjoy delicious pure vegetarian food with family and friends.",
    image: "/images/payyanur.png",
    whatsapp: "919999999999",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Magnum+Mall+Payyanur+Kerala",
  },
  {
    id: 2,
    label: "TALIPARAMBA BRANCH",
    name: "Agrashaala – Taliparamba",
    location:
      "Kasaragod - Kannur Road, Chiravakku, Taliparamba, Kannur, Kerala - 670502",
    description:
      "Experience the taste of Agrashaala at our Taliparamba branch with delicious vegetarian favourites.",
    image: "/images/taliparamba.png",
    whatsapp: "919999999999",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Agrashaala+Veg+Restaurant+Chiravakku+Taliparamba",
  },
];

function Locations() {
  return (
    <section
      className="locations-section reveal-section"
      id="locations"
    >
      <div className="locations-container">

        {/* Section Heading */}

        <div className="locations-heading">

          <span className="locations-subtitle">
            <MapPin size={17} />
            OUR LOCATIONS
          </span>

          <h2>
            <span className="location-orange">Visit</span>{" "}
            <span className="location-green">Agrashaala</span>
            <br />
            <span className="location-orange">Near You</span>
          </h2>

          <div className="location-accent">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Two locations, one love for delicious pure vegetarian food.
            Visit the Agrashaala branch nearest to you.
          </p>

        </div>

        {/* Branch Cards */}

        <div className="locations-grid">

          {branches.map((branch, index) => (
            <div className="location-card" key={branch.id}>

              {/* Branch Image */}

              <div className="location-image">

                <img
                  src={branch.image}
                  alt={branch.name}
                  loading="lazy"
                />

                <span className="branch-label">
                  {branch.label}
                </span>

              </div>

              {/* Branch Details */}

              <div className="location-details">

                <div className="location-title-row">

                  <h3>{branch.name}</h3>

                  <span className={`branch-number branch-number-${index + 1}`}>
                    0{branch.id}
                  </span>

                </div>

                <p className="location-address">
                  <MapPin size={19} />
                  <span>{branch.location}</span>
                </p>

                <p className="location-description">
                  {branch.description}
                </p>

                <div className="location-divider"></div>

                {/* Buttons */}

                <div className="location-actions">

                  <a
                    href={branch.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location-button map-button"
                  >
                    <Navigation size={17} />
                    Get Directions
                  </a>

                  <a
                    href={`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(
                      `Hello Agrashaala, I would like to enquire about table booking at ${branch.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location-button booking-button"
                  >
                    <MessageCircle size={17} />
                    Book a Table
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Locations;
