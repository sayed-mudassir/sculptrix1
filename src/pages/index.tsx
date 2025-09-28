
import "swiper/css";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";


export default function Home() {
  

  

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a192f] to-[#1c1c1c] text-white font-sans">
      {/* Navbar */}
      <Nav/>
      {/* Hero Section */}
      <Hero/>
      {/* Services */}
      <Services/>
      {/* Portfolio */}
      <Portfolio/>
      {/* Testimonials */}
      <Testimonials/>
      {/* Contact */}
      <Contact/>
      {/* Footer */}
      <Footer/>
    </div>
  );
}

