'use client'

import { motion } from 'framer-motion'
import { Github, Star, GitBranch, Code, ExternalLink, Calendar } from 'lucide-react'

const RepoCard = ({ name, description, stars, forks, language, delay }: {
  name: string
  description: string
  stars: number
  forks: number
  language: string
  delay: number
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}
      className="glass-morphism p-6 rounded-xl card-glow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent-blue/10 rounded-lg">
            <Github className="text-accent-blue" size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-primary">{name}</h3>
            <p className="text-text-secondary text-sm">{description}</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-text-secondary text-sm mb-4">
        <div className="flex items-center gap-1">
          <Star size={16} className="text-yellow-500" />
          <span>{stars}</span>
        </div>
        <div className="flex items-center gap-1">
          <GitBranch size={16} />
          <span>{forks}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          <span>{language}</span>
        </div>
      </div>
      
      <button className="flex items-center gap-2 text-accent-blue hover:text-blue-400 transition-colors text-sm">
        <ExternalLink size={16} />
        <span>View Repository</span>
      </button>
    </motion.div>
  )
}

export default function GitHubActivity() {
  const repositories = [
    {
      name: "ulumudin-portfolio",
      description: "Modern portfolio website built with Next.js 14 and TypeScript",
      stars: 42,
      forks: 12,
      language: "TypeScript"
    },
    {
      name: "enterprise-dashboard",
      description: "React-based enterprise operational dashboard with real-time analytics",
      stars: 128,
      forks: 34,
      language: "TypeScript"
    },
    {
      name: "hospital-management-system",
      description: "Laravel-based hospital information management system",
      stars: 89,
      forks: 23,
      language: "PHP"
    },
    {
      name: "tactical-football-board",
      description: "Interactive football tactical board with drag-and-drop functionality",
      stars: 56,
      forks: 15,
      language: "JavaScript"
    },
    {
      name: "marine-traffic-monitor",
      description: "GIS-based marine traffic monitoring and visualization platform",
      stars: 73,
      forks: 19,
      language: "TypeScript"
    },
    {
      name: "ai-frontend-platform",
      description: "Modern AI-based frontend platform with scalable architecture",
      stars: 94,
      forks: 28,
      language: "TypeScript"
    }
  ]

  return (
    <section id="github" className="py-20 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 40% 40%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 60% 60%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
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
            GitHub Activity
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Active contributor to open source projects and enterprise solutions
          </p>
        </motion.div>

        {/* GitHub Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-morphism p-8 rounded-xl mb-12 text-center"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-accent-blue to-blue-400 rounded-full flex items-center justify-center">
                <Github className="text-white" size={40} />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-text-primary mb-1">@ulumudinsalsabila</h3>
                <p className="text-text-secondary mb-2">Frontend Engineer & Open Source Contributor</p>
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>Joined 2016</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-500" />
                    <span>500+ stars</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitBranch size={16} />
                    <span>150+ contributions</span>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://github.com/ulumudinsalsabila', '_blank')}
              className="bg-accent-blue hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Github size={20} />
              Visit GitHub Profile
            </motion.button>
          </div>
        </motion.div>

        {/* Repository Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {repositories.map((repo, index) => (
            <RepoCard
              key={repo.name}
              name={repo.name}
              description={repo.description}
              stars={repo.stars}
              forks={repo.forks}
              language={repo.language}
              delay={0.1 * index}
            />
          ))}
        </div>

        {/* Contribution Graph Placeholder */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="glass-morphism p-6 rounded-xl"
        >
          <h3 className="text-xl font-bold text-text-primary mb-4">Contribution Activity</h3>
          <div className="grid grid-cols-52 gap-1 mb-4">
            {Array.from({ length: 364 }, (_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.001, duration: 0.1 }}
                className="w-3 h-3 bg-accent-blue/20 rounded-sm"
                style={{
                  backgroundColor: Math.random() > 0.7 
                    ? 'rgba(59, 130, 246, 0.8)' 
                    : Math.random() > 0.4 
                    ? 'rgba(59, 130, 246, 0.5)' 
                    : 'rgba(59, 130, 246, 0.2)'
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-sm text-text-secondary">
            <span>Less</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent-blue/20 rounded-sm" />
              <div className="w-3 h-3 bg-accent-blue/50 rounded-sm" />
              <div className="w-3 h-3 bg-accent-blue/80 rounded-sm" />
            </div>
            <span>More</span>
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}
