import { motion } from "framer-motion";

const Nav = function (){
    return(
       <nav className="flex justify-between items-center px-8 py-4 bg-[#1c1c1c]/70 backdrop-blur-md sticky top-0 z-50">
        <motion.img
                    src="/asset/hero-image.png"
                    alt="Sculptrix Agency Logo"
                    className="w-10 h-10 rounded-2xl shadow-lg "
                    animate={{ rotate: [5, 0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 6 }}
                  />
        <div className="space-x-6 hidden md:flex">
          <a href="#services" className="hover:text-[#20c997]">Services</a>
          <a href="#portfolio" className="hover:text-[#20c997]">Portfolio</a>
          <a href="#testimonials" className="hover:text-[#20c997]">Testimonials</a>
          <a href="#contact" className="hover:text-[#20c997]">Contact</a>
        </div>
      </nav>
    )}
export default Nav;