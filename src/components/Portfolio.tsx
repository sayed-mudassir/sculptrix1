import { motion } from "framer-motion"

const Portfolio = function(){
    return <section id="portfolio" className="px-8 py-20">
        <h3 className="text-3xl font-bold text-center mb-12 text-[#ffd700]">Our Portfolio</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map((item) => (
            <motion.div key={item} whileHover={{ scale: 1.05 }} className="bg-[#0a192f] rounded-2xl overflow-hidden shadow-lg">
              <img src={`/portfolio-${item}.jpg`} alt={`Portfolio ${item}`} className="w-full h-56 object-cover" />
              <div className="p-4 text-center text-gray-300 font-medium">Project {item}</div>
            </motion.div>
          ))}
        </div>
      </section>
}
export default Portfolio;