import { motion } from "framer-motion";
import { FaLaptopCode, FaBullhorn, FaPaintBrush, FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { JSX } from "react";

interface Service {
  title: string;
  desc: string;
  icon: JSX.Element;
}

interface Testimonial {
  name: string;
  text: string;
}

export default function Home() {
  const services: Service[] = [
    { title: "Web Development", desc: "Modern, fast and responsive websites built with latest tech.", icon: <FaLaptopCode size={30} /> },
    { title: "Digital Marketing", desc: "Boost your online presence with SEO & social media strategies.", icon: <FaBullhorn size={30} /> },
    { title: "Branding & Design", desc: "Creative logos, graphics, and brand identity for your business.", icon: <FaPaintBrush size={30} /> }
  ];

  const testimonials: Testimonial[] = [
    { name: "John Doe", text: "Sculptrix Agency transformed our website and increased our traffic significantly." },
    { name: "Jane Smith", text: "Professional team with great creative ideas and timely delivery." },
    { name: "Michael Lee", text: "Highly recommend Sculptrix for any digital project. Outstanding results!" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a192f] to-[#1c1c1c] text-white font-sans">
      {/* Navbar */}
     <nav className="flex justify-between items-center px-8 py-4 bg-[#1c1c1c]/70 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-[#ffd700]">Sculptrix Agency</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#services" className="hover:text-[#20c997]">Services</a>
          <a href="#portfolio" className="hover:text-[#20c997]">Portfolio</a>
          <a href="#testimonials" className="hover:text-[#20c997]">Testimonials</a>
          <a href="#contact" className="hover:text-[#20c997]">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left px-8 py-20">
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

      {/* Services */}
      <section id="services" className="px-8 py-20 bg-[#1c1c1c]/70">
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

      {/* Portfolio */}
      <section id="portfolio" className="px-8 py-20">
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

      {/* Testimonials */}
      <section id="testimonials" className="px-8 py-20 bg-[#1c1c1c]/70">
        <h3 className="text-3xl font-bold text-center mb-12 text-[#ffd700]">Testimonials</h3>
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
        >
          {testimonials.map((testimonial, i) => (
            <SwiperSlide key={i}>
              <motion.div className="bg-[#0a192f] p-8 rounded-2xl shadow-lg text-center flex flex-col items-center">
                <FaStar size={24} className="text-[#ffd700] mb-4" />
                <p className="text-gray-300 italic mb-4">"{testimonial.text}"</p>
                <h4 className="text-[#20c997] font-semibold">- {testimonial.name}</h4>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-20">
        <h3 className="text-3xl font-bold text-center mb-8 text-[#ffd700]">Contact Us</h3>
        <form className="max-w-xl mx-auto space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 rounded-xl bg-[#0a192f] text-white" />
          <input type="email" placeholder="Your Email" className="w-full p-3 rounded-xl bg-[#0a192f] text-white" />
          <textarea placeholder="Your Message" rows={4} className="w-full p-3 rounded-xl bg-[#0a192f] text-white"></textarea>
          <button className="w-full py-3 bg-[#20c997] rounded-xl font-semibold hover:bg-[#008080] transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 bg-[#1c1c1c]/70">
        © {new Date().getFullYear()} Sculptrix Agency. All rights reserved.
      </footer>
    </div>
  );
}

