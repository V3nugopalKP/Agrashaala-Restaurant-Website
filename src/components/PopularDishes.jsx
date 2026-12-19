
import { Leaf } from "lucide-react";
import "./PopularDishes.css";

const dishes = [
  {
  
  name: "Agrashaala Meals",
  description: "A traditional vegetarian meal served with rice, curries and fresh accompaniments.",
  image: "/images/food/meals.png",
  tag: "Bestseller"
},
  {
    name: "Masala Dosa",
    description:
      "Crispy golden dosa filled with flavourful potato masala.",
    image: "/images/food/masala_dosa.png",
    tag: "Bestseller",
  },
  {
    name: "Ghee Roast",
    description:
      "A perfectly roasted crispy dosa enriched with aromatic ghee.",
    image: "/images/food/ghee_roast.png",
    tag: "Special",
  },
  {
    name: "Paneer 65",
    description:
      "Crispy paneer cubes tossed with Indian spices and curry leaves.",
    image: "/images/food/paneer_65.png",
    tag: "Special",
  },
  {
    name: "Gobi Manchurian",
    description:
      "Crispy cauliflower tossed in a flavourful Manchurian sauce.",
    image: "/images/food/gobi_manchurian.png",
    tag: "Favourite",
  },
  {
    name: "Mushroom Manchurian",
    description:
      "Mushrooms tossed with delicious Indo-Chinese flavours.",
    image: "/images/food/mushroom_manchurian.png",
    tag: "Special",
  },
];

function PopularDishes() {
  return (
    <section className="popular-section reveal-section" id="menu">

      <div className="popular-container">

        <div className="popular-heading">
          <span className="popular-subtitle">OUR MENU</span>

        <h2>
          <span className="heading-orange">Taste</span>{" "}
          <span className="heading-green">the</span>{" "}
          <span className="heading-orange">Best</span>{" "}
          <span className="heading-green">of</span>{" "}
          <span className="heading-orange">Agrashaala</span>
        </h2>

          <div className="menu-accent">
            <span className="accent-green"></span>
            <span className="accent-orange"></span>
            <span className="accent-green"></span>
          </div>

          <p>
            From crispy South Indian favourites to delicious
            Indo-Chinese starters, discover flavours worth
            coming back for.
          </p>
      </div>

        <div className="dishes-grid">
          {dishes.map((dish, index) => (
            <div className="dish-card" key={index}>

              <div className="dish-image-wrapper">
                <img
                  src={dish.image}
                  alt={dish.name}
                />

                <span className="dish-tag">
                  {dish.tag}
                </span>
              </div>

              <div className="dish-details">

                <div className="dish-title-row">
                  <h3>{dish.name}</h3>
                  <Leaf size={19} className="dish-leaf" />
                </div>

                <p>{dish.description}</p>

                <div className="dish-footer">
                  <span>PURE VEG</span>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="menu-bottom">
          <a href="#locations" className="full-menu-button">
            Visit Our Restaurant
          </a>
        </div>

      </div>
    </section>
  );
}

export default PopularDishes;
