import Link from 'next/link';
import { Dumbbell, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const programs = [
    { name: 'Strength Training', href: '#services' },
    { name: 'Cardio Classes', href: '#services' },
    { name: 'Personal Training', href: '#services' },
    { name: 'Group Fitness', href: '#services' }
  ];

  const contactInfo = [
    { icon: Phone, text: '(555) 123-4567' },
    { icon: Mail, text: 'info@fitforcegym.com' },
    { icon: MapPin, text: '123 Fitness Ave, Strong City, SC 12345' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Oswald, sans-serif' }}>
                FitForce Gym
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-6" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Transform your body, elevate your mind, and unleash your inner strength with FitForce Gym.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-slate-900 p-3 rounded-lg hover:bg-orange-600 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-orange-600 transition-colors duration-300 inline-flex items-center group"
                    style={{ fontFamily: 'Roboto, sans-serif' }}
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Programs
            </h3>
            <ul className="space-y-3">
              {programs.map((program) => (
                <li key={program.name}>
                  <a
                    href={program.href}
                    className="text-slate-400 hover:text-orange-600 transition-colors duration-300 inline-flex items-center group"
                    style={{ fontFamily: 'Roboto, sans-serif' }}
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {program.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Contact Us
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-400" style={{ fontFamily: 'Roboto, sans-serif' }}>
                  <item.icon className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span className="leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold tracking-tight mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Join Our Community
            </h3>
            <p className="text-slate-400 mb-6" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Get fitness tips, workout plans, and exclusive offers delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-xl bg-slate-900 border border-slate-800 focus:border-orange-600 focus:ring-2 focus:ring-orange-600 focus:outline-none text-white placeholder-slate-500 transition-all duration-300"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              />
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm" style={{ fontFamily: 'Roboto, sans-serif' }}>
              © {new Date().getFullYear()} FitForce Gym. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-slate-400 hover:text-orange-600 text-sm transition-colors duration-300"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-orange-600 text-sm transition-colors duration-300"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-orange-600 text-sm transition-colors duration-300"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
