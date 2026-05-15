'use client'

import { motion } from 'framer-motion'
import { 
  Code2, Server, Database, Github, 
  Container, Send, Figma, Rocket, 
  Terminal, Chrome, Globe, Cpu,
  Layers, Package, Cloud, Shield
} from 'lucide-react'

const SkillCard = ({ icon: Icon, name, category, delay }: { 
  icon: any; 
  name: string; 
  category: string; 
  delay: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay, duration: 0.5, type: "spring" }}
      whileHover={{ 
        scale: 1.1, 
        rotate: 5,
        boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)"
      }}
      className="glass-morphism p-6 rounded-xl text-center card-glow cursor-pointer group"
    >
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-accent-blue/10 rounded-lg group-hover:bg-accent-blue/20 transition-colors">
          <Icon className="text-accent-blue" size={32} />
        </div>
      </div>
      <h3 className="text-text-primary font-semibold mb-2">{name}</h3>
      <p className="text-text-secondary text-xs">{category}</p>
    </motion.div>
  )
}

const CategorySection = ({ title, skills, delay }: { 
  title: string; 
  skills: Array<{ icon: any; name: string }>; 
  delay: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="space-y-6"
    >
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: delay + 0.2, duration: 0.5 }}
        className="text-2xl font-bold gradient-text"
      >
        {title}
      </motion.h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <SkillCard
            key={skill.name}
            icon={skill.icon}
            name={skill.name}
            category={title}
            delay={delay + 0.1 * index}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const frontendSkills = [
    { icon: Code2, name: "React.js" },
    { icon: Layers, name: "Next.js" },
    { icon: Cpu, name: "TypeScript" },
    { icon: Code2, name: "JavaScript" },
    { icon: Globe, name: "Tailwind CSS" },
    { icon: Chrome, name: "Bootstrap" },
    { icon: Package, name: "Svelte" },
    { icon: Layers, name: "Nuxt.js" },
  ]

  const backendSkills = [
    { icon: Server, name: "Laravel" },
    { icon: Code2, name: "PHP" },
    { icon: Globe, name: "REST API" },
    { icon: Terminal, name: "Node.js" },
  ]

  const databaseSkills = [
    { icon: Database, name: "MySQL" },
    { icon: Database, name: "PostgreSQL" },
  ]

  const toolsSkills = [
    { icon: Github, name: "Git" },
    { icon: Container, name: "Docker" },
    { icon: Send, name: "Postman" },
    { icon: Figma, name: "Figma" },
    { icon: Rocket, name: "Vercel" },
    { icon: Terminal, name: "Linux" },
  ]

  return (
    <section id="skills" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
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
            Technical Skills
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Comprehensive expertise across the full stack with focus on modern frontend technologies
          </p>
        </motion.div>

        <div className="space-y-16">
          <CategorySection
            title="Frontend"
            skills={frontendSkills}
            delay={0.2}
          />

          <CategorySection
            title="Backend"
            skills={backendSkills}
            delay={0.4}
          />

          <CategorySection
            title="Database"
            skills={databaseSkills}
            delay={0.6}
          />

          <CategorySection
            title="Tools"
            skills={toolsSkills}
            delay={0.8}
          />
        </div>

        {/* Skill Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-20 glass-morphism p-8 rounded-xl"
        >
          <h3 className="text-2xl font-bold gradient-text mb-8 text-center">
            Expertise Level
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Frontend Development", level: 95 },
              { name: "React/Next.js", level: 90 },
              { name: "TypeScript", level: 85 },
              { name: "API Integration", level: 88 },
              { name: "Performance Optimization", level: 82 },
              { name: "UI/UX Design", level: 78 },
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + index * 0.1, duration: 0.5 }}
                className="space-y-2"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-text-primary">{skill.name}</span>
                  <span className="text-accent-blue">{skill.level}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ delay: 1.2 + index * 0.1, duration: 1, ease: "easeOut" }}
                    className="h-2 bg-gradient-to-r from-accent-blue to-blue-400 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
