"use client";
import { Mail, Phone, MapPin } from "@deemlol/next-icons";

export default function ContactSection() {
  return (
    <section className="w-full py-5 px-4 bg-[#1b1f24] overflow-hidden mb-20 mt-20">
      <div className="max-w-6xl mx-auto text-center">
        
        <h3 className="text-sm text-[#9A9A9A]">Get in touch</h3>
        <h1 className="text-5xl font-extrabold mt-3 text-white">
          Let’s Work Together
        </h1>
        <p className="mt-3 text-[#9A9A9A] max-w-xl mx-auto">
          Have a project in mind? I’m here to help you bring your ideas to life.
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          
          <div className="bg-[#232b35] p-8 rounded-xl shadow-lg flex flex-col items-center gap-3">
            <Mail size={32} color="#ffffff" />
            <h2 className="text-xl font-semibold text-white">Email</h2>
            <p className="text-[#9A9A9A] text-sm">rohit.dev@example.com</p>
          </div>

          <div className="bg-[#232b35] p-8 rounded-xl shadow-lg flex flex-col items-center gap-3">
            <Phone size={32} color="#ffffff" />
            <h2 className="text-xl font-semibold text-white">Phone</h2>
            <p className="text-[#9A9A9A] text-sm">+91 98765 43210</p>
          </div>

          <div className="bg-[#232b35] p-8 rounded-xl shadow-lg flex flex-col items-center gap-3">
            <MapPin size={32} color="#ffffff" />
            <h2 className="text-xl font-semibold text-white">Location</h2>
            <p className="text-[#9A9A9A] text-sm">Patna, Bihar, India</p>
          </div>

        </div>

        {/* Contact Form */}
        <form className="mt-16 max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="bg-[#232b35] border border-[#333] p-4 rounded-lg text-white focus:outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="bg-[#232b35] border border-[#333] p-4 rounded-lg text-white focus:outline-none"
          />
          <textarea
            placeholder="Your Message"
            className="md:col-span-2 bg-[#232b35] border border-[#333] p-4 rounded-lg text-white h-36 focus:outline-none"
          ></textarea>

          <button
            type="submit"
            className="md:col-span-2 w-full bg-white text-[#1b1f24] py-4 rounded-lg font-semibold text-lg transition-all hover:bg-[#dddddd]"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
