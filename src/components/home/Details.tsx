import React from "react";
import detailsBg from "../../assets/images/detailsbg.jpg";
import iconHtml from "../../assets/images/details-icon-html.png";
import iconCss from "../../assets/images/details-icon-css.png";
import javaScript from "../../assets/images/details-icon-javascript.png";
import react from "../../assets/images/React.png";
import typescript from "../../assets/images/TypeScript.png";
import redux from "../../assets/images/Redux.png";
import spring from "../../assets/images/Spring.png";
import tailwind from "../../assets/images/Tailwind CSS.png";
import Swagger from "../../assets/images/Swagger.png";
import mongoDb from "../../assets/images/MongoDB.png";
import git from "../../assets/images/Git.png";
import gitHub from "../../assets/images/GitHub.png";

const Details: React.FC = () => {
  return (
    <section id="details" className="w-full flex flex-col lg:flex-row">
      {/* Left Area (Background Image) */}
      <div
        className="lg:w-1/2 h-[430px] lg:h-auto bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom right, rgba(25,26,29,0.6), rgba(25,26,29,0.6)), url(${detailsBg})`,
        }}
      ></div>

      {/* Right Area (Content) */}
      <div className="lg:w-1/2 bg-[#f8f9fa] py-20 px-6 lg:px-12 flex items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Why Work With Me
          </h2>
          <p className="text-gray-700 mb-9 text-justify leading-relaxed">
            I’m a detail-oriented Full Stack Developer who values clean design,
            maintainable code, and open communication. I take time to fully
            understand project goals and transform ideas into high-quality,
            production-ready digital solutions.
          </p>

          <h5 className="text-lg font-semibold mb-2 text-gray-900">
            DEVELOPMENT SKILLS
          </h5>
          <p className="text-gray-700 mb-9 text-justify leading-relaxed">
            I specialize in building responsive web and mobile applications
            using React, React Native, TypeScript, and TailwindCSS on the
            frontend — and Spring Boot with MongoDB on the backend. I follow
            best practices like modular architecture, reusable components, and
            scalable API design.
          </p>

          <h5 className="text-lg font-semibold mb-2 text-gray-900">
            WORK APPROACH
          </h5>
          <p className="text-gray-700 mb-10 text-justify leading-relaxed">
            I believe in writing clean, efficient, and well-documented code. I’m
            proactive about communication, adaptable to feedback, and passionate
            about continuous learning and improving user experience.
          </p>

          {/* Icons */}
          <div className="flex flex-wrap gap-5 mt-8">
            {[
              { src: iconHtml, name: "HTML" },
              { src: iconCss, name: "CSS" },
              { src: javaScript, name: "JavaScript" },
              { src: react, name: "React" },
              { src: typescript, name: "TypeScript" },
              { src: redux, name: "Redux" },
              { src: spring, name: "Spring Boot" },
              { src: tailwind, name: "TailwindCSS" },
              { src: Swagger, name: "Swagger" },
              { src: mongoDb, name: "MongoDB" },
              { src: git, name: "Git" },
              { src: gitHub, name: "GitHub" },
            ].map((icon) => (
              <div key={icon.name} className="flex flex-col items-center w-14">
                <img src={icon.src} alt={icon.name} className="w-12 h-12" />
                <p className="text-xs text-gray-600 mt-1">{icon.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;
