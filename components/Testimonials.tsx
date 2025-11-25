'use client'

import Image from 'next/image'

const testimonials = [
  {
    name: "Marcus Johnson",
    role: "Competitive Bodybuilder",
    image: "https://i.pravatar.cc/150?img=12",
    quote: "FitForce Gym transformed my training completely. The equipment is top-tier, the trainers push me to my limits, and the energy here is unmatched. I've gained 15lbs of pure muscle in 6 months."
  },
  {
    name: "Sarah Chen",
    role: "Marathon Runner",
    image: "https://i.pravatar.cc/150?img=47",
    quote: "The personalized training programs and recovery facilities at FitForce helped me shave 12 minutes off my marathon time. This gym understands what serious athletes need to perform at their peak."
  },
  {
    name: "David Torres",
    role: "Former College Athlete",
    image: "https://i.pravatar.cc/150?img=33",
    quote: "After years away from competitive sports, FitForce reignited my passion for fitness. The community is incredibly supportive, and the results speak for themselves. Best investment in my health I've ever made."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Real Results, Real People
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Hear from FitForce Gym members who transformed their bodies and lives through dedication and our world-class training programs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-orange-100">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {testimonial.name}
                  </h3>
                  <p className="text-orange-600 font-medium text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="relative">
                <svg
                  className="absolute -top-2 -left-2 w-8 h-8 text-orange-100"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="font-normal leading-relaxed text-slate-600 relative z-10 pl-6">
                  {testimonial.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Your Transformation
          </a>
        </div>
      </div>
    </section>
  )
}
