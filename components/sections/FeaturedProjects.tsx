'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Monitor, Map, Activity, Briefcase, Zap, Globe } from 'lucide-react'

const ProjectCard = ({ 
  title, 
  description, 
  techStack, 
  icon: Icon, 
  delay, 
  featured = false,
  span = "col-span-1"
}: {
  title: string
  description: string
  techStack: string
  icon: any
  delay: number
  featured?: boolean
  span?: string
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, type: "spring" }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
      }}
      className={`${span} glass-morphism rounded-xl p-6 card-glow group cursor-pointer relative overflow-hidden`}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-accent-blue/10 rounded-lg group-hover:bg-accent-blue/20 transition-colors">
            <Icon className="text-accent-blue" size={24} />
          </div>
          {featured && (
            <span className="px-2 py-1 bg-accent-blue/20 text-accent-blue text-xs rounded-full">
              Featured
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-accent-blue transition-colors">
          {title}
        </h3>
        
        <p className="text-text-secondary text-sm mb-4 line-clamp-3">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {techStack.split(' • ').map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-white/10 text-text-secondary text-xs rounded-full hover:bg-accent-blue/20 hover:text-accent-blue transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4 text-text-secondary hover:text-accent-blue transition-colors">
          <button className="flex items-center gap-1 text-sm hover:text-accent-blue transition-colors">
            <ExternalLink size={16} />
            <span>View Project</span>
          </button>
          <button className="flex items-center gap-1 text-sm hover:text-accent-blue transition-colors">
            <Github size={16} />
            <span>Code</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function FeaturedProjects() {
  const projects = [
    {
      title: "ERP Client Dashboard",
      description: "Enterprise operational dashboard with analytics, reporting, and monitoring systems for business intelligence and decision-making.",
      techStack: "React.js • Laravel • TypeScript",
      icon: Monitor,
      featured: true,
      span: "md:col-span-2"
    },
    {
      title: "Tactical Board Football",
      description: "Interactive tactical board application with drag-and-drop visualization and responsive interaction for sports strategy planning.",
      techStack: "Next.js • React.js • TypeScript",
      icon: Activity,
      span: "md:col-span-1"
    },
    {
      title: "SIMRS Hospital System",
      description: "Hospital information system for healthcare operational management, patient records, and medical workflow optimization.",
      techStack: "Laravel • React.js • MySQL",
      icon: Monitor,
      span: "md:col-span-1"
    },
    {
      title: "Marine Traffic Monitoring",
      description: "Map-based monitoring and visualization platform with operational dashboard systems for maritime traffic management.",
      techStack: "React.js • GIS • API Integration",
      icon: Map,
      span: "md:col-span-2"
    },
    {
      title: "projectedAI",
      description: "Modern AI-based frontend platform with scalable architecture and responsive interfaces for machine learning applications.",
      techStack: "React.js • Next.js • TypeScript",
      icon: Zap,
      span: "md:col-span-1"
    },
    {
      title: "WCC Frontend",
      description: "Enterprise frontend platform with reusable component architecture and operational workflows for business processes.",
      techStack: "React.js • Next.js • TypeScript",
      icon: Briefcase,
      span: "md:col-span-1"
    },
    {
      title: "Adenco Platform",
      description: "Operational business platform with scalable frontend implementation and API integration for enterprise solutions.",
      techStack: "React.js • TypeScript",
      icon: Globe,
      featured: true,
      span: "md:col-span-2"
    }
  ]

  return (
    <section id="projects" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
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
            Featured Projects
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Enterprise-grade applications and systems built with modern technologies and best practices
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              icon={project.icon}
              delay={0.1 * index}
              featured={project.featured}
              span={project.span}
            />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent-blue hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-medium transition-colors"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
