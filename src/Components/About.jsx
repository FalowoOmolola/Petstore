import { motion } from "framer-motion";
import Profile from "../assets/profile.jpg";

export default function About() {
  return (
     <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <img
              src={Profile}
              alt="Founder "
              className="rounded-2xl shadow-lg w-full max-w-sm object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              About Ziva PetStore
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
             Asaolu Ayomide Oluwaseyi is a trained Animal Health Specialist and
            certified Dog Breeder with 3 years of professional experience. He
            has extensive expertise in the health, nutrition, and management of
            dogs, cats, birds, and a variety of companion animals. Known for his
            commitment to animal welfare, Ayomide delivers reliable,
            knowledgeable, and compassionate care
            </p>
          </motion.div>
        </div>
      </section>
  );
}
