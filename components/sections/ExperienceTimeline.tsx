'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase, GraduationCap } from 'lucide-react'

const TimelineItem = ({ 
  company, 
  role, 
  period, 
  description, 
  isLeft, 
  delay 
}: {
  company: string
  role: string
  period: string
  description: string[]
  isLeft: boolean
  delay: number
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.6, type: "spring" }}
      className={`flex items-center mb-12 ${isLeft ? 'flex-row-reverse' : ''}`}
    >
      {/* Content Card */}
      <motion.div
        whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}
        className={`w-full md:w-5/12 glass-morphism p-6 rounded-xl card-glow ${isLeft ? 'md:mr-8' : 'md:ml-8'}`}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-1">{company}</h3>
            <p className="text-accent font-medium">{role}</p>
          </div>
          <div className="flex items-center gap-2 text-secondary-foreground text-sm">
            <Calendar size={16} />
            <span>{period}</span>
          </div>
        </div>
        
        <ul className="space-y-2">
          {description.map((item, index) => (
            <li key={index} className="text-secondary-foreground text-sm flex items-start gap-2">
              <span className="text-accent mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Timeline Dot and Line */}
      <div className="relative flex items-center justify-center w-12 h-12 mx-4">
        {/* Vertical Line */}
        <div className="timeline-line" />
        
        {/* Animated Dot */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: delay + 0.3, duration: 0.3, type: "spring" }}
          className="timeline-dot"
        />
      </div>

      {/* Empty Space for Alternating Layout */}
      <div className="hidden md:block w-5/12" />
    </motion.div>
  )
}

export default function ExperienceTimeline() {
  const experiences = [
    {
      company: "PT Altimeda Cipta Visitama",
      role: "Frontend Developer",
      period: "2024–Present",
      description: [
        "Develop enterprise frontend systems using React.js, Next.js, and TypeScript."
      ]
    },
    {
      company: "PT SUPERNOVA",
      role: "Programmer",
      period: "2022–2024",
      description: [
        "Develop and maintain internal web applications for company operations.",
        "Build responsive frontend interfaces using React.js and modern JavaScript frameworks.",
        "Develop RESTful APIs and backend services using Laravel.",
        "Optimize application performance, database queries, and system workflows.",
        "Collaborate with cross-functional teams to deliver scalable business solutions."
      ]
    },
    {
      company: "PT Reka Cipta Solusi",
      role: "Programmer",
      period: "2020–2022",
      description: [
        "Developed enterprise web applications for government and private sector clients.",
        "Implemented dynamic dashboards, reporting systems, and data management modules.",
        "Integrated frontend and backend systems using Laravel and JavaScript frameworks.",
        "Managed database structure, API integration, and application deployment.",
        "Participated in system analysis, debugging, and maintenance processes."
      ]
    },
    {
      company: "Moonloghtech",
      role: "Freelance Programmer",
      period: "2020–Present",
      description: [
        "Delivered custom web-based solutions for multiple clients across various industries.",
        "Built fullstack applications including POS systems, GIS platforms, registration systems, and internal business tools.",
        "Developed responsive UI/UX and backend architectures using Laravel and React.js.",
        "Handled project deployment, maintenance, and feature enhancement.",
        "Worked independently on client requirements, technical planning, and implementation."
      ]
    },
    {
      company: "CV Venus Media Teknologi",
      role: "Programmer",
      period: "2017–2020",
      description: [
        "Developed and maintained web applications for internal and external clients.",
        "Built information systems, administrative tools, and data management applications.",
        "Created responsive interfaces using HTML, CSS, JavaScript, and PHP.",
        "Managed MySQL databases and optimized system functionality.",
        "Collaborated with development teams to improve application quality and usability."
      ]
    },
    {
      company: "PT Indismart Creative Idea",
      role: "Junior Programmer (Internship)",
      period: "2016",
      description: [
        "Assisted in developing company web applications and system features.",
        "Supported frontend and backend development processes.",
        "Learned software development workflows, debugging, and database management.",
        "Participated in testing and application maintenance activities."
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 70% 70%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Experience Timeline
          </h2>
          <p className="text-secondary-foreground max-w-2xl mx-auto">
            Professional journey through enterprise development and system architecture
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Main Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent-blue via-blue-400 to-accent-blue opacity-20" />
          
          {/* Timeline Items */}
          <div className="relative">
            {experiences.map((exp, index) => (
              <TimelineItem
                key={exp.company}
                company={exp.company}
                role={exp.role}
                period={exp.period}
                description={exp.description}
                isLeft={index % 2 === 0}
                delay={0.1 * index}
              />
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 glass-morphism p-8 rounded-xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">8+</div>
              <div className="text-secondary-foreground text-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">6</div>
              <div className="text-secondary-foreground text-sm">Companies</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">50+</div>
              <div className="text-secondary-foreground text-sm">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">15+</div>
              <div className="text-secondary-foreground text-sm">Technologies</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
