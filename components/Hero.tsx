import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-orange-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Fitness training background"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/85 to-orange-900/90"></div>
      </div>

      {/* Accent Shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-orange-600/20 border border-orange-600/30 rounded-full px-5 py-2 backdrop-blur-sm">
              <div className="w-2 h-2 bg-orange-600 rounded-full animate-pulse"></div>
              <span className="text-orange-400 font-semibold text-sm tracking-wide" style={{ fontFamily: 'Roboto, sans-serif' }}>
                TRANSFORM YOUR BODY & MIND
              </span>
            </div>

            {/* Main Headline */}
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Unleash Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400">
                Inner Strength
              </span>
            </h1>

            {/* Subheadline */}
            <p 
              className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-xl"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Join FitForce Gym and experience world-class training, cutting-edge equipment, and a community that pushes you to be your best.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-center"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Start Free Trial
              </a>
              <a
                href="#pricing"
                className="border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white rounded-xl px-8 py-4 transition-all duration-300 text-center font-semibold backdrop-blur-sm"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                View Pricing
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-700">
              <div>
                <div 
                  className="text-3xl md:text-4xl font-bold text-orange-600 mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  5K+
                </div>
                <div 
                  className="text-slate-400 text-sm font-medium"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Active Members
                </div>
              </div>
              <div>
                <div 
                  className="text-3xl md:text-4xl font-bold text-orange-600 mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  50+
                </div>
                <div 
                  className="text-slate-400 text-sm font-medium"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Expert Trainers
                </div>
              </div>
              <div>
                <div 
                  className="text-3xl md:text-4xl font-bold text-orange-600 mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  24/7
                </div>
                <div 
                  className="text-slate-400 text-sm font-medium"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Gym Access
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Feature Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-500 hover:-translate-y-2">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 
                className="text-xl font-semibold text-white mb-2"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                High-Intensity Training
              </h3>
              <p 
                className="text-slate-400 text-sm leading-relaxed"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Push your limits with expert-led HIIT sessions
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-500 hover:-translate-y-2 mt-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 
                className="text-xl font-semibold text-white mb-2"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                Progress Tracking
              </h3>
              <p 
                className="text-slate-400 text-sm leading-relaxed"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Monitor your gains with advanced analytics
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-500 hover:-translate-y-2">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 
                className="text-xl font-semibold text-white mb-2"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                Group Classes
              </h3>
              <p 
                className="text-slate-400 text-sm leading-relaxed"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Train together in motivating group sessions
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-500 hover:-translate-y-2 mt-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 
                className="text-xl font-semibold text-white mb-2"
                style={{ fontFamily: 'Oswald, sans-serif' }}
              >
                Flexible Schedule
              </h3>
              <p 
                className="text-slate-400 text-sm leading-relaxed"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Work out anytime with 24/7 access
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a href="#services" className="flex flex-col items-center space-y-2 text-slate-400 hover:text-orange-600 transition-all duration-300">
          <span className="text-xs font-semibold tracking-wider" style={{ fontFamily: 'Roboto, sans-serif' }}>SCROLL</span>
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
