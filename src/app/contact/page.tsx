"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNotifications } from "@/components/ui/notifications";

const ContactPage = () => {
  const { addNotification } = useNotifications();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    trek: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({
      type: "success",
      title: "Inquiry Sent!",
      message: "Our trek experts will reach out within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", trek: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden bg-forest-dark">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/treks/gallery3.jpg"
            alt="Himalayan mountains"
            className="size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/80 to-forest-dark/95" />
        <div className="relative z-10 px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s Plan Your <span className="text-accent-orange">Adventure</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Questions about a trek? Need help choosing? Our mountain experts are
            one message away.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-border bg-card p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold">Send us a message</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="trek" className="mb-1.5 block text-sm font-medium">
                    Trek of Interest
                  </label>
                  <select
                    id="trek"
                    className="block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    value={formData.trek}
                    onChange={(e) => setFormData({ ...formData, trek: e.target.value })}
                  >
                    <option value="">Select a trek</option>
                    <option value="valley-of-flowers">Valley of Flowers</option>
                    <option value="kedarkantha">Kedarkantha Summit</option>
                    <option value="nag-tibba">Nag Tibba Weekend</option>
                    <option value="triund">Triund Hill</option>
                    <option value="hampta-pass">Hampta Pass</option>
                    <option value="roopkund">Roopkund Skeleton Lake</option>
                    <option value="custom">Custom / Not sure yet</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  className="block w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Tell us about your group size, preferred dates, and any questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent-orange text-white hover:bg-accent-orange-dark"
              >
                Send Inquiry
              </Button>
            </form>
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-primary p-8 text-primary-foreground">
              <h3 className="mb-6 text-lg font-bold">Get in Touch</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 size-5 shrink-0 text-accent-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-primary-foreground/70">Email</p>
                    <p className="font-semibold">treks@himalayan.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 size-5 shrink-0 text-accent-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-primary-foreground/70">Phone / WhatsApp</p>
                    <p className="font-semibold">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 size-5 shrink-0 text-accent-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-primary-foreground/70">Base Office</p>
                    <p className="font-semibold">Dehradun, Uttarakhand</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="mb-3 text-lg font-bold">Office Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mon - Fri</span>
                  <span className="font-semibold">9 AM - 7 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-semibold">10 AM - 5 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
              <div className="mt-5 rounded-lg bg-accent/10 p-4">
                <p className="text-sm text-accent-foreground">
                  <span className="font-bold text-accent-orange">On trek?</span>{" "}
                  WhatsApp us anytime during your expedition for 24/7 support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;