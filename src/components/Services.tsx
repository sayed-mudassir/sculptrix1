import { motion } from "framer-motion";
import { JSX } from "react";
import { FaBullhorn, FaLaptopCode, FaPaintBrush } from "react-icons/fa";

interface Service {
  title: string;
  desc: string;
  icon: JSX.Element;
}

const services: Service[] = [
    { title: "Web Development", desc: "Modern, fast and responsive websites built with latest tech.", icon: <FaLaptopCode size={30} /> },
    { title: "Digital Marketing", desc: "Boost your online presence with SEO & social media strategies.", icon: <FaBullhorn size={30} /> },
    { title: "Branding & Design", desc: "Creative logos, graphics, and brand identity for your business.", icon: <FaPaintBrush size={30} /> }
  ];

const Services = function(){
    return <section id="services" className="px-8 py-20 bg-[#1c1c1c]/70">
        <h3 className="text-3xl font-bold text-center mb-12 text-[#ffd700]">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08, rotateY: 5 }}
              className="bg-[#0a192f] p-6 rounded-2xl shadow-lg hover:shadow-[#20c997]/50 transition transform perspective-1000 flex flex-col items-center text-center"
            >
              <div className="mb-4 text-[#20c997]">{service.icon}</div>
              <h4 className="text-xl font-semibold text-[#20c997]">{service.title}</h4>
              <p className="mt-4 text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
}
export default Services;