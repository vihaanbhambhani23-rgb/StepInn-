import { useState, ChangeEvent, FormEvent } from 'react';
import { Phone, Mail, MessageSquare, Send, CheckCircle2, User, HelpCircle, FileText, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STORE_INFO, FAQS } from '../data';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please provide at least your Name and Phone number so we can reach you.");
      return;
    }

    setIsSubmitting(true);
    // Simulate high-end retail inbox sending delays (1.2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Let's clear form
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 font-sans text-geo-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Contact Header Block */}
        <div className="border-b border-geo-border pb-10 mb-12 space-y-4">
          <p className="text-neutral-400 text-[10px] font-display tracking-[0.25em] uppercase font-bold">Connect With StepInn</p>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <h1 className="font-display font-black text-3xl md:text-5xl text-geo-black uppercase tracking-tight">
                Inquire & Reach Us
              </h1>
              <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">
                Have questions about specific footwear models, sizes, or brand releases? Call us, chat with our team on WhatsApp, or send an inquiry below.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Methods Block */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          
          {/* Card 1: WhatsApp Support */}
          <div className="bg-[#fafafa] border border-geo-border p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 bg-emerald-50 border border-geo-border/20 flex items-center justify-center text-emerald-600 rounded-none">
                <MessageSquare size={18} className="fill-current" />
              </div>
              <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#1a1a1a]">
                Live WhatsApp Desk
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Connect directly with our Udaipur showroom representatives on WhatsApp. Get photos of different colorways and check physical sizes in real-time.
              </p>
            </div>

            <div className="pt-4">
              <a
                href={STORE_INFO.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center bg-emerald-600 bg-[#128c7e] hover:bg-[#25d366] text-white font-display text-xs px-5 py-4 tracking-widest uppercase font-bold inline-block border border-[#128c7e]"
                id="contact-wa-btn"
              >
                Start WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Card 2: Dial Channels */}
          <div className="bg-[#fafafa] border border-geo-border p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 bg-[#e5e5e5] flex items-center justify-center text-geo-black rounded-none">
                <Phone size={18} />
              </div>
              <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#1a1a1a]">
                Call Showroom Desk
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Have an urgent sizing question or want to verify store directions? Phone us directly. Click on any contact digits to dial immediately from your smartphone.
              </p>
            </div>

            <div className="pt-4 space-y-2">
              {STORE_INFO.phones.map((phone, idx) => (
                <a
                  key={idx}
                  href={`tel:${phone.value}`}
                  className="w-full text-center bg-white hover:bg-neutral-50 text-geo-black border border-geo-border font-display text-xs px-5 py-3.5 tracking-widest uppercase inline-flex items-center justify-center gap-2 font-bold"
                  id={`dial-btn-${idx}`}
                >
                  <Smartphone size={13} />
                  <span>Call {phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Card 3: Email Inboxes */}
          <div className="bg-[#fafafa] border border-geo-border p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 bg-[#e5e5e5] flex items-center justify-center text-geo-black rounded-none">
                <Mail size={18} />
              </div>
              <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#1a1a1a]">
                Official Email Inboxes
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                For corporate trade inquiries, bulk shoes sourcing requests, or brand distributorship audits, drop us an official line. We respond within 24 working hours.
              </p>
            </div>

            <div className="pt-4 space-y-2">
              {STORE_INFO.emails.map((email, idx) => (
                <a
                  key={idx}
                  href={`mailto:${email}`}
                  className="w-full text-center bg-white hover:bg-neutral-50 text-neutral-700 hover:text-geo-black border border-geo-border font-mono text-[11px] py-3.5 inline-block truncate"
                  id={`email-btn-${idx}`}
                >
                  {email}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Form and FAQ block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Inquiry Form Column (7 spans) */}
          <div className="lg:col-span-7 bg-white border border-geo-border p-8 shadow-xs">
            <div className="space-y-2 mb-8 border-b border-geo-border pb-5">
              <h2 className="font-display font-black text-2xl text-geo-black uppercase tracking-tight">Direct Showroom Message Desk</h2>
              <p className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider">Provide your inquiry specifications. We will call you back shortly.</p>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#fafafa] border border-geo-border p-8 text-center space-y-4"
                  id="form-success-card"
                >
                  <CheckCircle2 size={44} className="text-geo-black mx-auto" />
                  <div className="space-y-2">
                    <h3 className="font-display font-black text-lg text-geo-black uppercase">Message Dispatched!</h3>
                    <p className="text-xs text-neutral-605 leading-relaxed max-w-md mx-auto">
                      Thank you for contacting StepInn Footwear. Your message is safely logged inside our showroom desk system. We will contact you at your provided phone number shortly.
                    </p>
                  </div>
                  
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="bg-geo-black text-white font-display text-xs tracking-widest uppercase px-6 py-3.5 font-bold cursor-pointer"
                      id="reset-form-success"
                    >
                      Inquire Again
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name-input" className="text-[10px] font-display font-bold uppercase tracking-widest text-[#1a1a1a] block">
                        Your Full Name <span className="text-geo-black">*</span>
                      </label>
                      <div className="relative">
                        <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          id="name-input"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Arjun Sharma"
                          className="w-full pl-10 pr-4 py-3.5 border border-geo-border focus:border-geo-black focus:outline-hidden text-xs bg-[#fafafa] uppercase font-semibold text-xs tracking-wider"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone-input" className="text-[10px] font-display font-bold uppercase tracking-widest text-[#1a1a1a] block">
                        Telephone Number <span className="text-geo-black">*</span>
                      </label>
                      <div className="relative">
                        <Smartphone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          id="phone-input"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 91234 56789"
                          className="w-full pl-10 pr-4 py-3.5 border border-geo-border focus:border-geo-black focus:outline-hidden text-xs bg-[#fafafa] uppercase font-semibold text-xs tracking-wider"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email-input" className="text-[10px] font-display font-bold uppercase tracking-widest text-[#1a1a1a] block text-left">
                        Email Address <span className="text-neutral-400 text-[9px]">(Optional)</span>
                      </label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="arjun@gmail.com"
                          className="w-full pl-10 pr-4 py-3.5 border border-geo-border focus:border-geo-black focus:outline-hidden text-xs bg-[#fafafa]"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label htmlFor="subject-input" className="text-[10px] font-display font-bold uppercase tracking-widest text-[#1a1a1a] block">
                        Inquiry Topic <span className="text-neutral-400 text-[9px]">(Quick Select)</span>
                      </label>
                      <div className="relative">
                        <FileText size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <select
                          id="subject-input"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3.5 border border-geo-border focus:border-geo-black focus:outline-hidden text-xs bg-[#fafafa] appearance-none uppercase font-bold"
                        >
                          <option value="General Inquiry">General Footwear Inquiry</option>
                          <option value="Size Check">Specific Size Shelf Check</option>
                          <option value="Corporate/Bulk Sourcing">Corporate/Bulk Sourcing</option>
                          <option value="Brand distributorship">Brand Distributorship Query</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message-input" className="text-[10px] font-display font-bold uppercase tracking-widest text-[#1a1a1a] block">
                      Explain Your Requirement <span className="text-geo-black">*</span>
                    </label>
                    <textarea
                      id="message-input"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify size, brand, model or colors if you want us to lookup physical shelf stock..."
                      className="w-full p-4 border border-geo-border focus:border-geo-black focus:outline-hidden text-xs bg-[#fafafa] resize-y font-medium text-neutral-800"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-geo-black hover:bg-neutral-800 text-white font-display text-xs tracking-widest uppercase font-bold py-4.5 transition-colors disabled:bg-neutral-400 inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs border border-transparent"
                    id="submit-inquiry-form"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        <span>Verifying Stock Desk...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Submit Showroom Query</span>
                      </>
                    )}
                  </button>

                  <p className="text-[9px] uppercase tracking-wider text-neutral-400 text-center font-bold">
                    Rest assured: We comply with user information security. No sales spam calls, ever.
                  </p>

                </form>
              )}
            </AnimatePresence>
          </div>

          {/* FAQs Column (5 spans) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#fafafa] border border-geo-border p-6 md:p-8">
              <div className="flex items-center gap-2 mb-6 border-b border-geo-border pb-4">
                <HelpCircle size={20} className="text-geo-black" />
                <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#1a1a1a]">
                  Quick Showroom FAQs
                </h3>
              </div>

              {/* Accordion Layout */}
              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="bg-white border border-geo-border rounded-none transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full p-4 flex justify-between items-center text-left focus:outline-hidden cursor-pointer"
                        id={`faq-btn-${idx}`}
                      >
                        <span className="font-display font-bold text-xs tracking-tight text-geo-black uppercase">
                          {faq.question}
                        </span>
                        <span className="text-xs text-neutral-400 ml-2 font-bold">
                          {isOpen ? '—' : '+'}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="overflow-hidden"
                          >
                            <p className="px-4 pb-4 text-xs text-neutral-500 leading-relaxed border-t border-geo-border pt-3">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Visual alert */}
            <div className="bg-white border border-geo-border p-6 text-xs text-neutral-700 leading-relaxed max-w-sm mx-auto uppercase font-bold tracking-wider">
              <strong>Need Immediate Answer?</strong> <br />
              Don't wait for form systems. Telephone Bapu Bazar support directly at <a href={`tel:${STORE_INFO.phones[0].value}`} className="font-bold underline text-geo-black">{STORE_INFO.phones[0].display}</a> or write to <a href={`mailto:${STORE_INFO.emails[0]}`} className="underline text-geo-black">{STORE_INFO.emails[0]}</a>.
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
