"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import { FormEvent, useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <main className="min-h-screen py-20 px-4">
      <Container as="main" className="flex flex-col gap-12">
        {/* Header */}
        <section className="text-center flex flex-col gap-4">
          <h1 className="section-title">Get In Touch</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you. Send us a message
            and we&apos;ll respond as soon as possible.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold">Contact Information</h2>
            <div className="flex flex-col gap-6">
              <Card>
                <span className="text-3xl">📍</span>
                <h3 className="font-bold">Address</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  123 Main Street
                  <br />
                  San Francisco, CA 94105
                </p>
              </Card>
              <Card>
                <span className="text-3xl">📧</span>
                <h3 className="font-bold">Email</h3>
                <a
                  href="mailto:hello@myapp.com"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  hello@myapp.com
                </a>
              </Card>
              <Card>
                <span className="text-3xl">📞</span>
                <h3 className="font-bold">Phone</h3>
                <a
                  href="tel:+14155552671"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  +1 (415) 555-2671
                </a>
              </Card>
            </div>
          </section>

          {/* Contact Form */}
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-semibold text-slate-700 dark:text-slate-300"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-semibold text-slate-700 dark:text-slate-300"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your@email.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="How can we help?"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <Button type="submit" variant="primary" size="md">
                Send Message
              </Button>

              {submitted && (
                <div className="p-4 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-lg">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
            </form>
          </section>
        </div>
      </Container>
    </main>
  );
}
