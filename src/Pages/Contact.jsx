import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      className="py-16 container mx-auto px-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>

      <div className="max-w-xl mx-auto bg-gray-50 p-8 rounded shadow">
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <textarea
            placeholder="Message"
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button className="w-full bg-orange-500 text-white px-4 py-3 rounded hover:bg-orange-600 transition">
            Send Message
          </button>
        </form>
      </div>
    </motion.section>
  );
}
