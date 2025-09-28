import { motion } from "framer-motion"
import { FaStar } from "react-icons/fa"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/autoplay"



const testimonials: Testimonial[] = [
    { name: "John Doe", text: "Sculptrix Agency transformed our website and increased our traffic significantly." },
    { name: "Jane Smith", text: "Professional team with great creative ideas and timely delivery." },
    { name: "Michael Lee", text: "Highly recommend Sculptrix for any digital project. Outstanding results!" }
  ];

  interface Testimonial {
  name: string;
  text: string;
}

const Testimonials = function(){
    return <section id="testimonials" className="px-8 py-20 bg-[#1c1c1c]/70">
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
}

export default Testimonials;