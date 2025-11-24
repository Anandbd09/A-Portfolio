import React from "react";
import Header from "./Header";
import Hero from "../home/Hero";
import About from "../home/About";
import Services from "../home/Services";
import Details from "../home/Details";
import Works from "../home/Projects";
// import Testimonials from "../home/Testimonials";
// import Questions from "../home/Questions";
import Contact from "../home/Contact";
import Footer from "./Footer";
import BackToTop from "../common/BackToTop";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1b1b1b] text-white">
      <Header />
      <Hero />
      <About />
      <BackToTop />
      <Services />
      <Details />
      <Works />
      {/* <Testimonials /> */}
      {/* <Questions /> */}
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
