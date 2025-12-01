import { motion } from "framer-motion";
import CatCollar from "../assets/CatCollar.jpg"
import CollapsibleCage from "../assets/CollapsibleCages.jpg"
import NonRustPlates from "../assets/NonRustPlates.jpg"
import ZitoPuppyMilk from "../assets/ZitoPuppyMilk.jpg"
import ClassandClawsMilk from "../assets/ClassandClawsMilk.jpg"

const products = [
  { name: "Cat fashionable collar with bell", image: CatCollar , price: "#1,500" },
  { name: "Different sizes of collapsible cages", image: CollapsibleCage, price: "$20" },
  { name: "Non rust stainless plates", image: NonRustPlates, price: "$15" },
  { name: "Class and class milk replacer for dogs and cat", image: ClassandClawsMilk , price: "#10,000" },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold mb-10"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Featured Products
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition transform hover:scale-105"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded mb-4"
              />
              <h3 className="font-semibold mb-2">{product.name}</h3>
              <p className="text-orange-500 font-bold">{product.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
