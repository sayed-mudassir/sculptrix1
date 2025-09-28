import { motion } from "framer-motion"

const Hero = function(){
    return <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Transform Your <span className="text-[#20c997]">Digital Presence</span>
          </h2>
          <p className="mt-6 text-gray-300 text-lg">
            We craft modern websites, powerful marketing strategies, and innovative solutions
            to help your business grow in the digital world.
          </p>
          <div className="mt-8 space-x-4">
            <a href="#services" className="px-6 py-3 bg-[#008080] rounded-xl font-semibold hover:bg-[#20c997] transition">Get Started</a>
            <a href="#portfolio" className="px-6 py-3 bg-gray-700 rounded-xl font-semibold hover:bg-gray-600 transition">Our Work</a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="md:w-1/2 mt-10 md:mt-0"
        >
          <motion.img
            src="/asset/hero-image.png"
            alt="Sculptrix Agency Hero"
            className="w-full rounded-2xl shadow-lg"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
          />
        </motion.div>
      </section>
}
export default Hero;