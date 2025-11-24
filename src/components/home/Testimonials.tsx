import React from "react";
import testimonial1 from "../../assets/images/testimonial-1.jpg";
import testimonial2 from "../../assets/images/testimonial-2.jpg";
import testimonial3 from "../../assets/images/testimonial-3.jpg";

const testimonials = [
  {
    id: 1,
    text: `“Mark is a skilled developer who will do everything possible
            to deliver the project on time and I really appreciate that.”`,
    author: "Samantha Bloom",
    occupation: "Team Leader - Syncnow",
    image: testimonial1,
  },
  {
    id: 2,
    text: `“Loved to work with Mark, he's such an awesome developer with
            great attention to detail. He also has a great eye for design.”`,
    author: "John Rowling",
    occupation: "Marketing Manager - Nexlite",
    image: testimonial2,
  },
  {
    id: 3,
    text: `“So glad we started working with Mark. We've used his design and
            development skills many times for our in-house projects.”`,
    author: "Lana Smith",
    occupation: "General Manager - Shifter",
    image: testimonial3,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 bg-white text-gray-800">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-12">
          A few words from people that chose to work with me
        </h2>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="text-center border-none bg-transparent"
            >
              <div className="p-4">
                <p className="italic text-gray-700 mb-6 text-[1.05rem] leading-relaxed">
                  {item.text}
                </p>
                <div className="flex flex-col items-center">
                  <img
                    src={item.image}
                    alt={item.author}
                    className="w-[60px] h-[60px] rounded-full mb-3"
                  />
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">
                      {item.author}
                    </div>
                    <div className="text-sm text-gray-600">
                      {item.occupation}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Divider */}
        <div className="mt-16">
          <hr className="border-gray-300" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
