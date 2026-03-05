'use client';

import { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { MotionButton } from '@/components/ui/motion-button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `*New Contact Form Submission*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/919758186776?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-b from-background via-muted/30 to-background">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="text-center mb-12 sm:mb-16">
            <p className="inline-block px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-widest bg-primary/10 text-primary mb-4">
              PROJECT CONSULTATION
            </p>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: 'var(--font-heading, serif)' }}
            >
              Let&apos;s Build Your Space, Your Way
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-3xl mx-auto">
              Share your requirement for doors, almirah, kitchen or custom woodwork. We review your idea, suggest practical design options, and guide you with a clear execution plan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 sm:p-6">
              <p className="text-sm font-semibold text-primary mb-2">Quick Response</p>
              <p className="text-foreground/80 text-sm sm:text-base">Most inquiries get a response on WhatsApp the same day.</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 sm:p-6">
              <p className="text-sm font-semibold text-primary mb-2">Custom Planning</p>
              <p className="text-foreground/80 text-sm sm:text-base">We suggest design, finish, and layout options based on your space.</p>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 sm:p-6">
              <p className="text-sm font-semibold text-primary mb-2">On-Site Support</p>
              <p className="text-foreground/80 text-sm sm:text-base">From measurement to installation, we provide end-to-end execution.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-12 sm:mb-16">
            <div className="md:col-span-1 bg-card/70 backdrop-blur-sm border border-border rounded-xl p-5 sm:p-6">
              <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading, serif)' }}>
                Contact Details
              </h2>

              <div className="space-y-7">
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Phone</p>
                  <a href="tel:+919758186776" className="text-primary font-semibold break-all hover:text-primary/80 transition-colors">
                    +91 9758186776
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Email</p>
                  <a href="mailto:aslamkssr@gmail.com" className="text-primary font-semibold break-all hover:text-primary/80 transition-colors">
                    aslamkssr@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Workshop</p>
                  <p className="text-foreground/80">Defance Colony, Behat Road, Saharanpur, India</p>
                </div>

                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">Weekly Off</p>
                  <p className="text-foreground/80">Friday: Closed</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 bg-card/85 backdrop-blur-sm border border-border rounded-xl p-5 sm:p-6 md:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading, serif)' }}>
                Send Project Details
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-accent/20 border border-accent rounded-sm">
                  <p className="text-foreground font-semibold">Thanks! Your details are ready on WhatsApp.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="name" className="block text-foreground font-semibold mb-2">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-sm bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-foreground font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-sm bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-foreground font-semibold mb-2">Project Type *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-sm bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Example: Modular Kitchen / Custom Door"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-foreground font-semibold mb-2">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-border rounded-sm bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    placeholder="Share dimensions, design preference, material choice, and timeline..."
                  ></textarea>
                </div>

                <MotionButton type="submit" className="w-full min-w-0">Send on WhatsApp</MotionButton>
              </form>
            </div>
          </div>

          <div className="border-t border-border/70 pt-12 sm:pt-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8" style={{ fontFamily: 'var(--font-heading, serif)' }}>
              Visit Our Studio
            </h2>
            <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden bg-muted border border-border">
              <iframe
                title="Fine Carpenter Location - Saharanpur"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3399.6784632256547!2d77.5606393!3d29.9918719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ec1b1f003027f%3A0xe2e40ca86b6d3b22!2sFine%20Carpenter!5e0!3m2!1sen!2sin!4v1740470400000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
