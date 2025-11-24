import React from "react";
// import heroBg from "../../assets/images/header-background.jpg"; // ✅ replace with your actual filename
import heroBg from "../../assets/images/banner.jpg"; // ✅ replace with your actual filename

const Hero: React.FC = () => {
  return (
    <>
      <header
        id="header"
        className="relative w-full h-[100vh] flex items-center text-white"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute"></div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-end items-end lg:items-end">
            <div className="lg:w-1/2 space-y-6 ml-10">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                I love to create beautiful and efficient websites
              </h1>

              <div className="flex space-x-4 pt-4">
                <a
                  href="#about"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                >
                  Discover
                </a>
                <a
                  href="#contact"
                  className="border border-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-gray-900 transition flex items-center gap-2"
                >
                  <i className="fas fa-user"></i>
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* 👇 Add sections below to make scrolling possible */}
      {/* <section id="about" className="min-h-screen bg-white text-black p-10">
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <p>
          I’m a passionate developer who loves to design and build modern web
          experiences...
        </p>
      </section>

      <section
        id="contact"
        className="min-h-screen bg-gray-900 text-white p-10"
      >
        <h2 className="text-4xl font-bold mb-4">Contact</h2>
        <p>Reach out to me via email or social media!</p>
      </section> */}
    </>
  );
};

export default Hero;
