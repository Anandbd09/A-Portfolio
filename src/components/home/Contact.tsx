import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const emailParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      title: "New Contact Request",
      time: new Date().toLocaleString(),
      year: new Date().getFullYear(),
    };

    try {
      const response = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        emailParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      console.log("SUCCESS!", response.status, response.text);
      toast.success("Message sent successfully! I’ll get back to you soon.", {
        position: "bottom-center",
        autoClose: 3000,
        theme: "colored",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("FAILED...", error);
      toast.error("Failed to send. Please try again later.", {
        position: "bottom-center",
        autoClose: 4000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#f8f9fa] py-24 text-center text-gray-800"
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
        <h2 className="text-3xl font-bold mb-4 text-[#0b36a8]">
          Contact Details
        </h2>
        <p className="text-gray-600 mb-12 leading-relaxed">
          For any type of online project please don't hesitate to get in touch
          with me. The fastest way is to send me your message using the
          following email{" "}
          <a
            href="mailto:anandbdundappanavar@gmail.com"
            className="text-[#0b36a8] hover:underline font-medium"
          >
            anandbdundappanavar@gmail.com
          </a>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#0b36a8] outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#0b36a8] outline-none"
          />

          <textarea
            name="message"
            placeholder="Project Details"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:border-[#0b36a8] outline-none resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="relative w-full bg-[#0b36a8] text-white font-semibold py-3 rounded-md hover:bg-[#092f8e] transition duration-300 disabled:opacity-70 flex justify-center items-center"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  ></path>
                </svg>
                Sending...
              </>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>

      {/* Toast container for notifications */}
      <ToastContainer />
    </section>
  );
};

export default Contact;
