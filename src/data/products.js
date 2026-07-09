import ring from "../assets/images/ring.jpg";
import necklace from "../assets/images/necklace.jpg";
import earring from "../assets/images/earring.jpg";
import bracelet from "../assets/images/bracelet.jpg";

const products = [
  {
    id: 1,
    name: "Diamond Ring",
    price: 45000,
    image: ring,
    category: "Ring",
    description: "Beautiful diamond ring with premium finish."
  },
  {
    id: 2,
    name: "Gold Necklace",
    price: 80000,
    image: necklace,
    category: "Necklace",
    description: "Elegant gold necklace for special occasions."
  },
  {
    id: 3,
    name: "Pearl Earrings",
    price: 20000,
    image: earring,
    category: "Earring",
    description: "Stylish pearl earrings with modern design."
  },
  {
    id: 4,
    name: "Gold Bracelet",
    price: 35000,
    image: bracelet,
    category: "Bracelet",
    description: "Classic gold bracelet with elegant finish."
  }
];

export default products;