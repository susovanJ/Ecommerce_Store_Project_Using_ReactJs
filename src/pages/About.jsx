import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import { ShieldCheck, Truck, Headphones } from "lucide-react";

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-linear-to-r from-gray-900 to-black text-white py-20 px-6 rounded-3xl mt-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[6px] text-sm text-gray-300 mb-4">
            Welcome To Our Store
          </p>

          <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
            Fashion That Speaks <br /> Your Style
          </h1>

          <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            We bring premium quality fashion with modern trends, comfort, and
            elegance — all in one place.
          </p>
        </div>

        {/* Blur Circles */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-52 h-52 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* About Section */}
      <div className="py-16">
        <div className="text-3xl text-center mb-14">
          <Title text1={"ABOUT"} text2={"US"} />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-14">
          {/* Image */}
          <div className="overflow-hidden rounded-3xl shadow-2xl lg:w-1/2">
            <img
              className="w-full hover:scale-105 duration-500"
              src={assets.about_img}
              alt="About"
            />
          </div>

          {/* Content */}
          <div className="lg:w-1/2 flex flex-col gap-6 text-gray-600">
            <h2 className="text-4xl font-bold text-gray-900 leading-snug">
              We Create Premium Shopping Experience
            </h2>

            <p className="text-lg leading-relaxed">
              Our mission is to provide high-quality products that combine
              fashion, comfort, and affordability. We carefully curate every
              collection to ensure our customers always receive the latest
              trends with premium quality.
            </p>

            <p className="text-lg leading-relaxed">
              From casual essentials to stylish statement pieces, we are
              committed to delivering an unforgettable shopping experience with
              trusted service and fast delivery.
            </p>

            {/* Mission Box */}
            <div className="bg-black text-white rounded-2xl p-6 mt-4 shadow-xl">
              <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>

              <p className="text-gray-300 leading-relaxed">
                To empower confidence through fashion and provide customers with
                stylish, comfortable, and affordable products that fit every
                lifestyle.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-10">
        <div className="text-3xl text-center mb-14">
          <Title text1={"WHY"} text2={"CHOOSE US"} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group border border-gray-200 rounded-3xl p-10 hover:bg-black hover:text-white transition-all duration-500 shadow-lg hover:-translate-y-2">
            <ShieldCheck
              size={50}
              className="mb-6 group-hover:scale-110 duration-300"
            />

            <h3 className="text-2xl font-bold mb-4">Quality Assurance</h3>

            <p className="leading-relaxed text-gray-500 group-hover:text-gray-300">
              Every product is carefully checked to ensure premium quality,
              durability, and customer satisfaction.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group border border-gray-200 rounded-3xl p-10 hover:bg-black hover:text-white transition-all duration-500 shadow-lg hover:-translate-y-2">
            <Truck
              size={50}
              className="mb-6 group-hover:scale-110 duration-300"
            />

            <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>

            <p className="leading-relaxed text-gray-500 group-hover:text-gray-300">
              We ensure quick and reliable delivery so your favorite products
              reach you on time.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group border border-gray-200 rounded-3xl p-10 hover:bg-black hover:text-white transition-all duration-500 shadow-lg hover:-translate-y-2">
            <Headphones
              size={50}
              className="mb-6 group-hover:scale-110 duration-300"
            />

            <h3 className="text-2xl font-bold mb-4">Customer Support</h3>

            <p className="leading-relaxed text-gray-500 group-hover:text-gray-300">
              Our support team is always ready to help you with any questions or
              issues for a smooth shopping experience.
            </p>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-20">
        <NewsLetterBox />
      </div>
    </div>
  );
};

export default About;
