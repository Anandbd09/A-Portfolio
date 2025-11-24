import React, { useState } from "react";
import { Dialog } from "@headlessui/react";
import { X } from "lucide-react"; // For close icon
import netflix from "../../assets/images/netflix-clone.png";
import work2 from "../../assets/images/work-2.jpg";
import work3 from "../../assets/images/work-3.jpg";
import work4 from "../../assets/images/work-4.jpg";
import work5 from "../../assets/images/work-5.jpg";
import work6 from "../../assets/images/work-6.jpg";

const projects = [
  {
    id: 1,
    image: netflix,
    title: "Netflix Clone",
    for: "Personal Project",
    project:
      "A fully responsive Netflix Clone built using React.js and Tailwind CSS, integrated with TMDB API for real-time movie data. Features include dynamic movie categories, hover-based trailers, and a clean modern UI inspired by Netflix.",
    link: "https://deluxe-paprenjak-6b5c9e.netlify.app/",
    // github: "https://github.com/yourusername/project1",
  },
  {
    id: 2,
    image: work2,
    title: "Visodream Community Forum",
    for: "Visodream",
    project:
      "Built an interactive discussion forum using MERN stack with JWT authentication, user profiles, and real-time discussions powered by Socket.IO.",
    link: "https://your-project2.netlify.app",
    github: "https://github.com/yourusername/project2",
  },
  {
    id: 3,
    image: work3,
    title: "Primoday Corporate Website",
    for: "Primoday",
    project:
      "Redesigned the company’s platform using React + Spring Boot microservices architecture. Improved load time by 40% and implemented dynamic CMS support.",
    link: "https://your-project3.netlify.app",
    github: "https://github.com/yourusername/project3",
  },
  {
    id: 4,
    image: work4,
    title: "Nextlite Video Platform",
    for: "Nextlite",
    project:
      "Developed a full-stack video upload and editing web app using React, Node.js, and AWS S3 for file storage. Integrated video compression and real-time progress tracking.",
    link: "https://your-project4.netlify.app",
    github: "https://github.com/yourusername/project4",
  },
  {
    id: 5,
    image: work5,
    title: "Syncnow Landing Page",
    for: "Syncnow",
    project:
      "Created a dynamic landing page using Tailwind and Framer Motion animations. Designed for high conversion rates with integrated analytics tracking.",
    link: "https://your-project5.netlify.app",
    github: "https://github.com/yourusername/project5",
  },
  {
    id: 6,
    image: work6,
    title: "Shifter Product Site",
    for: "Shifter",
    project:
      "Developed an e-commerce-style showcase for a new product with Stripe integration, user authentication, and a custom admin dashboard for content management.",
    link: "https://your-project6.netlify.app",
    github: "https://github.com/yourusername/project6",
  },
];

const Works: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section id="works" className="py-15 bg-white text-gray-800">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#0b36a8]">
          My Recent Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((item) => (
            <div
              key={item.id}
              className="text-center bg-gray-50 rounded-xl shadow hover:shadow-lg transition duration-300 p-4"
            >
              {/* Image with Hover Zoom */}
              <div className="overflow-hidden rounded-md mb-4">
                <img
                  src={item.image}
                  alt={item.for}
                  className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>

              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">
                <strong>For:</strong> {item.for}
              </p>

              <button
                onClick={() => setSelectedProject(item)}
                className="mt-3 inline-block bg-[#0b36a8] text-white px-5 py-2 rounded-md hover:bg-[#092f8e] transition duration-300"
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Modal for Project Details */}
        <Dialog
          open={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          className="relative z-50"
        >
          {/* Background overlay */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal panel */}
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
              >
                <X size={20} />
              </button>

              {selectedProject && (
                <>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="rounded-md mb-4 w-full h-56 object-cover"
                  />
                  <Dialog.Title className="text-2xl font-bold text-[#0b36a8] mb-2">
                    {selectedProject.title}
                  </Dialog.Title>
                  <p className="text-gray-700 mb-4">
                    {selectedProject.project}
                  </p>

                  <div className="flex gap-4 justify-center">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#0b36a8] text-white px-4 py-2 rounded-md hover:bg-[#092f8e] transition"
                    >
                      🔗 Live Demo
                    </a>
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-[#0b36a8] text-[#0b36a8] px-4 py-2 rounded-md hover:bg-[#0b36a8] hover:text-white transition"
                      >
                        💻 GitHub
                      </a>
                    )}
                  </div>
                </>
              )}
            </Dialog.Panel>
          </div>
        </Dialog>
      </div>
    </section>
  );
};

export default Works;
