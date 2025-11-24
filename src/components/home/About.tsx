import React from "react";

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#f8f9fa] py-20 text-gray-800">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-10">
        {/* Left Section */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">Hi there, I'm Anand 👋</h2>
          <p className="text-gray-600 leading-relaxed text-justify">
            I'm a passionate Full Stack Developer with 1.5 years of professional
            experience in building modern, scalable, and user-friendly web
            applications. I specialize in creating elegant frontend interfaces
            using React, TypeScript, and TailwindCSS, while also developing
            robust backend microservices using Spring Boot and MongoDB. I love
            transforming ideas into impactful digital solutions that are
            efficient, reliable, and delightful to use.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-8">
            <div className="text-[#0b36a8] font-semibold text-sm mb-1">
              2023 – PRESENT
            </div>
            <h6 className="font-semibold text-lg mb-1">
              Frontend Developer — HG Infotech Pvt Ltd
            </h6>
            <p className="text-gray-600">
              Building and maintaining responsive web and mobile applications
              using React, React Native, and TypeScript. Collaborating closely
              with backend teams to deliver seamless, scalable, and intuitive
              user experiences across platforms.
            </p>
          </div>

          <div>
            <div className="text-[#0b36a8] font-semibold text-sm mb-1">
              2022 – 2023
            </div>
            <h6 className="font-semibold text-lg mb-1">
              Java Full Stack Developer (Intern)
            </h6>
            <p className="text-gray-600">
              Worked on full-stack projects using React and Spring Boot, gaining
              hands-on experience with APIs, authentication, and cloud-ready
              architectures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
