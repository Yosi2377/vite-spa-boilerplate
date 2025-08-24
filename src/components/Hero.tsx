import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow animation-delay-4000" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
            Think.
            <span className="text-gradient"> Connect.</span>
            <br />
            Transform.
          </h1>
          
          <p className="text-xl md:text-2xl text-apple-gray mb-8 max-w-3xl mx-auto">
            Introducing NeuroLink — the revolutionary brain-computer interface 
            that translates your thoughts into action using advanced AI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-neural-purple text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-purple-700 transition-all inline-flex items-center justify-center group"
            >
              Watch the demo
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-neural-purple px-8 py-4 text-lg font-medium hover:text-purple-700 transition-all inline-flex items-center justify-center"
            >
              View specifications
              <ChevronRight className="ml-2 h-5 w-5" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto max-w-4xl"
        >
          <div className="aspect-video bg-gradient-to-br from-neural-purple to-neural-blue rounded-2xl shadow-2xl overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-white text-center">
                <div className="w-32 h-32 mx-auto mb-4 border-4 border-white rounded-full animate-pulse flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full opacity-50 animate-ping" />
                </div>
                <p className="text-2xl font-semibold">Neural Interface Active</p>
                <p className="text-white/80 mt-2">Processing brain signals...</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero