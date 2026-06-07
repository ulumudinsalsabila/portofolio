'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Server, Database, Globe, Zap, Shield } from 'lucide-react'

const FloatingSkillCard = ({ icon: Icon, title, delay }: { icon: any; title: string; delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-morphism p-4 rounded-lg flex items-center gap-3 card-glow"
    >
      <Icon className="text-accent" size={24} />
      <span className="text-foreground font-medium">{title}</span>
    </motion.div>
  )
}

const CodeBlock = ({ code, delay }: { code: string; delay: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="bg-card/50 border border-white/10 rounded-lg p-4 font-mono text-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-3 h-3 bg-red-500 rounded-full" />
        <div className="w-3 h-3 bg-yellow-500 rounded-full" />
        <div className="w-3 h-3 bg-green-500 rounded-full" />
      </div>
      <pre className="text-secondary-foreground">
        <code>{code}</code>
      </pre>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skills = [
    { icon: Code2, title: "Frontend Architecture" },
    { icon: Server, title: "API Integration" },
    { icon: Database, title: "Data Management" },
    { icon: Globe, title: "Responsive Design" },
    { icon: Zap, title: "Performance Optimization" },
    { icon: Shield, title: "Security Best Practices" },
  ]

  const codeExamples = [
    {
      code: `// Building scalable components
const Dashboard = () => {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    fetchEnterpriseData()
      .then(setData);
  }, []);
  
  return <DataGrid data={data} />;
};`,
      delay: 0.2
    },
    {
      code: `// Enterprise-grade patterns
class UserService {
  async getUserProfile(id) {
    const cache = await this.redis
      .get(\`user:\${id}\`);
    
    return cache || this.fetchUser(id);
  }
}`,
      delay: 0.4
    },
    {
      code: `// Performance optimization
const memoizedChart = React.memo(
  ({ data, config }) => {
    return (
      <Chart 
        data={optimizeData(data)}
        {...config}
      />
    );
  }
);`,
      delay: 0.6
    }
  ]

  return (
    <section id="about" ref={ref} className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <p className="text-secondary-foreground max-w-2xl mx-auto">
            Passionate Frontend Engineer dedicated to building scalable enterprise solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-morphism p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Enterprise Frontend Specialist
              </h3>
              <p className="text-secondary-foreground leading-relaxed mb-4">
                I'm a Frontend Engineer with over 5 years of experience specializing in 
                enterprise dashboards and operational systems. My expertise lies in creating 
                scalable, performant, and user-friendly interfaces that power critical business 
                operations across healthcare, government, and private sectors.
              </p>
              <p className="text-secondary-foreground leading-relaxed mb-4">
                I thrive on solving complex frontend challenges, from building real-time 
                monitoring systems to implementing sophisticated data visualization components. 
                My approach combines modern React patterns with enterprise-grade architecture 
                principles to deliver maintainable and scalable solutions.
              </p>
              <p className="text-secondary-foreground leading-relaxed">
                Whether it's optimizing application performance for large datasets or 
                implementing responsive designs that work seamlessly across all devices, 
                I'm committed to delivering exceptional user experiences that drive business 
                value and operational efficiency.
              </p>
            </div>

            {/* Floating Skill Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <FloatingSkillCard
                  key={skill.title}
                  icon={skill.icon}
                  title={skill.title}
                  delay={0.1 * index}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Column - Animated Code Blocks */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {codeExamples.map((example, index) => (
              <CodeBlock
                key={index}
                code={example.code}
                delay={example.delay}
              />
            ))}
            
            {/* Animated Terminal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="bg-card/50 border border-white/10 rounded-lg p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <div className="font-mono text-sm">
                <div className="text-accent">$ npm run dev</div>
                <div className="text-secondary-foreground">✓ Next.js 14 server started</div>
                <div className="text-secondary-foreground">✓ TypeScript compilation successful</div>
                <div className="text-green-400">✓ Ready for enterprise development</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
