import React, { useState } from "react";

const faqs = [
  {
    id: 1,
    question:
      "How can I contact you and quickly get a quote for my online project?",
    answer:
      "The best way to reach me is through the contact form or by messaging me on my social media accounts. For a fast quote, make sure you provide many project details.",
  },
  {
    id: 2,
    question:
      "Do you create designs from the ground up or you are using themes?",
    answer:
      "I create designs from the ground up, but I can also adapt and customize existing themes if that suits the project requirements better.",
  },
  {
    id: 3,
    question:
      "Will I receive any included maintenance or warranty after project delivery?",
    answer:
      "Yes! I provide basic maintenance and support after delivery to ensure everything runs smoothly, depending on the project scope.",
  },
  {
    id: 4,
    question:
      "If something goes wrong with the project can I have my money back?",
    answer:
      "If any issue arises due to my end, I make sure to fix it immediately. Refunds are handled on a case-by-case basis to ensure fairness.",
  },
  {
    id: 5,
    question:
      "What's your preferred method of payment and do you need an advance?",
    answer:
      "I usually accept payments via UPI, PayPal, or bank transfer. For larger projects, I request an advance to get started.",
  },
];

const Questions: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="questions" className="py-24 bg-white text-gray-800">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="text-3xl font-bold text-center mb-12">
          Frequent Questions
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq) => (
            <div key={faq.id} className="border-b border-gray-300 pb-4">
              <button
                onClick={() => toggle(faq.id)}
                className="w-full text-left font-semibold text-lg flex justify-between items-center focus:outline-none"
              >
                <span className="text-[#24262a]">{faq.question}</span>
                <span
                  className={`transform transition-transform duration-200 ${
                    openId === faq.id ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <i className="fas fa-chevron-down text-gray-600"></i>
                </span>
              </button>

              {/* Answer */}
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openId === faq.id ? "max-h-40 mt-3" : "max-h-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed px-1">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Questions;
