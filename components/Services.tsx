'use client';

import { Dumbbell, Users, Calendar, Trophy } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Dumbbell,
      title: 'Strength Training',
      description: 'State-of-the-art equipment and expert coaching to build power, muscle, and explosive strength.',
      gradient: 'from-orange-600 to-orange-700'
    },
    {
      icon: Users,
      title: 'Group Classes',
      description: 'High-energy group sessions including HIIT, boxing, cycling, and yoga led by certified trainers.',
      gradient: 'from-slate-800 to-slate-900'
    },
    {
      icon: Calendar,
      title: 'Personal Training',
      description: 'One-on-one customized workout plans tailored to your goals with dedicated fitness professionals.',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Trophy,
      title: 'Performance Tracking',
      description: 'Advanced metrics and progress monitoring to keep you motivated and crushing your fitness goals.',
      gradient: 'from-orange-700 to-orange-900'
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
            Unleash Your Potential
          </h2>
          <p className="text-lg font-normal leading-relaxed text-slate-600">
            World-class facilities and expert coaching designed to transform your fitness journey. 
            Every program built to push limits and deliver results.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* Icon with Gradient */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-normal leading-relaxed text-slate-600 mb-6">
                  {service.description}
                </p>

                {/* CTA Button */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-orange-600 font-semibold hover:text-orange-700 transition-colors duration-300 group/link"
                >
                  Get Started
                  <svg
                    className="w-5 h-5 ml-2 group-hover/link:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#pricing"
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View Membership Plans
          </a>
        </div>
      </div>
    </section>
  );
}
