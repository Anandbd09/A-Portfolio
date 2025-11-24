import React from "react";

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white text-gray-800">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Offered Services</h2>
          <p className="text-gray-600 text-justify max-w-3xl mx-auto leading-relaxed">
            As a passionate Full Stack Developer, I focus on building modern,
            scalable, and user-friendly web and mobile applications. I work with
            technologies like React, React Native, TypeScript, Spring Boot, and
            MongoDB to create clean, high-performance solutions that deliver
            great user experiences across platforms.
          </p>
        </div>

        {/* Service Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Frontend Development */}
          <div className="border border-gray-300 text-center p-10 rounded-lg hover:shadow-lg transition">
            <i className="fas fa-laptop-code text-5xl text-[#0b36a8] mb-6"></i>
            <h4 className="text-lg font-bold tracking-wide mb-3">
              FRONTEND DEVELOPMENT
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Building responsive, visually appealing, and high-performing user
              interfaces using React, React Native, TypeScript, and TailwindCSS.
              I focus on delivering clean code and seamless user experiences
              across devices.
            </p>
          </div>

          {/* Backend Development */}
          <div className="border border-gray-300 text-center p-10 rounded-lg hover:shadow-lg transition">
            <i className="fas fa-server text-5xl text-[#0b36a8] mb-6"></i>
            <h4 className="text-lg font-bold tracking-wide mb-3">
              BACKEND DEVELOPMENT
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Developing robust, secure, and scalable RESTful APIs using Spring
              Boot and MongoDB. I focus on microservices architecture, clean
              structure, and smooth integration between backend and frontend
              systems.
            </p>
          </div>

          {/* Full Stack & Integration */}
          <div className="border border-gray-300 text-center p-10 rounded-lg hover:shadow-lg transition">
            <i className="fas fa-layer-group text-5xl text-[#0b36a8] mb-6"></i>
            <h4 className="text-lg font-bold tracking-wide mb-3">
              FULL STACK SOLUTIONS
            </h4>
            <p className="text-gray-600 leading-relaxed">
              From concept to deployment, I handle complete end-to-end
              development — integrating frontend and backend, setting up
              authentication, APIs, and microservices for a smooth,
              production-ready application.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
