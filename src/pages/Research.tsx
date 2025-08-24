import { motion } from 'framer-motion'
import { FileText, Users, Award, TrendingUp, BookOpen, Globe } from 'lucide-react'

const Research = () => {
  const publications = [
    {
      title: "Decoding Natural Language from Brain Signals Using Transformer Models",
      journal: "Nature Neuroscience",
      year: "2024",
      citations: 127
    },
    {
      title: "Real-time Thought-to-Text Translation via Non-invasive EEG",
      journal: "Science Advances",
      year: "2024",
      citations: 89
    },
    {
      title: "Privacy-Preserving Brain-Computer Interfaces: A Framework",
      journal: "IEEE Neural Engineering",
      year: "2023",
      citations: 203
    }
  ]

  const stats = [
    { icon: <FileText className="h-8 w-8" />, value: "50+", label: "Published Papers" },
    { icon: <Users className="h-8 w-8" />, value: "200+", label: "Researchers" },
    { icon: <Award className="h-8 w-8" />, value: "15", label: "Patents Filed" },
    { icon: <Globe className="h-8 w-8" />, value: "30+", label: "Partner Universities" }
  ]

  const researchAreas = [
    {
      title: "Neural Decoding",
      description: "Advanced algorithms for interpreting complex brain signals and extracting meaningful information from neural activity patterns."
    },
    {
      title: "Machine Learning",
      description: "Development of specialized AI models trained on vast datasets of brain signals to understand and predict user intent."
    },
    {
      title: "Signal Processing",
      description: "Novel techniques for filtering, amplifying, and processing weak electrical signals from the brain in real-time."
    },
    {
      title: "Human-Computer Interaction",
      description: "Research into intuitive interfaces that seamlessly translate thoughts into digital actions without conscious effort."
    },
    {
      title: "Neuroscience",
      description: "Fundamental research into brain function, neural pathways, and the biological basis of thought and consciousness."
    },
    {
      title: "Ethics & Privacy",
      description: "Developing frameworks for responsible use of brain-computer interfaces while protecting user privacy and autonomy."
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
            Pioneering the future of <span className="text-gradient">neurotechnology</span>
          </h1>
          <p className="text-xl text-apple-gray max-w-3xl mx-auto">
            Our research pushes the boundaries of what's possible in brain-computer 
            interfaces, combining neuroscience, AI, and engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-neural-purple mb-2 flex justify-center">{stat.icon}</div>
              <div className="text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-apple-gray">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Research Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                <p className="text-apple-gray text-sm">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl p-12 mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Recent Publications</h2>
          <div className="space-y-6">
            {publications.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
              >
                <h3 className="font-semibold text-lg mb-2">{pub.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-apple-gray">
                  <span className="flex items-center space-x-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{pub.journal}</span>
                  </span>
                  <span>{pub.year}</span>
                  <span className="flex items-center space-x-1">
                    <TrendingUp className="h-4 w-4" />
                    <span>{pub.citations} citations</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="text-neural-purple font-medium hover:underline">
              View all publications →
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-br from-neural-purple to-neural-blue text-white rounded-3xl p-12"
        >
          <h2 className="text-3xl font-bold mb-4">Join our research team</h2>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            We're looking for brilliant minds to help us push the boundaries of 
            brain-computer interfaces. Join us in shaping the future of human-machine interaction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-neural-purple px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-all">
              View Open Positions
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-neural-purple transition-all">
              Research Partnerships
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Research