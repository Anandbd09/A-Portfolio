import React from "react";

const socialLinks = [
  { id: 1, icon: "fab fa-facebook-f", link: "#" },
  { id: 2, icon: "fab fa-twitter", link: "#" },
  { id: 3, icon: "fab fa-pinterest-p", link: "#" },
  { id: 4, icon: "fab fa-instagram", link: "#" },
  { id: 5, icon: "fab fa-youtube", link: "#" },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#24262a] text-center text-gray-300 py-16">
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-10 flex-wrap">
        {socialLinks.map((item) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 bg-[#0b36a8] rounded-full flex items-center justify-center text-white text-xl hover:bg-white hover:text-[#0b36a8] transition duration-300"
          >
            <i className={item.icon}></i>
          </a>
        ))}
      </div>

      {/* Copyright Section */}
      <div className="text-gray-400 space-y-2 text-sm">
        <p>
          Copyright ©{" "}
          <a href="#" className="hover:text-white">
            Anand
          </a>
        </p>
        {/* <p>
          Distributed By{" "}
          <a
            href="https://themewagon.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            Anand
          </a>
        </p> */}
      </div>
    </footer>
  );
};

export default Footer;
