const Contact = function(){
    return <section id="contact" className="px-8 py-20">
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
}
export default Contact;