import { motion } from 'framer-motion'
import { Brain, Cpu, Network, Shield, Zap, Cloud } from 'lucide-react'

const Technology = () => {
  const techStack = [
    {
      icon: <Brain className="h-12 w-12" />,
      title: "Neural Signal Processing",
      description: "Advanced EEG sensors capture brain activity with microsecond precision, filtering noise and amplifying relevant signals.",
      details: ["1000Hz sampling rate", "Active noise cancellation", "Multi-band frequency analysis"]
    },
    {
      icon: <Cpu className="h-12 w-12" />,
      title: "AI Language Models",
      description: "State-of-the-art transformer models trained on millions of brain-signal patterns to understand intent.",
      details: ["GPT-4 integration", "Custom neural decoders", "Continuous learning algorithms"]
    },
    {
      icon: <Network className="h-12 w-12" />,
      title: "Edge Computing",
      description: "On-device processing ensures minimal latency and maximum privacy for your neural data.",
      details: ["< 10ms latency", "Local processing", "Encrypted data streams"]
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Security & Privacy",
      description: "Military-grade encryption and local processing keep your thoughts completely private.",
      details: ["AES-256 encryption", "Zero-knowledge architecture", "GDPR compliant"]
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Real-time Processing",
      description: "Instant translation of thoughts to actions with our optimized neural processing pipeline.",
      details: ["Parallel processing", "Hardware acceleration", "Predictive caching"]
    },
    {
      icon: <Cloud className="h-12 w-12" />,
      title: "Cloud Integration",
      description: "Optional cloud features for backup, sharing, and collaborative experiences.",
      details: ["Secure cloud sync", "Cross-device support", "API integrations"]
    }
  ]

  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            The science behind <span className="text-gradient">NeuroLink</span>
          </h1>
          <p className="text-xl text-apple-gray max-w-3xl mx-auto">
            Cutting-edge neuroscience meets artificial intelligence to create 
            the most advanced brain-computer interface ever developed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="text-neural-purple mb-4">{tech.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{tech.title}</h3>
              <p className="text-apple-gray mb-4">{tech.description}</p>
              <ul className="space-y-2">
                {tech.details.map((detail, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-neural-purple rounded-full" />
                    <span className="text-sm">{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-12 text-white"
        >
          <h2 className="text-4xl font-bold mb-8 text-center">How it works</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Capture", desc: "Sensors detect electrical brain activity" },
              { step: "2", title: "Process", desc: "AI models interpret neural patterns" },
              { step: "3", title: "Translate", desc: "Thoughts converted to digital commands" },
              { step: "4", title: "Execute", desc: "Actions performed on connected devices" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-white/80 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">
            Built on decades of research
          </h2>
          <p className="text-lg text-apple-gray mb-8 max-w-2xl mx-auto">
            Our technology is backed by over 20 years of neuroscience research 
            and partnerships with leading universities worldwide.
          </p>
          <button className="bg-neural-purple text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-purple-700 transition-all">
            Read our white paper
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default Technology