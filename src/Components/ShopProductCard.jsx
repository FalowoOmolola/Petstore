import { motion } from "framer-motion";

export default function ShopProductCard({ product }) {
  return (
    <motion.div
      className="bg-white p-4 rounded shadow hover:shadow-lg transition transform hover:scale-105"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-4"
      />
      <h3 className="font-semibold mb-2">{product.name}</h3>
      <p className="text-orange-500 font-bold">{product.price}</p>
      <button className="mt-2 w-full bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition">
        Add to Cart
      </button>
    </motion.div>
  );
}
