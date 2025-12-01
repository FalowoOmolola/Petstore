import { useState } from "react";
import { motion } from "framer-motion";
import HeroImg1 from "../assets/HeroImg1.jpg";
import HeroImg2 from "../assets/HeroImg2.jpg";
import HeroImg3 from "../assets/HeroImg3.jpg";

export default function Hero() {
  const images = [HeroImg1, HeroImg2, HeroImg3];
  const [bgImage, setBgImage] = useState(images[0]);

  return (
    <motion.section
      className="relative h-[80vh] mt-20 w-full bg-cover bg-center flex items-center justify-center transition-all duration-700"
      style={{ backgroundImage: `url(${bgImage})` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Hero Text */}
      <motion.div
        className="relative z-10 p-6 md:p-8 rounded-lg text-center text-white max-w-2xl"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        <h1 className="text-[40px] md:text-5xl font-bold mb-2">Ziva Petstore</h1>
        <p className="text-md md:text-lg mb-6">Where pets feel loved</p>

        {/* CTA Buttons - side by side even on small screens */}
         <div className="flex flex-row justify-center items-center gap-2 sm:gap-4">
          <motion.button
            className="px-3 py-2 sm:px-6 sm:py-3 bg-[#dba736] border-2 border-[#cbaa60] text-white font-semibold rounded-2xl shadow-lg hover:bg-white hover:text-[#cbaa60] transition-all text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Shop Now
          </motion.button>

          <motion.button
            className="px-3 py-2 sm:px-6 sm:py-3 bg-white text-black font-semibold rounded-full shadow-lg hover:bg-gray-200 transition-all text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Vet
          </motion.button>
        </div>
      </motion.div>

      {/* Hero Cards */}
      <div className="absolute bottom-6 right-6 flex flex-row gap-2 sm:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className="w-20 sm:w-32 md:w-40 h-20 sm:h-24 md:h-28 rounded-xl overflow-hidden cursor-pointer shadow-lg border border-white/20"
            onClick={() => setBgImage(img)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={img}
              alt={`Hero card ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
