// import React, { useState } from "react";
// import { Menu, X } from "lucide-react";
// import bannerImage from "../../assets/images/logo.svg";

// const Header: React.FC = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
//       <div className="container mx-auto flex items-center justify-between px-6 py-4">
//         <a href="/" className="flex items-center space-x-2">
//           <img src={bannerImage} alt="Logo" className="h-8 w-auto" />
//         </a>

//         <button
//           className="lg:hidden text-white"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle menu"
//         >
//           {menuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         <div
//           className={`$ {
//             menuOpen ? 'block' : 'hidden'
//           } lg:flex lg:items-center lg:space-x-6 absolute lg:static top-16 left-0 w-full lg:w-auto bg-gray-900 lg:bg-transparent px-6 lg:px-0 pb-6 lg:pb-0`}
//         >
//           <ul className="flex flex-col lg:flex-row lg:items-center lg:space-x-6 space-y-4 lg:space-y-0">
//             <li>
//               <a href="#header" className="hover:text-blue-400 transition">
//                 Home
//               </a>
//             </li>
//             <li>
//               <a href="#about" className="hover:text-blue-400 transition">
//                 About
//               </a>
//             </li>
//             <li>
//               <a href="#services" className="hover:text-blue-400 transition">
//                 Services
//               </a>
//             </li>
//             <li className="relative group">
//               <button className="hover:text-blue-400 transition flex items-center">
//                 Drop
//               </button>
//               <div className="absolute hidden group-hover:block bg-gray-800 text-sm rounded shadow-lg mt-2">
//                 <a
//                   href="/project.html"
//                   className="block px-4 py-2 hover:bg-gray-700"
//                 >
//                   Project Details
//                 </a>
//                 <a
//                   href="/terms.html"
//                   className="block px-4 py-2 hover:bg-gray-700"
//                 >
//                   Terms Conditions
//                 </a>
//                 <a
//                   href="/privacy.html"
//                   className="block px-4 py-2 hover:bg-gray-700"
//                 >
//                   Privacy Policy
//                 </a>
//               </div>
//             </li>
//             <li>
//               <a href="#contact" className="hover:text-blue-400 transition">
//                 Contact
//               </a>
//             </li>
//           </ul>

//           <div className="flex space-x-3 mt-4 lg:mt-0">
//             <a
//               href="#your-link"
//               className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-500"
//             >
//               <i className="fab fa-facebook-f"></i>
//             </a>
//             <a
//               href="#your-link"
//               className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-500 hover:bg-sky-400"
//             >
//               <i className="fab fa-twitter"></i>
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Header;

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
// import bannerImage from "../../assets/images/logo.svg";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-[#24262a] shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4 text-white">
        {/* Logo */}
        <a href="/" className="flex items-center space-x-3">
          {/* Logo Image */}
          <img
            // src={bannerImage}   // your "Anand" image path
            // alt="Logo"
            className="h-12 w-auto object-contain bg-transparent"
            style={{
              filter: "drop-shadow(0 0 0 transparent)", // removes unwanted shadows
              background: "transparent", // ensures no background
            }}
          />
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navbar Links */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } lg:flex lg:items-center lg:space-x-6 absolute lg:static top-16 left-0 w-full lg:w-auto bg-[#24262a] lg:bg-transparent px-6 lg:px-0 pb-6 lg:pb-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:space-x-6 space-y-4 lg:space-y-0 font-semibold text-sm">
            <li>
              <a href="#header" className="hover:text-[#9c9ead] transition">
                Home
              </a>
            </li>
            <li>
              <a
                href="/Anand_D.pdf"
                download
                className="bg-[#0b36a8] text-white px-4 py-2 rounded-md hover:bg-[#092f8e] transition duration-300"
              >
                Download Resume
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-[#9c9ead] transition">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#9c9ead] transition">
                Services
              </a>
            </li>
            {/* <li className="relative group">
              <button className="hover:text-[#9c9ead] transition flex items-center">
                Drop
              </button>
              <div className="absolute hidden group-hover:block bg-[#24262a] text-sm rounded shadow-lg mt-2 min-w-[180px]">
                <a
                  href="/project.html"
                  className="block px-4 py-2 hover:text-[#9c9ead] hover:bg-[#2e3033]"
                >
                  Project Details
                </a>
                <div className="border-t border-[#505050]" />
                <a
                  href="/terms.html"
                  className="block px-4 py-2 hover:text-[#9c9ead] hover:bg-[#2e3033]"
                >
                  Terms Conditions
                </a>
                <div className="border-t border-[#505050]" />
                <a
                  href="/privacy.html"
                  className="block px-4 py-2 hover:text-[#9c9ead] hover:bg-[#2e3033]"
                >
                  Privacy Policy
                </a>
              </div>
            </li> */}
            <li>
              <a href="#contact" className="hover:text-[#9c9ead] transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-4 lg:mt-0">
            <a
              href="#your-link"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-500"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="#your-link"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-sky-500 hover:bg-sky-400"
            >
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
