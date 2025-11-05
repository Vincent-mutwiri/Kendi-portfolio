import React from 'react'
import { User, Heart, Award, Globe } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A passionate educator dedicated to nurturing well-rounded, culturally aware global citizens
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image Placeholder */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#FF6B6B] to-[#4ECDC4] rounded-3xl shadow-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-white">
                  <User size={200} strokeWidth={1} />
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FFE66D] rounded-full opacity-50 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#4ECDC4] rounded-full opacity-50 blur-xl"></div>
            </div>

            {/* About Content */}
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">
                Winfred Kendi
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Dedicated and passionate educator with a strong foundation in early childhood development 
                and international curricula. I am committed to fostering inclusive, student-centered learning 
                environments that nurture well-rounded, culturally aware global citizens.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Specialized in Montessori methods and modern pedagogical approaches with a focus on 
                holistic child development. My journey in education has been driven by a deep belief 
                that every child deserves to feel valued, supported, and inspired.
              </p>

              {/* Key Highlights */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-[#FF6B6B]/10 p-3 rounded-lg">
                    <Heart className="text-[#FF6B6B]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Passionate & Caring</h4>
                    <p className="text-gray-600">Creating nurturing environments where every child thrives</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#4ECDC4]/10 p-3 rounded-lg">
                    <Award className="text-[#4ECDC4]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Certified Professional</h4>
                    <p className="text-gray-600">Multiple certifications in early childhood and international curricula</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#FFE66D]/10 p-3 rounded-lg">
                    <Globe className="text-[#FFE66D]" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Global Mindset</h4>
                    <p className="text-gray-600">Fostering cultural awareness and global citizenship</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
