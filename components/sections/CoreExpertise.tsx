'use client'

import { motion } from 'framer-motion'
import { 
  Monitor, Server, Database, Globe, 
  Shield, Zap, Layers, Cpu,
  BarChart3, Cloud, Code2, Users,
  Map, Building, Heart, Settings
} from 'lucide-react'

const ExpertiseTag = ({ text, icon: Icon, delay, size = "normal" }: {
  text: string
  icon: any
  delay: number
  size?: "small" | "normal" | "large"
}) => {
  const sizeClasses = {
    small: "px-3 py-2 text-sm",
    normal: "px-4 py-3 text-base",
    large: "px-6 py-4 text-lg"
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: Math.random() * 10 - 5 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ 
        delay, 
        duration: 0.5, 
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.1, 
        rotate: Math.random() * 10 - 5,
        boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)"
      }}
      className={`${sizeClasses[size]} glass-morphism rounded-full flex items-center gap-2 card-glow cursor-pointer`}
    >
      <Icon className="text-accent-blue" size={size === "large" ? 24 : size === "small" ? 16 : 20} />
      <span className="text-text-primary font-medium">{text}</span>
    </motion.div>
  )
}

export default function CoreExpertise() {
  const expertise = [
    { text: "Enterprise Dashboard", icon: Monitor, size: "large" as const },
    { text: "Frontend Architecture", icon: Layers, size: "normal" as const },
    { text: "Operational Monitoring", icon: BarChart3, size: "normal" as const },
    { text: "Healthcare Platforms", icon: Heart, size: "large" as const },
    { text: "GIS Systems", icon: Map, size: "normal" as const },
    { text: "Government Digital Services", icon: Building, size: "large" as const },
    { text: "Responsive UI", icon: Globe, size: "normal" as const },
    { text: "API Integration", icon: Server, size: "normal" as const },
    { text: "Scalable Component Systems", icon: Code2, size: "large" as const },
    { text: "Performance Optimization", icon: Zap, size: "normal" as const },
    { text: "Security Best Practices", icon: Shield, size: "normal" as const },
    { text: "Database Management", icon: Database, size: "normal" as const },
    { text: "Cloud Architecture", icon: Cloud, size: "normal" as const },
    { text: "Team Collaboration", icon: Users, size: "small" as const },
    { text: "System Configuration", icon: Settings, size: "small" as const },
    { text: "Technical Leadership", icon: Cpu, size: "small" as const },
  ]

  return (
    <section id="expertise" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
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
            Core Expertise
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Specialized skills and competencies that drive enterprise solutions
          </p>
        </motion.div>

        {/* Animated Tag Cloud */}
        <div className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto">
          {expertise.map((item, index) => (
            <ExpertiseTag
              key={item.text}
              text={item.text}
              icon={item.icon}
              delay={0.05 * index}
              size={item.size}
            />
          ))}
        </div>

        {/* Expertise Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 grid md:grid-cols-3 gap-8"
        >
          <div className="glass-morphism p-6 rounded-xl text-center card-glow">
            <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Monitor className="text-accent-blue" size={32} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Frontend Excellence</h3>
            <p className="text-text-secondary text-sm">
              Building responsive, performant, and scalable user interfaces with modern frameworks
            </p>
          </div>

          <div className="glass-morphism p-6 rounded-xl text-center card-glow">
            <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Server className="text-accent-blue" size={32} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">System Integration</h3>
            <p className="text-text-secondary text-sm">
              Seamless API integration and backend connectivity for enterprise applications
            </p>
          </div>

          <div className="glass-morphism p-6 rounded-xl text-center card-glow">
            <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="text-accent-blue" size={32} />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Performance Focus</h3>
            <p className="text-text-secondary text-sm">
              Optimizing applications for speed, efficiency, and exceptional user experience
            </p>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent-blue hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-medium transition-colors"
          >
            Discuss Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
