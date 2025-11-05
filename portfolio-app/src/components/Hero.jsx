import React from 'react'
import { Sparkles, BookOpen, Heart } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#FFE66D]/20 via-[#4ECDC4]/20 to-[#FF6B6B]/20 pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF6B6B]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#4ECDC4]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#FFE66D]/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8 animate-bounce">
            <Sparkles className="text-[#FF6B6B]" size={20} />
            <span className="text-sm font-semibold text-gray-700">Global-Minded Educator</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="gradient-text">Winfred Kendi</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Transforming young minds through <span className="text-[#FF6B6B] font-semibold">Montessori methods</span>, 
            <span className="text-[#4ECDC4] font-semibold"> international curricula</span>, and 
            <span className="text-[#FFE66D] font-semibold"> inclusive education</span>
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg card-hover">
              <div className="text-4xl font-bold text-[#FF6B6B] mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg card-hover">
              <div className="text-4xl font-bold text-[#4ECDC4] mb-2">500+</div>
              <div className="text-gray-600">Students Taught</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg card-hover">
              <div className="text-4xl font-bold text-[#FFE66D] mb-2">3</div>
              <div className="text-gray-600">Certifications</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#about"
              className="inline-flex items-center gap-2 bg-[#FF6B6B] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#ff5252] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <BookOpen size={20} />
              Explore My Journey
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-[#FF6B6B] px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 border-2 border-[#FF6B6B]"
            >
              <Heart size={20} />
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
