'use client';

import { useState } from 'react';
import { Dumbbell, Mail, Phone, User, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '33c584f4-f914-4cf7-845a-2b8cf065563c',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-transparent to-blue-500/10"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 rounded-2xl mb-6 shadow-xl">
            <Dumbbell className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Start Your Transformation
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed" style={{ fontFamily: 'Roboto, sans-serif' }}>
            Ready to unleash your potential? Get in touch with FitForce Gym and take the first step toward a stronger, more powerful you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Side - Contact Info & Motivational Content */}
          <div className="space-y-8">
            <div className="rounded-2xl bg-gradient-to-br from-orange-600 to-orange-700 p-8 md:p-10 shadow-2xl">
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Why Choose FitForce Gym?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>Expert Trainers</h4>
                    <p className="text-orange-50 text-sm" style={{ fontFamily: 'Roboto, sans-serif' }}>Certified professionals dedicated to your success</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>State-of-the-Art Equipment</h4>
                    <p className="text-orange-50 text-sm" style={{ fontFamily: 'Roboto, sans-serif' }}>Premium facilities for maximum performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1" style={{ fontFamily: 'Oswald, sans-serif' }}>Personalized Programs</h4>
                    <p className="text-orange-50 text-sm" style={{ fontFamily: 'Roboto, sans-serif' }}>Custom fitness plans tailored to your goals</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information Cards */}
            <div className="space-y-4">
              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-slate-700 p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-600 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1" style={{ fontFamily: 'Roboto, sans-serif' }}>Call Us</p>
                    <p className="text-white font-semibold" style={{ fontFamily: 'Oswald, sans-serif' }}>(555) 123-4567</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-slate-700 p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1" style={{ fontFamily: 'Roboto, sans-serif' }}>Email Us</p>
                    <p className="text-white font-semibold" style={{ fontFamily: 'Oswald, sans-serif' }}>info@fitforcegym.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="rounded-2xl bg-white shadow-2xl border border-slate-100 p-8 md:p-10">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-3" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  Message Received!
                </h3>
                <p className="text-slate-600 mb-8 font-normal leading-relaxed" style={{ fontFamily: 'Roboto, sans-serif' }}>
                  Thanks for reaching out! A FitForce team member will contact you within 24 hours to discuss your fitness journey.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-slate-900 font-semibold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:ring-orange-500 py-4 px-5 pl-12 transition-all duration-300 font-normal"
                      style={{ fontFamily: 'Roboto, sans-serif' }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-slate-900 font-semibold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:ring-orange-500 py-4 px-5 pl-12 transition-all duration-300 font-normal"
                      style={{ fontFamily: 'Roboto, sans-serif' }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-slate-900 font-semibold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="(555) 123-4567"
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:ring-orange-500 py-4 px-5 pl-12 transition-all duration-300 font-normal"
                      style={{ fontFamily: 'Roboto, sans-serif' }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-slate-900 font-semibold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                    Message *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your fitness goals..."
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-orange-500 focus:ring-orange-500 py-4 px-5 pl-12 transition-all duration-300 resize-none font-normal"
                      style={{ fontFamily: 'Roboto, sans-serif' }}
                    ></textarea>
                  </div>
                </div>

                {status === 'error' && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <p className="text-red-800 text-sm font-normal" style={{ fontFamily: 'Roboto, sans-serif' }}>
                      Something went wrong. Please try again or call us directly.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Dumbbell className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-slate-500 text-sm text-center font-normal" style={{ fontFamily: 'Roboto, sans-serif' }}>
                  We respect your privacy. Your information will never be shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
