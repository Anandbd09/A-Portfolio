import React, { useEffect, useState } from "react";
import upArrow from "../../assets/images/up-arrow.png";

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed right-4 bottom-4 z-[999] w-[42px] h-[42px] rounded-full bg-[#3a424d] bg-center bg-no-repeat bg-[length:18px_18px] hover:bg-[#0b36a8] transition-all duration-300"
          style={{
            backgroundImage: `url(${upArrow})`,
          }}
        ></button>
      )}
    </>
  );
};

export default BackToTop;
