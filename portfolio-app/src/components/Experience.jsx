import React from 'react'
import { Briefcase, TrendingUp, Users, BookOpen } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Early Childhood Educator',
      company: 'Little Explorers International Academy',
      period: '2023 - Present',
      color: '#FF6B6B',
      achievements: [
        'Create and implement engaging lesson plans for 25+ students aged 3-6 years',
        'Foster nurturing classroom environment using Montessori-inspired learning centers',
        '95% of students meeting or exceeding developmental milestones',
        '30% improvement in student engagement through innovative teaching strategies',
        'Implemented reading program improving early literacy rates by 40%'
      ]
    },
    {
      title: 'Preschool Teacher',
      company: 'Bright Beginnings Learning Center',
      period: '2019 - 2023',
      color: '#4ECDC4',
      achievements: [
        'Developed age-appropriate curriculum for diverse learning needs',
        'Collaborated with parents to support student development',
        'Organized educational events and parent workshops',
        'Mentored junior teachers in classroom management'
      ]
    },
    {
      title: "Teacher's Assistant",
      company: 'Sunshine Montessori School',
      period: '2016 - 2019',
      color: '#FFE66D',
      achievements: [
        'Supported lead teacher in daily classroom activities',
        'Prepared learning materials and classroom environment',
        'Assisted in student assessment and progress tracking',
        'Built strong relationships with students and families'
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A journey of growth, learning, and making a difference in children's lives
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#FF6B6B] via-[#4ECDC4] to-[#FFE66D]"></div>

            {experiences.map((exp, index) => (
              <div key={index} className={`mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'}`}>
                <div className={`relative ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white shadow-lg" style={{ backgroundColor: exp.color }}></div>

                  {/* Content Card */}
                  <div className={`bg-white rounded-2xl shadow-lg p-8 card-hover ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-lg" style={{ backgroundColor: `${exp.color}20` }}>
                        <Briefcase style={{ color: exp.color }} size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                        <p className="text-lg font-semibold mb-1" style={{ color: exp.color }}>{exp.company}</p>
                        <p className="text-gray-500 font-medium">{exp.period}</p>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-600">
                          <TrendingUp className="flex-shrink-0 mt-1" style={{ color: exp.color }} size={16} />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
