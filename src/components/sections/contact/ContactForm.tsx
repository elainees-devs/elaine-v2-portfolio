"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-zinc-950 md:p-10">
      <h3 className="mb-2 text-2xl font-semibold">
        Send me a message
      </h3>

      <p className="mb-8 text-sm text-gray-500">
        Fill in the form and I&apos;ll get back to you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-black outline-none transition focus:border-black dark:border-gray-700 dark:bg-black dark:text-white dark:focus:border-white"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-black outline-none transition focus:border-black dark:border-gray-700 dark:bg-black dark:text-white dark:focus:border-white"
          />
        </div>

        <div>
          <label htmlFor="subject" className="mb-2 block text-sm font-medium">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="Project Inquiry"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-black outline-none transition focus:border-black dark:border-gray-700 dark:bg-black dark:text-white dark:focus:border-white"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your project..."
            className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-black outline-none transition focus:border-black dark:border-gray-700 dark:bg-black dark:text-white dark:focus:border-white"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-black px-6 py-4 font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
        >
          Send Message
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}