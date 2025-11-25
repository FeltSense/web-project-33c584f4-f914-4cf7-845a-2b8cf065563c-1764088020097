'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Limited Pre-Order Offer
          </h2>
          <p className="text-lg leading-relaxed text-slate-600" style={{ fontFamily: 'Roboto, sans-serif' }}>
            Lock in your founding member rate and get lifetime access to FitForce Gym premium features
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            {/* Badge */}
            <div className="inline-block bg-gradient-to-r from-orange-600 via-orange-700 to-orange-900 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
              🔥 Founding Member
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  $29
                </span>
                <span className="text-slate-500" style={{ fontFamily: 'Roboto, sans-serif' }}>
                  one-time
                </span>
              </div>
              <p className="text-slate-600" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Lifetime premium access • No recurring fees
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              {[
                'Unlimited access to all workout programs',
                'Personalized training plans & nutrition guides',
                'Live virtual classes with certified trainers',
                'Advanced progress tracking & analytics',
                'Priority support & exclusive community',
                'Lifetime updates & new content',
              ].map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-orange-600" />
                  </div>
                  <span className="text-slate-600 leading-relaxed" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Pre-Order Now - $29
            </button>

            {/* Trust Badge */}
            <p className="text-center text-sm text-slate-500 mt-6" style={{ fontFamily: 'Roboto, sans-serif' }}>
              🔒 Secure checkout powered by Stripe
            </p>
          </div>

          {/* Money Back Guarantee */}
          <div className="text-center mt-8">
            <p className="text-slate-600" style={{ fontFamily: 'Roboto, sans-serif' }}>
              <span className="font-semibold text-slate-900">30-Day Money-Back Guarantee</span>
              <br />
              Not satisfied? Get a full refund, no questions asked.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
