import { motion } from 'framer-motion'
import { Brain, Cpu, Zap, Shield, Activity, Sparkles } from 'lucide-react'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import ProductShowcase from '../components/ProductShowcase'

const Home = () => {
  const features = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Advanced Neural Processing",
      description: "State-of-the-art AI models trained on millions of brain signals for accurate interpretation"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Real-time Analysis",
      description: "Process and interpret brain waves in microseconds with our optimized algorithms"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Privacy First",
      description: "Your neural data is encrypted and processed locally, never leaving your device"
    },
    {
      icon: <Activity className="h-8 w-8" />,
      title: "Adaptive Learning",
      description: "The system learns and adapts to your unique brain patterns over time"
    }
  ]

  return (
    <div className="pt-16">
      <Hero />
      
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">
              The future of <span className="text-gradient">human-computer interaction</span>
            </h2>
            <p className="text-xl text-apple-gray max-w-3xl mx-auto">
              Experience seamless communication between your thoughts and digital devices
              through our revolutionary brain-computer interface technology.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Sparkles className="h-12 w-12 text-neural-purple mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">
              Ready to unlock your mind's potential?
            </h2>
            <p className="text-xl text-apple-gray mb-8 max-w-2xl mx-auto">
              Join thousands of pioneers exploring the frontiers of consciousness and technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-neural-purple text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-purple-700 transition-all transform hover:scale-105">
                Pre-order Now
              </button>
              <button className="border-2 border-neural-purple text-neural-purple px-8 py-4 rounded-full text-lg font-medium hover:bg-neural-purple hover:text-white transition-all">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home