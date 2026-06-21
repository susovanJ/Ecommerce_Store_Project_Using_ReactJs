import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-linear-to-r from-black to-gray-900 text-white rounded-3xl overflow-hidden py-20 px-6 mt-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[6px] text-sm text-gray-300 mb-4">
            Contact Us
          </p>

          <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
            We'd Love To Hear <br /> From You
          </h1>

          <p className="mt-6 text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Have questions, feedback, or need support? Our team is always ready
            to help you anytime.
          </p>
        </div>

        {/* Blur Effects */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-52 h-52 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Title */}
      <div className="text-3xl text-center py-16">
        <Title text1={"GET IN"} text2={"TOUCH"} />
      </div>

      {/* Main Section */}
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        {/* Left Image */}
        <div className="lg:w-1/2 overflow-hidden rounded-3xl shadow-2xl">
          <img
            src={assets.contact_img}
            alt="Contact"
            className="w-full hover:scale-105 duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2 w-full">
          {/* Contact Info Cards */}
          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {/* Address */}
            <div className="border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-2xl transition duration-300">
              <MapPin size={35} className="mb-4 text-black" />

              <h3 className="text-xl font-semibold mb-2">Our Location</h3>

              <p className="text-gray-600">Medinipur, West Bengal, India</p>
            </div>

            {/* Phone */}
            <div className="border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-2xl transition duration-300">
              <Phone size={35} className="mb-4 text-black" />

              <h3 className="text-xl font-semibold mb-2">Phone Number</h3>

              <p className="text-gray-600">+91 98765 43210</p>
            </div>

            {/* Email */}
            <div className="border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-2xl transition duration-300">
              <Mail size={35} className="mb-4 text-black" />

              <h3 className="text-xl font-semibold mb-2">Email Address</h3>

              <p className="text-gray-600">support@yourstore.com</p>
            </div>

            {/* Working Hours */}
            <div className="border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-2xl transition duration-300">
              <Clock size={35} className="mb-4 text-black" />

              <h3 className="text-xl font-semibold mb-2">Working Hours</h3>

              <p className="text-gray-600">Mon - Sat : 9AM - 8PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 rounded-3xl shadow-xl p-8 border border-gray-200">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Send Message
            </h2>

            <form className="flex flex-col gap-5">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-black transition"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-black transition"
              />

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:border-black transition resize-none"
              ></textarea>

              <button className="bg-black hover:bg-gray-800 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition duration-300 hover:scale-[1.02]">
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-24">
        <NewsLetterBox />
      </div>
    </div>
  );
};

export default Contact;
